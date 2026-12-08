/** Bank soal HOTS UTBK-SNBT Minggu 2. */
(() => {
  if (!window.bankSoal) {
    throw new Error("soal-minggu1.js harus dimuat sebelum soal-minggu2.js.");
  }
  if (!window.UTBKSoalFactory) {
    throw new Error("soal-generator.js harus dimuat sebelum soal-minggu2.js.");
  }
  const weekQuestions = window.UTBKSoalFactory.createWeek(2);

  ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].forEach((subtestCode) => {
    const subtest = window.bankSoal[subtestCode];
    if (!subtest) {
      throw new Error(`Data subtes ${subtestCode} tidak ditemukan di bank soal.`);
    }

    window.bankSoal[subtestCode] = {
      minggu1: subtest.minggu1,
      minggu2: weekQuestions[subtestCode],
      minggu3: subtest.minggu3,
      minggu4: subtest.minggu4
    };
  });
})();
