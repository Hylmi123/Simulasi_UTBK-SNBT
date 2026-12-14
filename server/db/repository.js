"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

class ScoreRepository {
  constructor({ mode = "memory", filePath, adapter } = {}) {
    if (!["memory", "persistent"].includes(mode)) {
      throw new TypeError(`Unsupported score repository mode: ${mode}`);
    }
    if (adapter && (typeof adapter.insertScore !== "function" || typeof adapter.listScores !== "function")) {
      throw new TypeError("A score database adapter must implement insertScore and listScores.");
    }

    this.mode = adapter ? "persistent" : mode;
    this.adapter = adapter || null;
    this.filePath = filePath || path.join(__dirname, "..", "data", "scores.json");
    this.rows = [];
    this.initialized = !adapter && mode === "memory";
    this.writeTail = Promise.resolve();
  }

  async initialize() {
    if (this.adapter) {
      if (typeof this.adapter.initialize === "function") await this.adapter.initialize();
      this.initialized = true;
      return this;
    }
    if (this.mode === "persistent") {
      try {
        const content = await fs.readFile(this.filePath, "utf8");
        const rows = JSON.parse(content);
        if (!Array.isArray(rows)) throw new TypeError("Score data must be a JSON array.");
        this.rows = rows;
      } catch (error) {
        if (error.code !== "ENOENT") {
          throw new Error(`Could not load score repository at ${this.filePath}: ${error.message}`, { cause: error });
        }
      }
    }
    this.initialized = true;
    return this;
  }

  async insertScore(score) {
    this.assertInitialized();
    if (this.adapter) return this.adapter.insertScore(score);

    const insert = async () => {
      const existing = this.rows.find((row) => row.id === score.id);
      if (existing) return existing;
      const row = { ...score };
      const nextRows = [...this.rows, row];
      if (this.mode === "persistent") await this.persistRows(nextRows);
      this.rows = nextRows;
      return row;
    };
    if (this.mode === "memory") return insert();

    const write = this.writeTail.then(insert);
    this.writeTail = write.catch(() => {});
    return write;
  }

  async listScores({ subtest, week, limit = 20 } = {}) {
    this.assertInitialized();
    if (this.adapter) return this.adapter.listScores({ subtest, week, limit });

    return this.rows
      .filter((row) => (!subtest || row.subtest === subtest) && (!week || row.week === week))
      .sort((left, right) =>
        right.irtScore - left.irtScore ||
        left.durationSeconds - right.durationSeconds ||
        left.createdAt.localeCompare(right.createdAt)
      )
      .slice(0, limit)
      .map((row, index) => ({ rank: index + 1, ...row }));
  }

  async persistRows(rows) {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    const temporaryPath = `${this.filePath}.${process.pid}.${randomUUID()}.tmp`;
    try {
      await fs.writeFile(temporaryPath, `${JSON.stringify(rows, null, 2)}\n`, { flag: "wx" });
      await fs.rename(temporaryPath, this.filePath);
    } catch (error) {
      await fs.rm(temporaryPath, { force: true });
      throw new Error(`Could not persist score repository at ${this.filePath}: ${error.message}`, { cause: error });
    }
  }

  assertInitialized() {
    if (!this.initialized) throw new Error("ScoreRepository.initialize() must complete before use.");
  }
}

function createScoreRepositoryFromEnvironment(env = process.env, adapterFactory) {
  if (env.DATABASE_URL) {
    let selectedAdapterFactory = adapterFactory;
    if (!selectedAdapterFactory && env.DATABASE_ADAPTER_MODULE) {
      const adapterModulePath = path.resolve(env.DATABASE_ADAPTER_MODULE);
      const adapterModule = require(adapterModulePath);
      selectedAdapterFactory = adapterModule.createScoreAdapter || adapterModule.default || adapterModule;
    }
    if (typeof selectedAdapterFactory !== "function") {
      throw new Error("DATABASE_URL is configured, but no database adapter was supplied.");
    }
    return new ScoreRepository({ mode: "persistent", adapter: selectedAdapterFactory(env.DATABASE_URL) });
  }
  return new ScoreRepository({
    mode: env.SCORE_STORAGE || "persistent",
    filePath: env.SCORE_FILE || undefined
  });
}

module.exports = { ScoreRepository, createScoreRepositoryFromEnvironment };
