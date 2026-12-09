/** CommonJS aggregator for the per-subtest Week 1 browser modules. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const isCommonJS = typeof module !== "undefined" && module.exports;

  if (isCommonJS) {
    ["pu", "ppu", "pbm", "pk", "lbi", "lbe", "pm"].forEach((code) => {
      require(`./minggu1/${code}.js`);
    });
  }
  if (!target.bankSoal) {
    throw new Error("Muat tujuh modul js/minggu1/ sebelum soal-minggu1.js di browser.");
  }
  if (isCommonJS) module.exports = target.bankSoal;
})();
