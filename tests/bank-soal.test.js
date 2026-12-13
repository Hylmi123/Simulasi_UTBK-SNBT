const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const { validateQuestion } = require("../js/schema-validator.js");

const expectedCounts = { PU: 35, PPU: 20, PBM: 20, PK: 20, LBI: 30, LBE: 20, PM: 20 };
const browserScriptFiles = [
  "errors.js",
  "schema-validator.js",
  "minggu1/pu.js",
  "minggu1/ppu.js",
  "minggu1/pbm.js",
  "minggu1/pk.js",
  "minggu1/lbi.js",
  "minggu1/lbe.js",
  "minggu1/pm.js",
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
        assert.strictEqual(
          validateQuestion(question, { path: `${subtestCode}.${weekKey}[${index}]` }),
          question
        );
        assert.equal(question.no, index + 1, `${subtestCode} ${weekKey} question number`);
        assert.ok(question.category, `${subtestCode} ${weekKey} category`);
        assert.ok(question.stimulus, `${subtestCode} ${weekKey} stimulus`);
        assert.ok(question.question, `${subtestCode} ${weekKey} prompt`);
        assert.ok(question.explanation, `${subtestCode} ${weekKey} explanation`);
        assert.ok(["easy", "medium", "hard"].includes(question.difficulty));
        const plainStimulus = question.stimulus
          .replace(/<[^>]*>/g, " ")
          .replace(/&nbsp;/gi, " ")
          .replace(/\s+/g, " ")
          .trim();
        assert.doesNotMatch(
          plainStimulus,
          /^merujuk pada\b.{0,220}\b(?:teks|bacaan|paragraf|soal) sebelumnya\b/i,
          `${subtestCode} ${weekKey} question ${question.no} must contain its referenced stimulus`
        );
        assert.doesNotMatch(
          plainStimulus,
          /^berdasarkan (?:bacaan|teks) (?:pada|di) (?:soal|nomor) sebelumnya\b/i,
          `${subtestCode} ${weekKey} question ${question.no} must contain its referenced stimulus`
        );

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
  for (const [code, fileName] of Object.entries({
    PU: "pu",
    PPU: "ppu",
    PBM: "pbm",
    PK: "pk",
    LBI: "lbi",
    LBE: "lbe",
    PM: "pm"
  })) {
    assert.strictEqual(require(`../js/minggu1/${fileName}.js`), bank[code]);
  }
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

test("Week 1 bank modules and aggregator stay below the 500-line limit", () => {
  const moduleFiles = ["pu", "ppu", "pbm", "pk", "lbi", "lbe", "pm"];
  for (const fileName of moduleFiles) {
    const source = fs.readFileSync(path.join(__dirname, "..", "js", "minggu1", `${fileName}.js`), "utf8");
    assert.ok(source.split("\n").length < 500, `${fileName}.js must stay below 500 lines`);
  }
  const aggregator = fs.readFileSync(path.join(__dirname, "..", "js", "soal-minggu1.js"), "utf8");
  assert.ok(aggregator.split("\n").length < 60, "soal-minggu1.js must stay below 60 lines");
});
