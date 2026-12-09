/** Bank soal HOTS UTBK-SNBT Minggu 3. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const isCommonJS = typeof module !== "undefined" && module.exports;
  if (!target.bankSoal && isCommonJS) {
    target.bankSoal = require("./soal-minggu2.js");
  }
  if (!target.UTBKSoalFactory && isCommonJS) {
    target.UTBKSoalFactory = require("./soal-generator.js");
  }
  if (!target.bankSoal || !target.UTBKSoalFactory) {
    throw new Error("Bank soal dan generator harus dimuat sebelum soal-minggu3.js.");
  }

  const weekQuestions = target.UTBKSoalFactory.createWeek(3);
  ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].forEach((subtestCode) => {
    const subtest = target.bankSoal[subtestCode];
    if (!subtest) {
      throw new Error(`Data subtes ${subtestCode} tidak ditemukan di bank soal.`);
    }

    subtest.minggu3 = weekQuestions[subtestCode];
  });

  if (isCommonJS) {
    module.exports = target.bankSoal;
  }
})();
