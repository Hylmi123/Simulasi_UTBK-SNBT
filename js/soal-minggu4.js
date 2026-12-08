/** Bank soal HOTS UTBK-SNBT Minggu 4. */
(() => {
  if (!window.bankSoal || !window.UTBKSoalFactory) {
    throw new Error("Bank soal dan generator harus dimuat sebelum soal-minggu4.js.");
  }

  const weekQuestions = window.UTBKSoalFactory.createWeek(4);
  ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].forEach((subtestCode) => {
    const subtest = window.bankSoal[subtestCode];
    if (!subtest) {
      throw new Error(`Data subtes ${subtestCode} tidak ditemukan di bank soal.`);
    }

    subtest.minggu4 = weekQuestions[subtestCode];
  });
})();
