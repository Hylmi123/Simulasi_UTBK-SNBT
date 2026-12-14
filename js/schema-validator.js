(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const errorTypes = target.UTBKErrors ||
    (typeof require === "function" ? require("./errors.js") : null);
  if (!errorTypes) throw new Error("UTBKErrors harus dimuat sebelum schema-validator.js.");

  const { QuestionSchemaError, ScoringValidationError } = errorTypes;
  const SUBTEST_CODES = new Set(["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"]);
  const WEEK_KEYS = new Set(["minggu1", "minggu2", "minggu3", "minggu4"]);
  const QUESTION_TYPES = new Set(["pg", "complex_table", "short_answer"]);
  const DIFFICULTIES = new Set(["easy", "medium", "hard"]);
  const TIMER_MODES = new Set(["timed", "relaxed", "practice"]);
  const CHALLENGE_COUNTS = new Set([5, 10, 20, 30]);

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function failQuestion(message, path, details = {}) {
    throw new QuestionSchemaError(message, { details: { path, ...details } });
  }

  function failScoring(message, path, details = {}) {
    throw new ScoringValidationError(message, { details: { path, ...details } });
  }

  function requireText(value, field, path, error = failQuestion) {
    if (typeof value !== "string" || value.trim() === "") {
      error(`${field} harus berupa teks yang tidak kosong.`, `${path}.${field}`, { value });
    }
  }

  function validateIRTParameters(parameters, { path = "irt" } = {}) {
    if (!isRecord(parameters)) {
      failScoring("Parameter IRT harus berupa objek.", path, { value: parameters });
    }

    const { a, b, c } = parameters;
    if (!Number.isFinite(a) || a <= 0 || a > 3) {
      failScoring("Parameter diskriminasi IRT a harus lebih dari 0 dan maksimal 3.", `${path}.a`, { value: a });
    }
    if (!Number.isFinite(b) || b < -4 || b > 4) {
      failScoring("Parameter kesulitan IRT b harus berada pada rentang -4 sampai 4.", `${path}.b`, { value: b });
    }
    if (!Number.isFinite(c) || c < 0 || c >= 1) {
      failScoring("Parameter tebakan IRT c harus berada pada rentang 0 sampai kurang dari 1.", `${path}.c`, { value: c });
    }

    return { a, b, c };
  }

  function validateOptionalIRTParameters(question, path) {
    const keys = ["a", "b", "c"];
    const provided = keys.filter((key) => question[key] !== undefined);
    if (provided.length === 0) return;
    if (provided.length !== keys.length) {
      failScoring("Parameter IRT a, b, dan c harus diberikan bersama.", `${path}.irt`, {
        provided
      });
    }
    validateIRTParameters(question, { path: `${path}.irt` });
  }

  function validateQuestion(question, { path = "question" } = {}) {
    if (!isRecord(question)) {
      failQuestion("Soal harus berupa objek.", path, { value: question });
    }
    if (!Number.isInteger(question.no) || question.no < 1) {
      failQuestion("Nomor soal harus berupa bilangan bulat positif.", `${path}.no`, { value: question.no });
    }
    if (question.type !== undefined && !QUESTION_TYPES.has(question.type)) {
      failQuestion("Tipe soal tidak didukung.", `${path}.type`, { value: question.type });
    }
    if (!DIFFICULTIES.has(question.difficulty)) {
      failQuestion("Tingkat kesulitan soal tidak valid.", `${path}.difficulty`, {
        value: question.difficulty
      });
    }
    requireText(question.category, "category", path);
    requireText(question.stimulus, "stimulus", path);
    requireText(question.question, "question", path);
    requireText(question.explanation, "explanation", path);

    const type = question.type || "pg";
    if (type === "pg") {
      if (
        !Array.isArray(question.options) ||
        question.options.length !== 5 ||
        question.options.some((option) => typeof option !== "string" || option.trim() === "") ||
        new Set(question.options).size !== question.options.length
      ) {
        failQuestion("Format pilihan tidak valid: soal pilihan ganda harus memiliki lima opsi teks yang unik.", `${path}.options`);
      }
      if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 4) {
        failQuestion("Indeks jawaban tidak valid: jawaban pilihan ganda harus berada pada rentang 0–4.", `${path}.answer`, {
          value: question.answer
        });
      }
    } else if (type === "complex_table") {
      const statements = question.statements || question.rows;
      if (
        !Array.isArray(statements) ||
        statements.length === 0 ||
        statements.some((statement) =>
          typeof statement === "string"
            ? statement.trim() === ""
            : !isRecord(statement) || ![statement.text, statement.statement].some((text) =>
              typeof text === "string" && text.trim() !== ""
            )
        )
      ) {
        failQuestion("Tabel kompleks harus memiliki pernyataan teks.", `${path}.statements`);
      }
      if (
        !Array.isArray(question.answer) ||
        question.answer.length !== statements.length ||
        question.answer.some((answer) => typeof answer !== "boolean")
      ) {
        failQuestion("Jawaban tabel kompleks harus berupa boolean untuk setiap pernyataan.", `${path}.answer`, {
          expectedLength: statements.length
        });
      }
    } else {
      if (question.options !== undefined && !Array.isArray(question.options)) {
        failQuestion("Pilihan isian singkat harus berupa array bila disediakan.", `${path}.options`);
      }
      const answers = Array.isArray(question.answer) ? question.answer : [question.answer];
      if (answers.length === 0 || answers.some((answer) =>
        !["string", "number"].includes(typeof answer) ||
        (typeof answer === "string" && answer.trim() === "") ||
        (typeof answer === "number" && !Number.isFinite(answer))
      )) {
        failQuestion("Jawaban isian singkat harus berupa teks atau angka.", `${path}.answer`, {
          value: question.answer
        });
      }
    }

    validateOptionalIRTParameters(question, path);
    if (question.id !== undefined) requireText(question.id, "id", path);
    return question;
  }

  function validateSession(session, { path = "session" } = {}) {
    if (!isRecord(session)) failScoring("Sesi harus berupa objek.", path, { value: session });
    const subtestCode = session.subtestCode;
    const validSubtest = SUBTEST_CODES.has(subtestCode) || subtestCode === "RANDOM" || subtestCode === "MARATHON";
    if (!validSubtest) {
      failScoring("Kode subtes sesi tidak valid.", `${path}.subtestCode`, { value: subtestCode });
    }
    if (!WEEK_KEYS.has(session.weekKey) && session.weekKey !== "challenge") {
      failScoring("Paket minggu sesi tidak valid.", `${path}.weekKey`, { value: session.weekKey });
    }
    if (!TIMER_MODES.has(session.timerMode)) {
      failScoring("Mode waktu sesi tidak valid.", `${path}.timerMode`, { value: session.timerMode });
    }
    if (!Number.isFinite(session.remainingSeconds) || session.remainingSeconds < 0) {
      failScoring("Sisa waktu sesi harus berupa angka nonnegatif.", `${path}.remainingSeconds`, {
        value: session.remainingSeconds
      });
    }
    if (!Number.isInteger(session.currentIndex) || session.currentIndex < 0) {
      failScoring("Indeks soal sesi harus berupa bilangan bulat nonnegatif.", `${path}.currentIndex`, {
        value: session.currentIndex
      });
    }
    if (!isRecord(session.answers) || !isRecord(session.flagged)) {
      failScoring("Jawaban dan penanda sesi harus berupa objek.", `${path}.answers`);
    }
    if (session.startedAt !== undefined && (!Number.isFinite(session.startedAt) || session.startedAt < 0)) {
      failScoring("Waktu mulai sesi tidak valid.", `${path}.startedAt`, { value: session.startedAt });
    }

    if (session.challenge?.type === "duel") {
      const challenge = session.challenge;
      if (!["challenger", "participant"].includes(challenge.role) || !isRecord(challenge.config)) {
        failScoring("Metadata peran duel tidak valid.", `${path}.challenge`);
      }
      if (!CHALLENGE_COUNTS.has(challenge.config.count)) {
        failScoring("Jumlah soal duel tidak valid.", `${path}.challenge.config.count`, {
          value: challenge.config.count
        });
      }
      if (!Array.isArray(challenge.questionRefs) || challenge.questionRefs.length !== challenge.config.count) {
        failScoring("Referensi soal duel harus sesuai jumlah soal.", `${path}.challenge.questionRefs`);
      }
      challenge.questionRefs.forEach((reference, index) => {
        if (
          !isRecord(reference) ||
          !SUBTEST_CODES.has(reference.subtestCode) ||
          !WEEK_KEYS.has(reference.weekKey) ||
          typeof reference.id !== "string" ||
          reference.id.trim() === ""
        ) {
          failScoring("Referensi soal duel tidak valid.", `${path}.challenge.questionRefs[${index}]`, {
            value: reference
          });
        }
      });
      if (challenge.role === "participant") {
        const opponent = challenge.challenger;
        if (
          !isRecord(opponent) ||
          typeof opponent.name !== "string" ||
          opponent.name.trim() === "" ||
          !Number.isInteger(opponent.score) ||
          opponent.score < 200 ||
          opponent.score > 1000 ||
          !Number.isFinite(opponent.timeSeconds) ||
          opponent.timeSeconds < 0
        ) {
          failScoring("Data penantang duel tidak valid.", `${path}.challenge.challenger`, {
            value: opponent
          });
        }
      }
    }

    return session;
  }

  function validateScorePayload(payload, { path = "score" } = {}) {
    if (!isRecord(payload)) failScoring("Payload skor harus berupa objek.", path, { value: payload });
    const countKeys = ["correct", "wrong", "empty", "total"];
    const hasCounts = countKeys.some((key) => payload[key] !== undefined);
    if (hasCounts) {
      for (const key of countKeys) {
        if (!Number.isInteger(payload[key]) || payload[key] < 0) {
          failScoring(`Jumlah ${key} harus berupa bilangan bulat nonnegatif.`, `${path}.${key}`, {
            value: payload[key]
          });
        }
      }
      if (payload.correct + payload.wrong + payload.empty !== payload.total) {
        failScoring("Jumlah benar, salah, dan kosong harus sama dengan total soal.", `${path}.total`, {
          correct: payload.correct,
          wrong: payload.wrong,
          empty: payload.empty,
          total: payload.total
        });
      }
    }
    if (payload.items !== undefined) {
      if (!Array.isArray(payload.items)) {
        failScoring("Rincian jawaban harus berupa array.", `${path}.items`, { value: payload.items });
      }
      if (hasCounts && payload.items.length !== payload.total) {
        failScoring("Jumlah rincian jawaban harus sama dengan total soal.", `${path}.items`, {
          itemCount: payload.items.length,
          total: payload.total
        });
      }
      payload.items.forEach((item, index) => {
        if (!isRecord(item) || !["correct", "wrong", "empty"].includes(item.status)) {
          failScoring("Status rincian jawaban tidak valid.", `${path}.items[${index}].status`, {
            value: item?.status
          });
        }
      });
    }
    for (const key of ["score", "weightedScore"]) {
      if (payload[key] !== undefined &&
        (!Number.isInteger(payload[key]) || payload[key] < 200 || payload[key] > 1000)) {
        failScoring(`Skor ${key} harus bilangan bulat pada rentang 200–1000.`, `${path}.${key}`, {
          value: payload[key]
        });
      }
    }
    if (payload.theta !== undefined && !Number.isFinite(payload.theta)) {
      failScoring("Estimasi theta harus berupa angka terbatas.", `${path}.theta`, { value: payload.theta });
    }
    if (payload.elapsedSeconds !== undefined &&
      (!Number.isFinite(payload.elapsedSeconds) || payload.elapsedSeconds < 0)) {
      failScoring("Durasi pengerjaan harus berupa angka nonnegatif.", `${path}.elapsedSeconds`, {
        value: payload.elapsedSeconds
      });
    }
    return payload;
  }

  function validateScoreSubmission(payload, { path = "scoreSubmission" } = {}) {
    if (!isRecord(payload)) failScoring("Payload skor harus berupa objek.", path, { value: payload });
    const allowedKeys = new Set([
      "participantName",
      "subtest",
      "week",
      "irtScore",
      "theta",
      "correctCount",
      "totalQuestions",
      "durationSeconds",
      "id"
    ]);
    for (const key of Object.keys(payload)) {
      if (!allowedKeys.has(key)) {
        failScoring("Payload skor memuat properti yang tidak dikenal.", `${path}.${key}`, { key });
      }
    }
    const requiredString = (key, maximumLength) => {
      if (typeof payload[key] !== "string" ||
        payload[key].trim().length === 0 ||
        payload[key].trim().length > maximumLength) {
        failScoring(`${key} harus berupa teks dengan panjang 1–${maximumLength} karakter.`, `${path}.${key}`, {
          value: payload[key]
        });
      }
      return payload[key].trim();
    };

    requiredString("participantName", 80);
    if (!["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].includes(payload.subtest)) {
      failScoring("Subtes skor tidak valid.", `${path}.subtest`, { value: payload.subtest });
    }
    if (!/^minggu[1-4]$/.test(payload.week)) {
      failScoring("Paket skor harus berupa minggu1 sampai minggu4.", `${path}.week`, { value: payload.week });
    }
    if (!Number.isInteger(payload.irtScore) || payload.irtScore < 200 || payload.irtScore > 1000) {
      failScoring("Skor IRT harus bilangan bulat pada rentang 200–1000.", `${path}.irtScore`, {
        value: payload.irtScore
      });
    }
    if (!Number.isFinite(payload.theta) || payload.theta < -4 || payload.theta > 4) {
      failScoring("Estimasi theta harus berupa angka pada rentang -4 sampai 4.", `${path}.theta`, {
        value: payload.theta
      });
    }
    if (!Number.isInteger(payload.correctCount) || payload.correctCount < 0) {
      failScoring("Jumlah jawaban benar harus berupa bilangan bulat nonnegatif.", `${path}.correctCount`, {
        value: payload.correctCount
      });
    }
    if (!Number.isInteger(payload.totalQuestions) ||
      payload.totalQuestions < 1 ||
      payload.correctCount > payload.totalQuestions) {
      failScoring("Jumlah soal harus positif dan tidak kurang dari jawaban benar.", `${path}.totalQuestions`, {
        correctCount: payload.correctCount,
        value: payload.totalQuestions
      });
    }
    if (!Number.isInteger(payload.durationSeconds) || payload.durationSeconds < 0) {
      failScoring("Durasi harus berupa bilangan bulat nonnegatif.", `${path}.durationSeconds`, {
        value: payload.durationSeconds
      });
    }
    if (payload.id !== undefined && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(payload.id)) {
      failScoring("ID pengiriman skor harus berupa UUID.", `${path}.id`, { value: payload.id });
    }

    validateScorePayload({
      weightedScore: payload.irtScore,
      theta: payload.theta,
      elapsedSeconds: payload.durationSeconds
    }, { path });
    return payload;
  }

  const validator = {
    validateIRTParameters,
    validateQuestion,
    validateSession,
    validateScorePayload,
    validateScoreSubmission
  };
  target.UTBKSchemaValidator = validator;
  if (typeof module !== "undefined" && module.exports) module.exports = validator;
})();
