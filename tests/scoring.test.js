const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const { ScoringValidationError } = require("../js/errors.js");
const {
  buildChallengeUrl,
  calculateIRTScore,
  createChallengeUrl,
  estimateIRTAbility,
  evaluateChallengeDuel,
  getDifficultyMeta,
  getDifficultyWeight,
  getIRTParameters,
  parseChallengeParams,
  parseChallengeUrl,
  probability3PL,
  selectChallengeQuestions
} = require("../js/scoring.js");

function answer(difficulty, status) {
  return { questionObj: { difficulty }, status };
}

test("3PL item parameters follow difficulty and question type", () => {
  assert.deepEqual(getIRTParameters({ difficulty: "easy", type: "pg", options: ["a", "b", "c", "d", "e"] }), {
    a: 0.85, b: -1.2, c: 0.2
  });
  assert.deepEqual(getIRTParameters({ difficulty: "medium", type: "pg", options: ["a", "b", "c", "d", "e"] }), {
    a: 1.15, b: 0, c: 0.2
  });
  assert.deepEqual(getIRTParameters({ difficulty: "hard", type: "pg", options: ["a", "b", "c", "d", "e"] }), {
    a: 1.45, b: 1.35, c: 0.2
  });
  assert.deepEqual(getIRTParameters({ difficulty: "hard", type: "short_answer" }), {
    a: 1.45, b: 1.35, c: 0
  });
  assert.deepEqual(getIRTParameters({ difficulty: "medium", type: "complex_table" }), {
    a: 1.15, b: 0, c: 0
  });
  assert.deepEqual(getIRTParameters({
    difficulty: "medium",
    type: "short_answer",
    a: 1.7,
    b: 2,
    c: 0.1
  }), { a: 1.7, b: 2, c: 0.1 });
  assert.throws(() => getIRTParameters({ difficulty: "hard", a: -1 }), ScoringValidationError);
});

test("difficulty metadata maps standard IRT difficulties to transparent star badges", () => {
  assert.deepEqual(getDifficultyMeta({
    difficulty: "easy",
    type: "pg",
    options: ["a", "b", "c", "d", "e"]
  }), {
    starCount: 2,
    starText: "★★☆☆☆",
    label: "Mudah",
    a: 0.85,
    b: -1.2,
    c: 0.2
  });
  assert.deepEqual(getDifficultyMeta({
    difficulty: "medium",
    type: "pg",
    options: ["a", "b", "c", "d", "e"]
  }), {
    starCount: 3,
    starText: "★★★☆☆",
    label: "Sedang",
    a: 1.15,
    b: 0,
    c: 0.2
  });
  assert.deepEqual(getDifficultyMeta({
    difficulty: "hard",
    type: "pg",
    options: ["a", "b", "c", "d", "e"]
  }), {
    starCount: 5,
    starText: "★★★★★",
    label: "HOTS",
    a: 1.45,
    b: 1.35,
    c: 0.2
  });
});

test("difficulty metadata maps explicit b values and 1-5 levels proportionally", () => {
  assert.equal(getDifficultyMeta({ b: -2 }).starCount, 1);
  assert.equal(getDifficultyMeta({ b: 0 }).starCount, 3);
  assert.equal(getDifficultyMeta({ b: 2 }).starCount, 5);
  assert.deepEqual(getDifficultyMeta({ difficultyLevel: 4, type: "short_answer" }), {
    starCount: 4,
    starText: "★★★★☆",
    label: "HOTS",
    a: 1.45,
    b: 0.7,
    c: 0
  });
  assert.equal(getDifficultyMeta({ difficulty: 1 }).starCount, 1);
  assert.equal(getDifficultyMeta({ difficulty: 5 }).starCount, 5);
});

test("3PL probability increases with ability and respects the guessing floor", () => {
  const parameters = getIRTParameters({ difficulty: "hard", type: "pg", options: ["a", "b", "c", "d", "e"] });
  assert.ok(probability3PL(1, parameters) > probability3PL(0, parameters));
  assert.ok(probability3PL(-1000, parameters) >= 0.2);
  assert.ok(probability3PL(1000, parameters) <= 1);
});

test("EAP ability estimation rewards a correct hard item over a correct easy item", () => {
  const hard = estimateIRTAbility([answer("hard", "correct")]);
  const easy = estimateIRTAbility([answer("easy", "correct")]);
  assert.ok(hard.theta > easy.theta);
  assert.ok(hard.score > easy.score);
  assert.equal(calculateIRTScore([answer("hard", "correct")]), hard.score);
});

test("EAP estimation converges for zero and full scores and remains on the reporting scale", () => {
  const responses = (correct) => Array.from({ length: 20 }, (_, index) => ({
    questionObj: { difficulty: ["easy", "medium", "hard"][index % 3], type: "pg", options: ["a", "b", "c", "d", "e"] },
    status: index < correct ? "correct" : "wrong"
  }));
  const zero = estimateIRTAbility(responses(0));
  const full = estimateIRTAbility(responses(20));
  assert.ok(Number.isFinite(zero.theta));
  assert.ok(Number.isFinite(full.theta));
  assert.ok(zero.theta >= -3.5 && zero.theta <= 3.5);
  assert.ok(full.theta >= -3.5 && full.theta <= 3.5);
  assert.ok(zero.score >= 200 && zero.score <= 1000);
  assert.ok(full.score >= 200 && full.score <= 1000);
  assert.ok(full.theta > zero.theta);
  assert.equal(estimateIRTAbility([]).score, 550);
  assert.throws(() => calculateIRTScore(null), (error) =>
    error instanceof ScoringValidationError && /array/.test(error.message)
  );
  assert.throws(() => estimateIRTAbility([{ questionObj: { difficulty: "easy" }, status: "ungraded" }]), ScoringValidationError);
});

test("3PL EAP remains finite for long all-correct and all-wrong sessions", () => {
  const session = (status) => Array.from({ length: 660 }, (_, index) => ({
    questionObj: {
      difficulty: ["easy", "medium", "hard"][index % 3],
      type: index % 20 === 0 ? "short_answer" : "pg",
      options: ["a", "b", "c", "d", "e"]
    },
    status
  }));
  for (const result of [estimateIRTAbility(session("correct")), estimateIRTAbility(session("wrong"))]) {
    assert.ok(Number.isFinite(result.theta));
    assert.ok(Number.isFinite(result.score));
    assert.ok(result.theta >= -3.5 && result.theta <= 3.5);
  }
});

test("difficulty weight defaults to medium for unspecified question difficulty", () => {
  assert.equal(getDifficultyWeight({ difficulty: "easy" }), 1);
  assert.equal(getDifficultyWeight({ difficulty: "medium" }), 1.5);
  assert.equal(getDifficultyWeight({ difficulty: "hard" }), 2);
  assert.equal(getDifficultyWeight({ difficulty: "unknown" }), 1.5);
});

test("challenge links contain normalized subtest, week, and optional target score", () => {
  const link = createChallengeUrl("https://example.test/portal/?old=value#result", {
    subtestCode: "pu",
    weekKey: "MINGGU1",
    targetScore: 820
  });
  const url = new URL(link);

  assert.equal(url.searchParams.get("subtest"), "PU");
  assert.equal(url.searchParams.get("week"), "minggu1");
  assert.equal(url.searchParams.get("target"), "820");
  assert.equal(url.searchParams.get("old"), "value");
  assert.equal(url.hash, "#result");
  assert.deepEqual(parseChallengeUrl(link), { subtestCode: "PU", weekKey: "minggu1", targetScore: 820 });
});

test("challenge parsing supports package-only links and rejects invalid parameters", () => {
  assert.deepEqual(parseChallengeUrl("?subtest=ppu&week=MINGGU2"), {
    subtestCode: "PPU",
    weekKey: "minggu2",
    targetScore: null
  });
  for (const link of [
    "?week=minggu1",
    "?subtest=INVALID&week=minggu1",
    "?subtest=PU&week=minggu5",
    "?subtest=PU&week=minggu1&target=199",
    "?subtest=PU&week=minggu1&target=1001",
    "?subtest=PU&week=minggu1&target=820.5",
    "?subtest=PU&week=minggu1&target=abc"
  ]) {
    assert.equal(parseChallengeUrl(link), null, link);
  }
});

test("challenge URL creation rejects invalid package and target score values", () => {
  assert.throws(() => createChallengeUrl("https://example.test/", {
    subtestCode: "MARATHON",
    weekKey: "minggu1"
  }), /tidak valid/);
  assert.throws(() => createChallengeUrl("https://example.test/", {
    subtestCode: "PU",
    weekKey: "minggu1",
    targetScore: 820.5
  }), /Skor target/);
  assert.throws(() => createChallengeUrl("https://example.test/", {
    subtestCode: "PU",
    weekKey: "minggu1",
    targetScore: 1001
  }), /Skor target/);
});

test("scoring helpers expose a browser global for the static application", () => {
  const scripts = ["errors.js", "schema-validator.js", "scoring.js"];
  const context = { window: {} };
  for (const script of scripts) {
    const source = fs.readFileSync(path.join(__dirname, "..", "js", script), "utf8");
    vm.runInNewContext(source, context, { filename: script });
  }

  assert.equal(typeof context.window.UTBKScoring.calculateIRTScore, "function");
  assert.equal(typeof context.window.UTBKScoring.parseChallengeUrl, "function");
});

test("custom duel URL round-trips every required parameter", () => {
  const link = buildChallengeUrl("https://example.test/portal/?old=value&week=minggu1#rapor", {
    challenger: "Ayu & Bima",
    subtest: "random",
    count: 10,
    diff: "hard",
    mode: "timed",
    seed: 2481632,
    targetScore: 820,
    targetTime: 615
  });
  const url = new URL(link);

  assert.equal(url.searchParams.get("challenge"), "1");
  assert.equal(url.searchParams.get("challenger"), "Ayu & Bima");
  assert.equal(url.searchParams.get("subtest"), "RANDOM");
  assert.equal(url.searchParams.get("count"), "10");
  assert.equal(url.searchParams.get("diff"), "hard");
  assert.equal(url.searchParams.get("mode"), "timed");
  assert.equal(url.searchParams.get("seed"), "2481632");
  assert.equal(url.searchParams.get("targetScore"), "820");
  assert.equal(url.searchParams.get("targetTime"), "615");
  assert.equal(url.searchParams.has("week"), false);
  assert.equal(url.searchParams.has("target"), false);
  assert.equal(url.searchParams.get("old"), "value");
  assert.equal(url.hash, "#rapor");
  assert.deepEqual(parseChallengeParams(link), {
    challenge: true,
    challenger: "Ayu & Bima",
    subtest: "RANDOM",
    count: 10,
    diff: "hard",
    mode: "timed",
    seed: 2481632,
    targetScore: 820,
    targetTime: 615
  });
});

test("custom duel URL parser rejects invalid or incomplete challenge parameters", () => {
  const valid = "https://example.test/?challenge=1&challenger=Ayu&subtest=PU&count=5&diff=easy&mode=relaxed&seed=2&targetScore=550&targetTime=0";
  assert.equal(parseChallengeParams("https://example.test/?challenge=0&subtest=PU&week=minggu1"), null);
  for (const [parameter, value] of [
    ["challenge", "0"],
    ["subtest", "INVALID"],
    ["count", "7"],
    ["diff", "extreme"],
    ["mode", "pause"],
    ["seed", "0"],
    ["seed", "4294967296"],
    ["targetScore", "1001"],
    ["targetTime", "-1"],
    ["challenger", ""]
  ]) {
    const url = new URL(valid);
    url.searchParams.set(parameter, value);
    assert.equal(parseChallengeParams(url.href), null, `${parameter}=${value}`);
  }
  assert.equal(parseChallengeParams("https://example.test/?challenge=1"), null);
});

test("seeded challenge question selection is repeatable and returns the requested difficulty", () => {
  const bank = {
    PU: {
      minggu1: Array.from({ length: 10 }, (_, index) => ({
        id: `PU-${index}`,
        no: index + 1,
        difficulty: index % 2 ? "hard" : "easy"
      })),
      minggu2: [{ id: "PU-W2", no: 1, difficulty: "medium" }]
    },
    PPU: {
      minggu1: Array.from({ length: 10 }, (_, index) => ({
        id: `PPU-${index}`,
        no: index + 1,
        difficulty: index % 2 ? "hard" : "easy"
      }))
    }
  };
  const config = { subtest: "RANDOM", count: 5, diff: "hard", mode: "timed", seed: 20261209 };
  const first = selectChallengeQuestions(bank, config);
  const second = selectChallengeQuestions(bank, config);

  assert.deepEqual(first, second);
  assert.equal(first.length, 5);
  assert.ok(first.every((question) => question.difficulty === "hard"));
  assert.ok(first.every((question) => ["PU", "PPU"].includes(question.challengeSubtestCode)));
  const differentSeed = selectChallengeQuestions(bank, { ...config, seed: 20261210 });
  assert.notDeepEqual(first.map((question) => question.id), differentSeed.map((question) => question.id));
});

test("seeded question selection rejects insufficient matches and invalid options", () => {
  const bank = { PU: { minggu1: [{ difficulty: "easy" }] } };
  assert.throws(() => selectChallengeQuestions(bank, {
    subtest: "PU", count: 5, diff: "easy", mode: "relaxed", seed: 3
  }), /hanya menyediakan 1 soal/);
  assert.throws(() => selectChallengeQuestions(bank, {
    subtest: "PM", count: 5, diff: "all", mode: "timed", seed: 3
  }), /hanya menyediakan 0 soal/);
  assert.throws(() => selectChallengeQuestions(bank, {
    subtest: "PU", count: 6, diff: "all", mode: "timed", seed: 3
  }), /Jumlah soal/);
});

test("duel evaluator determines score wins, losses, and draws", () => {
  const challenger = { score: 800, timeSeconds: 600, mode: "timed" };
  assert.equal(evaluateChallengeDuel(challenger, { score: 801, timeSeconds: 650, mode: "timed" }), "win");
  assert.equal(evaluateChallengeDuel(challenger, { score: 799, timeSeconds: 500, mode: "timed" }), "lose");
  assert.equal(evaluateChallengeDuel(challenger, { score: 800, timeSeconds: 599, mode: "timed" }), "win");
  assert.equal(evaluateChallengeDuel(challenger, { score: 800, timeSeconds: 601, mode: "timed" }), "lose");
  assert.equal(evaluateChallengeDuel(challenger, { score: 800, timeSeconds: 600, mode: "timed" }), "draw");
  assert.equal(evaluateChallengeDuel(
    { score: 800, timeSeconds: 600, mode: "relaxed" },
    { score: 800, timeSeconds: 1, mode: "relaxed" }
  ), "draw");
  assert.throws(() => evaluateChallengeDuel(challenger, { score: NaN, timeSeconds: 600 }), /angka/);
});
