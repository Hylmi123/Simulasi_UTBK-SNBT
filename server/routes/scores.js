"use strict";

const { randomUUID } = require("node:crypto");
const schemaValidator = require("../../js/schema-validator.js");
const { ScoringValidationError } = require("../../js/errors.js");

const SUBTEST_CODES = new Set(["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"]);

function createScoreRoutes({ repository, now = () => new Date() }) {
  if (!repository || typeof repository.insertScore !== "function" || typeof repository.listScores !== "function") {
    throw new TypeError("Score routes require a repository implementing insertScore and listScores.");
  }

  return {
    health() {
      return {
        status: "ok",
        mode: repository.mode === "memory" ? "memory" : "persistent",
        timestamp: now().toISOString(),
        version: "1.4.0"
      };
    },

    async submit(payload) {
      schemaValidator.validateScoreSubmission(payload);
      const score = {
        id: payload.id || randomUUID(),
        participantName: payload.participantName.trim(),
        subtest: payload.subtest,
        week: payload.week,
        irtScore: payload.irtScore,
        theta: payload.theta,
        correctCount: payload.correctCount,
        totalQuestions: payload.totalQuestions,
        durationSeconds: payload.durationSeconds,
        createdAt: now().toISOString()
      };
      return repository.insertScore(score);
    },

    async leaderboard(searchParams) {
      const subtest = searchParams.get("subtest") || undefined;
      const week = searchParams.get("week") || undefined;
      const rawLimit = searchParams.get("limit");
      const limit = rawLimit === null ? 20 : Number(rawLimit);

      if (subtest && !SUBTEST_CODES.has(subtest)) {
        throw new ScoringValidationError("Filter subtes tidak valid.", {
          details: { path: "query.subtest", value: subtest }
        });
      }
      if (week && !/^minggu[1-4]$/.test(week)) {
        throw new ScoringValidationError("Filter paket harus berupa minggu1 sampai minggu4.", {
          details: { path: "query.week", value: week }
        });
      }
      if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        throw new ScoringValidationError("Limit leaderboard harus bilangan bulat antara 1 dan 100.", {
          details: { path: "query.limit", value: rawLimit }
        });
      }

      const scores = await repository.listScores({ subtest, week, limit });
      return scores
        .sort((left, right) =>
          right.irtScore - left.irtScore ||
          left.durationSeconds - right.durationSeconds ||
          left.createdAt.localeCompare(right.createdAt)
        )
        .slice(0, limit)
        .map((score, index) => {
          const row = { ...score };
          delete row.rank;
          return { rank: index + 1, ...row };
        });
    }
  };
}

module.exports = { createScoreRoutes };
