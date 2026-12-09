/** Difficulty-weighted practice scoring and shareable challenge URL helpers. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const VALID_SUBTESTS = new Set(["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"]);
  const VALID_WEEKS = new Set(["minggu1", "minggu2", "minggu3", "minggu4"]);
  const SCORE_MIN = 200;
  const SCORE_MAX = 1000;

  function getDifficultyWeight(question) {
    return { easy: 1, medium: 1.5, hard: 2 }[question?.difficulty] || 1.5;
  }

  function calculateIRTScore(items) {
    if (!Array.isArray(items)) {
      throw new TypeError("Daftar jawaban harus berupa array.");
    }

    const totalWeight = items.reduce((sum, item) => sum + getDifficultyWeight(item.questionObj), 0);
    if (totalWeight === 0) return SCORE_MIN;
    const earnedWeight = items.reduce(
      (sum, item) => sum + (item.status === "correct" ? getDifficultyWeight(item.questionObj) : 0),
      0
    );
    return Math.max(SCORE_MIN, Math.min(SCORE_MAX, Math.round(SCORE_MIN + (earnedWeight / totalWeight) * 800)));
  }

  function parseChallengeUrl(input) {
    let url;
    try {
      url = new URL(input, "https://utbk-snbt.invalid");
    } catch {
      return null;
    }

    const params = url.searchParams;
    const subtestCode = params.get("subtest")?.toUpperCase();
    const weekKey = params.get("week")?.toLowerCase();
    if (!VALID_SUBTESTS.has(subtestCode) || !VALID_WEEKS.has(weekKey)) return null;

    const targetValue = params.get("target");
    let targetScore = null;
    if (targetValue !== null) {
      if (!/^\d{3,4}$/.test(targetValue)) return null;
      targetScore = Number(targetValue);
      if (!Number.isInteger(targetScore) || targetScore < SCORE_MIN || targetScore > SCORE_MAX) return null;
    }

    return { subtestCode, weekKey, targetScore };
  }

  function createChallengeUrl(baseUrl, { subtestCode, weekKey, targetScore = null }) {
    const normalizedCode = typeof subtestCode === "string" ? subtestCode.toUpperCase() : "";
    const normalizedWeek = typeof weekKey === "string" ? weekKey.toLowerCase() : "";
    if (!VALID_SUBTESTS.has(normalizedCode) || !VALID_WEEKS.has(normalizedWeek)) {
      throw new RangeError("Subtes atau minggu tantangan tidak valid.");
    }
    if (
      targetScore !== null &&
      (!Number.isInteger(targetScore) || targetScore < SCORE_MIN || targetScore > SCORE_MAX)
    ) {
      throw new RangeError(`Skor target harus bilangan bulat ${SCORE_MIN}–${SCORE_MAX}.`);
    }

    const url = new URL(baseUrl);
    url.searchParams.set("subtest", normalizedCode);
    url.searchParams.set("week", normalizedWeek);
    if (targetScore === null) {
      url.searchParams.delete("target");
    } else {
      url.searchParams.set("target", String(targetScore));
    }
    return url.href;
  }

  const scoring = { calculateIRTScore, createChallengeUrl, getDifficultyWeight, parseChallengeUrl };
  target.UTBKScoring = scoring;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = scoring;
  }
})();
