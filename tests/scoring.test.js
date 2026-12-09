const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const { calculateIRTScore, createChallengeUrl, getDifficultyWeight, parseChallengeUrl } = require("../js/scoring.js");

function answer(difficulty, status) {
  return { questionObj: { difficulty }, status };
}

test("IRT practice score applies difficulty weights to correct answers", () => {
  assert.equal(calculateIRTScore([answer("easy", "correct"), answer("hard", "wrong")]), 467);
  assert.equal(calculateIRTScore([answer("easy", "wrong"), answer("hard", "correct")]), 733);
  assert.equal(calculateIRTScore([answer("easy", "correct"), answer("medium", "correct"), answer("hard", "wrong")]), 644);
});

test("IRT practice score stays within its minimum and maximum bounds", () => {
  assert.equal(calculateIRTScore([]), 200);
  assert.equal(calculateIRTScore([answer("easy", "wrong"), answer("hard", "empty")]), 200);
  assert.equal(calculateIRTScore([answer("easy", "correct"), answer("hard", "correct")]), 1000);
  assert.throws(() => calculateIRTScore(null), /array/);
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
  const source = fs.readFileSync(path.join(__dirname, "..", "js", "scoring.js"), "utf8");
  const context = { window: {} };

  vm.runInNewContext(source, context);

  assert.equal(typeof context.window.UTBKScoring.calculateIRTScore, "function");
  assert.equal(typeof context.window.UTBKScoring.parseChallengeUrl, "function");
});
