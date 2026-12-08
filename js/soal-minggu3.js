/** Bank soal HOTS UTBK-SNBT Minggu 3. */
(() => {
  if (!window.bankSoal || !window.UTBKSoalFactory) {
    throw new Error("Bank soal dan generator harus dimuat sebelum soal-minggu3.js.");
  }

  const weekQuestions = window.UTBKSoalFactory.createWeek(3);
  ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].forEach((subtestCode) => {
    const subtest = window.bankSoal[subtestCode];
    if (!subtest) {
      throw new Error(`Data subtes ${subtestCode} tidak ditemukan di bank soal.`);
    }

    subtest.minggu3 = weekQuestions[subtestCode];
  });
})();
