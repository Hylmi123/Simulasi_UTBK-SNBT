const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const expectedCounts = { PU: 35, PPU: 20, PBM: 20, PK: 20, LBI: 30, LBE: 20, PM: 20 };
const browserScriptFiles = [
  "soal-minggu1.js",
  "soal-generator.js",
  "soal-minggu2.js",
  "soal-minggu3.js",
  "soal-minggu4.js"
];

function assertQuestionBank(bank) {
  assert.deepEqual(Object.keys(bank), Object.keys(expectedCounts));
  for (const [subtestCode, expectedCount] of Object.entries(expectedCounts)) {
    for (let weekNumber = 1; weekNumber <= 4; weekNumber += 1) {
      const weekKey = `minggu${weekNumber}`;
      const questions = bank[subtestCode][weekKey];
      assert.equal(questions.length, expectedCount, `${subtestCode} ${weekKey} count`);

      for (const [index, question] of questions.entries()) {
        assert.equal(question.no, index + 1, `${subtestCode} ${weekKey} question number`);
        assert.ok(question.category, `${subtestCode} ${weekKey} category`);
        assert.ok(question.stimulus, `${subtestCode} ${weekKey} stimulus`);
        assert.ok(question.question, `${subtestCode} ${weekKey} prompt`);
        assert.ok(question.explanation, `${subtestCode} ${weekKey} explanation`);
        assert.ok(["easy", "medium", "hard"].includes(question.difficulty));

        if (question.type === "pg") {
          assert.equal(question.options.length, 5, `${subtestCode} ${weekKey} options`);
          assert.equal(new Set(question.options).size, 5, `${subtestCode} ${weekKey} unique options`);
          assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer <= 4);
        } else if (question.type === "complex_table") {
          assert.equal(question.statements.length, question.answer.length);
          assert.ok(question.answer.every((answer) => typeof answer === "boolean"));
        } else if (question.type === "short_answer") {
          assert.equal(typeof question.answer, "string");
        } else {
          assert.fail(`Unsupported question type: ${question.type}`);
        }
      }
    }
  }
}

test("CommonJS bank modules export all 660 weekly questions", () => {
  const bank = require("../js/soal-minggu4.js");

  assertQuestionBank(bank);
  assert.strictEqual(require("../js/soal-minggu1.js"), bank);
  assert.strictEqual(require("../js/soal-minggu2.js"), bank);
  assert.strictEqual(require("../js/soal-minggu3.js"), bank);
});

test("bank modules populate the browser global when loaded as classic scripts", () => {
  const context = { window: {}, console };
  for (const fileName of browserScriptFiles) {
    const source = fs.readFileSync(path.join(__dirname, "..", "js", fileName), "utf8");
    vm.runInNewContext(source, context, { filename: fileName });
  }

  assertQuestionBank(context.window.bankSoal);
  assert.equal(typeof context.window.UTBKSoalFactory.createWeek, "function");
});
