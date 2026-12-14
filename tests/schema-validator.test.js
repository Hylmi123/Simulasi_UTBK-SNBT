const assert = require("node:assert/strict");
const test = require("node:test");
const {
  NetworkSyncError,
  QuestionSchemaError,
  ScoringValidationError,
  StorageQuotaError,
  UTBKBaseError
} = require("../js/errors.js");
const {
  validateIRTParameters,
  validateQuestion,
  validateScorePayload,
  validateScoreSubmission,
  validateSession
} = require("../js/schema-validator.js");

const validQuestion = {
  no: 1,
  type: "pg",
  difficulty: "medium",
  category: "Penalaran",
  stimulus: "Stimulus lengkap.",
  question: "Pertanyaan?",
  options: ["A", "B", "C", "D", "E"],
  answer: 0,
  explanation: "Pembahasan."
};

const validSession = {
  subtestCode: "PU",
  weekKey: "minggu1",
  timerMode: "timed",
  remainingSeconds: 120,
  currentIndex: 0,
  answers: {},
  flagged: {},
  startedAt: 1
};

const validScore = {
  correct: 1,
  wrong: 0,
  empty: 0,
  total: 1,
  score: 720,
  theta: 1.2,
  elapsedSeconds: 90,
  items: [{ status: "correct" }]
};

test("typed errors expose stable codes, details, timestamps, and JSON metadata", () => {
  const cases = [
    [UTBKBaseError, "UTBK_ERROR"],
    [QuestionSchemaError, "QUESTION_SCHEMA_INVALID"],
    [ScoringValidationError, "SCORING_VALIDATION_FAILED"],
    [StorageQuotaError, "STORAGE_QUOTA_EXCEEDED"],
    [NetworkSyncError, "NETWORK_SYNC_FAILED"]
  ];

  for (const [ErrorType, code] of cases) {
    const error = new ErrorType("Pesan error", { details: { path: "test.value" } });
    assert.ok(error instanceof UTBKBaseError);
    assert.equal(error.code, code);
    assert.deepEqual(error.details, { path: "test.value" });
    assert.doesNotThrow(() => new Date(error.timestamp).toISOString());
    assert.deepEqual(error.toJSON(), {
      name: ErrorType.name,
      message: "Pesan error",
      code,
      details: { path: "test.value" },
      timestamp: error.timestamp
    });
  }
});

test("question validation accepts all supported question types", () => {
  assert.strictEqual(validateQuestion(validQuestion), validQuestion);
  assert.doesNotThrow(() => validateQuestion({
    ...validQuestion,
    type: "complex_table",
    statements: ["Pernyataan satu", { text: "Pernyataan dua" }],
    options: [],
    answer: [true, false]
  }));
  assert.doesNotThrow(() => validateQuestion({
    ...validQuestion,
    type: "short_answer",
    options: [],
    answer: ["akuntabel", "dapat dipertanggungjawabkan"]
  }));
});

test("question validation reports typed schema errors for invalid shape and answer data", () => {
  assert.throws(() => validateQuestion(null), (error) =>
    error instanceof QuestionSchemaError && error.details.path === "question"
  );
  assert.throws(() => validateQuestion({ ...validQuestion, no: 0 }), QuestionSchemaError);
  assert.throws(() => validateQuestion({ ...validQuestion, type: "essay" }), QuestionSchemaError);
  assert.throws(() => validateQuestion({ ...validQuestion, difficulty: "extreme" }), QuestionSchemaError);
  assert.throws(() => validateQuestion({ ...validQuestion, explanation: "" }), QuestionSchemaError);
  assert.throws(() => validateQuestion({ ...validQuestion, options: ["A", "A", "C", "D", "E"] }), QuestionSchemaError);
  assert.throws(() => validateQuestion({ ...validQuestion, answer: 5 }), QuestionSchemaError);
  assert.throws(() => validateQuestion({
    ...validQuestion,
    type: "complex_table",
    statements: ["Pernyataan"],
    options: [],
    answer: [1]
  }), QuestionSchemaError);
  assert.throws(() => validateQuestion({
    ...validQuestion,
    type: "short_answer",
    options: [],
    answer: ""
  }), QuestionSchemaError);
});

test("IRT parameters enforce finite discrimination, difficulty, and guessing bounds", () => {
  assert.deepEqual(validateIRTParameters({ a: 1.2, b: -1.5, c: 0.2 }), {
    a: 1.2,
    b: -1.5,
    c: 0.2
  });
  for (const parameters of [
    { a: 0, b: 0, c: 0.2 },
    { a: 3.1, b: 0, c: 0.2 },
    { a: 1, b: -4.1, c: 0.2 },
    { a: 1, b: 4.1, c: 0.2 },
    { a: 1, b: 0, c: 1 },
    { a: 1, b: 0, c: Number.NaN },
    { a: 1, b: 0 }
  ]) {
    assert.throws(() => validateIRTParameters(parameters), ScoringValidationError);
  }
  assert.throws(() => validateQuestion({ ...validQuestion, a: 1.1 }), ScoringValidationError);
  assert.throws(() => validateQuestion({
    ...validQuestion,
    a: 1.1,
    b: 0,
    c: 1
  }), ScoringValidationError);
});

test("session validation checks package, timer, progress, and duel references", () => {
  assert.strictEqual(validateSession(validSession), validSession);
  assert.throws(() => validateSession({ ...validSession, weekKey: "week5" }), ScoringValidationError);
  assert.throws(() => validateSession({ ...validSession, timerMode: "unknown" }), ScoringValidationError);
  assert.throws(() => validateSession({ ...validSession, remainingSeconds: -1 }), ScoringValidationError);
  assert.throws(() => validateSession({ ...validSession, currentIndex: 0.5 }), ScoringValidationError);
  assert.throws(() => validateSession({ ...validSession, answers: [] }), ScoringValidationError);
  assert.throws(() => validateSession({
    ...validSession,
    weekKey: "challenge",
    subtestCode: "RANDOM",
    challenge: {
      type: "duel",
      role: "challenger",
      config: { count: 2 },
      questionRefs: []
    }
  }), ScoringValidationError);
  assert.throws(() => validateSession({
    ...validSession,
    weekKey: "challenge",
    subtestCode: "RANDOM",
    challenge: {
      type: "duel",
      role: "participant",
      config: { count: 5 },
      questionRefs: [],
      challenger: { name: "", score: 300, timeSeconds: 20 }
    }
  }), ScoringValidationError);
});

test("score payload validation enforces answer totals, score scale, and item statuses", () => {
  assert.strictEqual(validateScorePayload(validScore), validScore);
  assert.throws(() => validateScorePayload(null), ScoringValidationError);
  assert.throws(() => validateScorePayload({ ...validScore, total: 2 }), ScoringValidationError);
  assert.throws(() => validateScorePayload({ ...validScore, score: 1001 }), ScoringValidationError);
  assert.throws(() => validateScorePayload({ ...validScore, theta: Infinity }), ScoringValidationError);
  assert.throws(() => validateScorePayload({ ...validScore, elapsedSeconds: -1 }), ScoringValidationError);
  assert.throws(() => validateScorePayload({
    ...validScore,
    items: [{ status: "ungraded" }]
  }), ScoringValidationError);
});

test("score submission validation requires a complete, bounded leaderboard record", () => {
  const submission = {
    participantName: "Peserta UTBK",
    subtest: "PU",
    week: "minggu1",
    irtScore: 720,
    theta: 1.2,
    correctCount: 20,
    totalQuestions: 35,
    durationSeconds: 900
  };
  assert.strictEqual(validateScoreSubmission(submission), submission);
  for (const invalid of [
    { ...submission, participantName: " " },
    { ...submission, subtest: "UNKNOWN" },
    { ...submission, week: "minggu5" },
    { ...submission, irtScore: 1001 },
    { ...submission, theta: 5 },
    { ...submission, correctCount: 36 },
    { ...submission, totalQuestions: 0 },
    { ...submission, durationSeconds: -1 },
    { ...submission, id: "invalid" },
    { ...submission, unexpected: true }
  ]) {
    assert.throws(() => validateScoreSubmission(invalid), ScoringValidationError);
  }
});
