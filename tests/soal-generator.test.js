const assert = require("node:assert/strict");
const test = require("node:test");
const { QuestionSchemaError } = require("../js/errors.js");
const { createWeek, makeQuestion } = require("../js/soal-generator.js");

const validOptions = ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D", "Pilihan E"];
const validQuestionArguments = [
  "PU",
  2,
  1,
  "Penalaran",
  "Stimulus",
  "Pertanyaan",
  validOptions,
  2,
  "Pembahasan"
];

test("makeQuestion builds a five-option question with a valid answer index", () => {
  const question = makeQuestion(...validQuestionArguments);

  assert.equal(question.type, "pg");
  assert.deepEqual(question.options, validOptions);
  assert.equal(question.answer, 2);
  assert.equal(question.no, 1);
});

test("makeQuestion rejects invalid option sets", () => {
  for (const options of [null, [], ["A", "B", "C", "D"], ["A", "B", "C", "D", "D"], ["A", "B", "C", "D", ""]]) {
    const args = [...validQuestionArguments];
    args[6] = options;
    assert.throws(() => makeQuestion(...args), (error) =>
      error instanceof QuestionSchemaError && /Format pilihan tidak valid/.test(error.message)
    );
  }
});

test("makeQuestion rejects answers outside the zero-based option range", () => {
  for (const answer of [-1, 5, 1.5, "2"]) {
    const args = [...validQuestionArguments];
    args[7] = answer;
    assert.throws(() => makeQuestion(...args), (error) =>
      error instanceof QuestionSchemaError && /Indeks jawaban tidak valid/.test(error.message)
    );
  }
});

test("createWeek rejects unsupported week numbers", () => {
  for (const week of [1, 0, 5, "2"]) {
    assert.throws(() => createWeek(week), (error) =>
      error instanceof QuestionSchemaError && /tidak didukung/.test(error.message)
    );
  }
});

test("generated weekly banks include complex-table and short-answer question shapes", () => {
  for (const week of [2, 3, 4]) {
    const questions = createWeek(week);
    const complexQuestion = questions.PU.find((question) => question.type === "complex_table");
    const shortAnswerQuestion = questions.PPU.find((question) => question.type === "short_answer");

    assert.ok(complexQuestion);
    assert.equal(complexQuestion.statements.length, 4);
    assert.deepEqual(complexQuestion.answer, [true, false, true, false]);
    assert.ok(shortAnswerQuestion);
    assert.equal(typeof shortAnswerQuestion.answer, "string");
  }
});
