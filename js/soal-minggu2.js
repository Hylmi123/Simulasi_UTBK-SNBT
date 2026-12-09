/** Bank soal HOTS UTBK-SNBT Minggu 2. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const isCommonJS = typeof module !== "undefined" && module.exports;
  if (!target.bankSoal && isCommonJS) {
    target.bankSoal = require("./soal-minggu1.js");
  }
  if (!target.UTBKSoalFactory && isCommonJS) {
    target.UTBKSoalFactory = require("./soal-generator.js");
  }
  if (!target.bankSoal) {
    throw new Error("soal-minggu1.js harus dimuat sebelum soal-minggu2.js.");
  }
  if (!target.UTBKSoalFactory) {
    throw new Error("soal-generator.js harus dimuat sebelum soal-minggu2.js.");
  }
  const weekQuestions = target.UTBKSoalFactory.createWeek(2);

  ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].forEach((subtestCode) => {
    const subtest = target.bankSoal[subtestCode];
    if (!subtest) {
      throw new Error(`Data subtes ${subtestCode} tidak ditemukan di bank soal.`);
    }

    target.bankSoal[subtestCode] = {
      minggu1: subtest.minggu1,
      minggu2: weekQuestions[subtestCode],
      minggu3: subtest.minggu3,
      minggu4: subtest.minggu4
    };
  });

  if (isCommonJS) {
    module.exports = target.bankSoal;
  }
})();
