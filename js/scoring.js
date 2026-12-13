/** 3PL ability scoring and shareable challenge URL helpers. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const schemaValidator = target.UTBKSchemaValidator ||
    (typeof require === "function" ? require("./schema-validator.js") : null);
  const errorTypes = target.UTBKErrors ||
    (typeof require === "function" ? require("./errors.js") : null);
  if (!schemaValidator || !errorTypes) {
    throw new Error("Error dan schema validator harus dimuat sebelum scoring.js.");
  }
  const { ScoringValidationError } = errorTypes;
  const VALID_SUBTESTS = new Set(["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"]);
  const VALID_WEEKS = new Set(["minggu1", "minggu2", "minggu3", "minggu4"]);
  const VALID_CHALLENGE_SUBTESTS = new Set([...VALID_SUBTESTS, "RANDOM"]);
  const VALID_DIFFICULTIES = new Set(["all", "easy", "medium", "hard"]);
  const VALID_MODES = new Set(["timed", "relaxed"]);
  const VALID_COUNTS = new Set([5, 10, 20, 30]);
  const SCORE_MIN = 200;
  const SCORE_MAX = 1000;
  const MAX_SEED = 0xffffffff;
  const IRT_GRID_MIN = -3.5;
  const IRT_GRID_MAX = 3.5;
  const IRT_GRID_STEP = 0.05;

  function getDifficultyWeight(question) {
    return { easy: 1, medium: 1.5, hard: 2 }[question?.difficulty] || 1.5;
  }

  function calculateIRTScore(items) {
    return estimateIRTAbility(items).score;
  }

  function getIRTParameters(question) {
    const difficulty = question?.difficulty;
    const defaults = {
      easy: { a: 0.85, b: -1.2 },
      medium: { a: 1.15, b: 0 },
      hard: { a: 1.45, b: 1.35 }
    }[difficulty] || { a: 1.15, b: 0 };
    const type = question?.type || "pg";
    const defaultC = type === "pg" && (question?.options?.length === 5 || !question?.options)
      ? 0.2
      : 0;
    return schemaValidator.validateIRTParameters({
      a: question?.a ?? defaults.a,
      b: question?.b ?? defaults.b,
      c: question?.c ?? defaultC
    });
  }

  function getDifficultyMeta(question) {
    const levelValue = question?.difficultyLevel ?? question?.level ??
      (Number.isInteger(question?.difficulty) ? question.difficulty : null);
    const explicitLevel = Number.isInteger(levelValue) && levelValue >= 1 && levelValue <= 5
      ? levelValue
      : null;
    const explicitB = Number.isFinite(question?.b) ? question.b : null;
    let starCount;
    if (explicitLevel !== null) {
      starCount = explicitLevel;
    } else if (explicitB !== null) {
      starCount = Math.max(1, Math.min(5, Math.round(1 + (Math.max(-2, Math.min(2, explicitB)) + 2))));
    } else {
      starCount = { easy: 2, medium: 3, hard: 5 }[question?.difficulty] || 3;
    }

    const inferredDifficulty = starCount <= 2 ? "easy" : starCount === 3 ? "medium" : "hard";
    const parameters = getIRTParameters({
      ...question,
      difficulty: explicitLevel !== null || typeof question?.difficulty !== "string"
        ? inferredDifficulty
        : question.difficulty
    });
    if (explicitB !== null) parameters.b = explicitB;
    else if (explicitLevel !== null) {
      parameters.b = { 1: -2, 2: -1.2, 3: 0, 4: 0.7, 5: 1.35 }[explicitLevel];
    }

    return {
      starCount,
      starText: `${"★".repeat(starCount)}${"☆".repeat(5 - starCount)}`,
      label: starCount <= 2 ? "Mudah" : starCount === 3 ? "Sedang" : "HOTS",
      ...parameters
    };
  }

  function probability3PL(theta, parameters) {
    const exponent = Math.max(-700, Math.min(700, -1.7 * parameters.a * (theta - parameters.b)));
    return parameters.c + ((1 - parameters.c) / (1 + Math.exp(exponent)));
  }

  function estimateIRTAbility(items) {
    if (!Array.isArray(items)) {
      throw new ScoringValidationError("Daftar jawaban harus berupa array.", {
        details: { path: "items", value: items }
      });
    }
    items.forEach((item, index) => {
      if (!item || typeof item !== "object" ||
        !["correct", "wrong", "empty"].includes(item.status)) {
        throw new ScoringValidationError("Status jawaban untuk estimasi IRT tidak valid.", {
          details: { path: `items[${index}].status`, value: item?.status }
        });
      }
    });
    if (items.length === 0) {
      return { theta: 0, score: 550, category: "Belum cukup data" };
    }

    const responses = items.map((item) => ({
      correct: item.status === "correct",
      parameters: getIRTParameters(item.questionObj || item)
    }));
    const posterior = [];
    let maximumLogPosterior = Number.NEGATIVE_INFINITY;
    for (let theta = IRT_GRID_MIN; theta <= IRT_GRID_MAX + Number.EPSILON; theta += IRT_GRID_STEP) {
      let logPosterior = -0.5 * theta * theta;
      for (const response of responses) {
        const probability = Math.min(1 - Number.EPSILON, Math.max(Number.EPSILON, probability3PL(theta, response.parameters)));
        logPosterior += Math.log(response.correct ? probability : 1 - probability);
      }
      posterior.push({ theta, logPosterior });
      maximumLogPosterior = Math.max(maximumLogPosterior, logPosterior);
    }

    let weightedTheta = 0;
    let totalWeight = 0;
    for (const point of posterior) {
      const posteriorWeight = Math.exp(point.logPosterior - maximumLogPosterior);
      weightedTheta += point.theta * posteriorWeight;
      totalWeight += posteriorWeight;
    }

    const theta = totalWeight > 0 ? weightedTheta / totalWeight : 0;
    const score = Math.max(SCORE_MIN, Math.min(SCORE_MAX, Math.round(550 + 115 * theta)));
    return { theta, score, category: getAbilityCategory(theta) };
  }

  function getAbilityCategory(theta) {
    if (!Number.isFinite(theta)) {
      throw new ScoringValidationError("Estimasi kemampuan harus berupa angka.", {
        details: { path: "theta", value: theta }
      });
    }
    if (theta >= 1.5) return "Kemampuan sangat tinggi";
    if (theta >= 0.5) return "Kemampuan tinggi";
    if (theta >= -0.5) return "Kemampuan menengah";
    if (theta >= -1.5) return "Perlu penguatan";
    return "Perlu penguatan intensif";
  }

  function parseChallengeUrl(input) {
    let url;
    try {
      url = new URL(input, "https://utbk-snbt.invalid");
    } catch {
      return null;
    }

    const params = url.searchParams;
    const subtestCode = params.get("subtest")?.toUpperCase();
    const weekKey = params.get("week")?.toLowerCase();
    if (!VALID_SUBTESTS.has(subtestCode) || !VALID_WEEKS.has(weekKey)) return null;

    const targetValue = params.get("target");
    let targetScore = null;
    if (targetValue !== null) {
      if (!/^\d{3,4}$/.test(targetValue)) return null;
      targetScore = Number(targetValue);
      if (!Number.isInteger(targetScore) || targetScore < SCORE_MIN || targetScore > SCORE_MAX) return null;
    }

    return { subtestCode, weekKey, targetScore };
  }

  function createChallengeUrl(baseUrl, { subtestCode, weekKey, targetScore = null }) {
    const normalizedCode = typeof subtestCode === "string" ? subtestCode.toUpperCase() : "";
    const normalizedWeek = typeof weekKey === "string" ? weekKey.toLowerCase() : "";
    if (!VALID_SUBTESTS.has(normalizedCode) || !VALID_WEEKS.has(normalizedWeek)) {
      throw new RangeError("Subtes atau minggu tantangan tidak valid.");
    }
    if (
      targetScore !== null &&
      (!Number.isInteger(targetScore) || targetScore < SCORE_MIN || targetScore > SCORE_MAX)
    ) {
      throw new RangeError(`Skor target harus bilangan bulat ${SCORE_MIN}–${SCORE_MAX}.`);
    }

    const url = new URL(baseUrl);
    url.searchParams.set("subtest", normalizedCode);
    url.searchParams.set("week", normalizedWeek);
    if (targetScore === null) {
      url.searchParams.delete("target");
    } else {
      url.searchParams.set("target", String(targetScore));
    }
    ["challenge", "challenger", "count", "diff", "mode", "seed", "targetScore", "targetTime"].forEach((key) => {
      url.searchParams.delete(key);
    });
    return url.href;
  }

  function normalizeChallengeConfig(config) {
    const subtest = typeof config?.subtest === "string" ? config.subtest.toUpperCase() : "";
    const diff = typeof config?.diff === "string" ? config.diff.toLowerCase() : "";
    const mode = typeof config?.mode === "string" ? config.mode.toLowerCase() : "";
    if (!VALID_CHALLENGE_SUBTESTS.has(subtest)) throw new RangeError("Subtes tantangan tidak valid.");
    if (!VALID_COUNTS.has(config.count)) throw new RangeError("Jumlah soal tantangan harus 5, 10, 20, atau 30.");
    if (!VALID_DIFFICULTIES.has(diff)) throw new RangeError("Filter kesulitan tantangan tidak valid.");
    if (!VALID_MODES.has(mode)) throw new RangeError("Mode waktu tantangan tidak valid.");
    if (!Number.isInteger(config.seed) || config.seed < 1 || config.seed > MAX_SEED) {
      throw new RangeError("Seed tantangan harus bilangan bulat positif 32-bit.");
    }
    return { subtest, count: config.count, diff, mode, seed: config.seed };
  }

  function createSeededRandom(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function selectChallengeQuestions(bankSoal, config) {
    if (!bankSoal || typeof bankSoal !== "object") {
      throw new TypeError("Bank soal tantangan harus berupa objek.");
    }
    const normalized = normalizeChallengeConfig(config);
    const subtestCodes = normalized.subtest === "RANDOM"
      ? [...VALID_SUBTESTS].sort()
      : [normalized.subtest];
    const candidates = [];
    for (const subtestCode of subtestCodes) {
      const weeks = bankSoal[subtestCode];
      if (!weeks || typeof weeks !== "object") continue;
      for (const weekKey of Object.keys(weeks).sort()) {
        const questions = weeks[weekKey];
        if (!Array.isArray(questions)) continue;
        for (const question of questions) {
          if (normalized.diff !== "all" && question.difficulty !== normalized.diff) continue;
          candidates.push({
            ...question,
            challengeSubtestCode: subtestCode,
            challengeWeekKey: weekKey
          });
        }
      }
    }

    if (candidates.length < normalized.count) {
      throw new RangeError(
        `Filter ini hanya menyediakan ${candidates.length} soal; pilih tingkat kesulitan lain atau kurangi jumlah soal.`
      );
    }

    const random = createSeededRandom(normalized.seed);
    for (let index = candidates.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [candidates[index], candidates[swapIndex]] = [candidates[swapIndex], candidates[index]];
    }
    return candidates.slice(0, normalized.count);
  }

  function buildChallengeUrl(baseUrl, config) {
    const normalized = normalizeChallengeConfig(config);
    const challenger = typeof config.challenger === "string" ? config.challenger.trim().slice(0, 80) : "";
    if (!challenger) throw new RangeError("Nama penantang wajib diisi.");
    if (!Number.isInteger(config.targetScore) || config.targetScore < SCORE_MIN || config.targetScore > SCORE_MAX) {
      throw new RangeError(`Skor target harus bilangan bulat ${SCORE_MIN}–${SCORE_MAX}.`);
    }
    if (!Number.isInteger(config.targetTime) || config.targetTime < 0 || config.targetTime > 86400) {
      throw new RangeError("Waktu target harus bilangan bulat dari 0 sampai 86400 detik.");
    }

    const url = new URL(baseUrl);
    url.searchParams.set("challenge", "1");
    url.searchParams.set("challenger", challenger);
    url.searchParams.set("subtest", normalized.subtest);
    url.searchParams.set("count", String(normalized.count));
    url.searchParams.set("diff", normalized.diff);
    url.searchParams.set("mode", normalized.mode);
    url.searchParams.set("seed", String(normalized.seed));
    url.searchParams.set("targetScore", String(config.targetScore));
    url.searchParams.set("targetTime", String(config.targetTime));
    url.searchParams.delete("week");
    url.searchParams.delete("target");
    return url.href;
  }

  function parseChallengeParams(input) {
    let url;
    try {
      url = new URL(input, "https://utbk-snbt.invalid");
    } catch {
      return null;
    }
    const params = url.searchParams;
    const challengeFlag = params.get("challenge");
    if (challengeFlag !== "1") {
      if (challengeFlag !== null) return null;
      const packageChallenge = parseChallengeUrl(input);
      return packageChallenge ? { ...packageChallenge, challenge: false } : null;
    }

    const challenger = params.get("challenger")?.trim().slice(0, 80);
    const subtest = params.get("subtest")?.toUpperCase();
    const count = Number(params.get("count"));
    const diff = params.get("diff")?.toLowerCase();
    const mode = params.get("mode")?.toLowerCase();
    const seed = Number(params.get("seed"));
    const targetScore = Number(params.get("targetScore"));
    const targetTime = Number(params.get("targetTime"));
    if (!challenger || !VALID_CHALLENGE_SUBTESTS.has(subtest) || !VALID_COUNTS.has(count)) return null;
    if (!VALID_DIFFICULTIES.has(diff) || !VALID_MODES.has(mode)) return null;
    if (!Number.isInteger(seed) || seed < 1 || seed > MAX_SEED) return null;
    if (!Number.isInteger(targetScore) || targetScore < SCORE_MIN || targetScore > SCORE_MAX) return null;
    if (!Number.isInteger(targetTime) || targetTime < 0 || targetTime > 86400) return null;
    return {
      challenge: true,
      challenger,
      subtest,
      count,
      diff,
      mode,
      seed,
      targetScore,
      targetTime
    };
  }

  function evaluateChallengeDuel(challengerData, playerData) {
    if (!challengerData || !playerData ||
      !Number.isFinite(challengerData.score) || !Number.isFinite(playerData.score)) {
      throw new TypeError("Skor penantang dan peserta harus berupa angka.");
    }
    if (playerData.score > challengerData.score) return "win";
    if (playerData.score < challengerData.score) return "lose";

    const mode = playerData.mode || challengerData.mode || "relaxed";
    if (mode !== "timed") return "draw";
    if (!Number.isFinite(challengerData.timeSeconds) || !Number.isFinite(playerData.timeSeconds)) {
      throw new TypeError("Waktu tempuh duel mode timer harus berupa angka.");
    }
    if (playerData.timeSeconds < challengerData.timeSeconds) return "win";
    if (playerData.timeSeconds > challengerData.timeSeconds) return "lose";
    return "draw";
  }

  const scoring = {
    buildChallengeUrl,
    calculateIRTScore,
    createChallengeUrl,
    estimateIRTAbility,
    evaluateChallengeDuel,
    getAbilityCategory,
    getDifficultyMeta,
    getDifficultyWeight,
    getIRTParameters,
    parseChallengeParams,
    parseChallengeUrl,
    probability3PL,
    selectChallengeQuestions
  };
  target.UTBKScoring = scoring;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = scoring;
  }
})();
