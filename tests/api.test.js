const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { createApiClient } = require("../js/api-client.js");
const { ScoringValidationError } = require("../js/errors.js");
const { ScoreRepository, createScoreRepositoryFromEnvironment } = require("../server/db/repository.js");
const { createHttpApp, startServer } = require("../server/app.js");

const validSubmission = {
  participantName: "Peserta UTBK",
  subtest: "PU",
  week: "minggu1",
  irtScore: 820,
  theta: 1.45,
  correctCount: 28,
  totalQuestions: 35,
  durationSeconds: 1200
};

async function createServerHarness(t, { repository, corsOrigin = "*" } = {}) {
  const scoreRepository = repository || new ScoreRepository({ mode: "memory" });
  if (!scoreRepository.initialized) await scoreRepository.initialize();
  const server = http.createServer(createHttpApp({ repository: scoreRepository, corsOrigin }));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  return { baseUrl: `http://127.0.0.1:${server.address().port}`, server, repository: scoreRepository };
}

test("health endpoint reports mode, timestamp, version, and complete CORS headers", async (t) => {
  const { baseUrl } = await createServerHarness(t, { corsOrigin: "https://portal.example" });
  const response = await fetch(`${baseUrl}/api/health`, { headers: { Origin: "https://portal.example" } });
  const health = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(health, {
    status: "ok",
    mode: "memory",
    timestamp: health.timestamp,
    version: "1.4.0"
  });
  assert.doesNotThrow(() => new Date(health.timestamp).toISOString());
  assert.equal(response.headers.get("access-control-allow-origin"), "https://portal.example");
  assert.equal(response.headers.get("access-control-allow-methods"), "GET, POST, OPTIONS");
  assert.equal(response.headers.get("access-control-allow-headers"), "Content-Type");

  const preflight = await fetch(`${baseUrl}/api/scores`, {
    method: "OPTIONS",
    headers: { Origin: "https://portal.example", "Access-Control-Request-Method": "POST" }
  });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("access-control-allow-origin"), "https://portal.example");
});

test("score endpoint validates payloads with typed errors and accepts valid submissions", async (t) => {
  const { baseUrl, repository } = await createServerHarness(t);
  const response = await fetch(`${baseUrl}/api/scores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(validSubmission)
  });
  const created = await response.json();
  assert.equal(response.status, 201);
  assert.equal(created.score.participantName, validSubmission.participantName);
  assert.equal(created.score.irtScore, validSubmission.irtScore);
  assert.match(created.score.id, /^[0-9a-f-]{36}$/i);
  assert.equal((await repository.listScores({})).length, 1);

  const invalid = await fetch(`${baseUrl}/api/scores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...validSubmission, irtScore: 1200 })
  });
  const failure = await invalid.json();
  assert.equal(invalid.status, 400);
  assert.equal(failure.error.name, ScoringValidationError.name);
  assert.equal(failure.error.code, "SCORING_VALIDATION_FAILED");
  assert.ok(failure.error.timestamp);
});

test("leaderboard filters by subtest and week, sorts by score then duration, and bounds limit", async (t) => {
  const { baseUrl } = await createServerHarness(t);
  for (const submission of [
    { ...validSubmission, participantName: "Lambat", irtScore: 900, durationSeconds: 1500 },
    { ...validSubmission, participantName: "Cepat", irtScore: 900, durationSeconds: 1100 },
    { ...validSubmission, participantName: "Skor Lain", irtScore: 700 },
    { ...validSubmission, participantName: "PPU", subtest: "PPU" },
    { ...validSubmission, participantName: "Minggu 2", week: "minggu2" }
  ]) {
    const response = await fetch(`${baseUrl}/api/scores`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission)
    });
    assert.equal(response.status, 201);
  }

  const response = await fetch(`${baseUrl}/api/leaderboard?subtest=PU&week=minggu1&limit=2`);
  const result = await response.json();
  assert.equal(response.status, 200);
  assert.deepEqual(result.scores.map((score) => score.participantName), ["Cepat", "Lambat"]);
  assert.deepEqual(result.scores.map((score) => score.rank), [1, 2]);

  const invalidLimit = await fetch(`${baseUrl}/api/leaderboard?limit=101`);
  assert.equal(invalidLimit.status, 400);
  const invalidFilter = await fetch(`${baseUrl}/api/leaderboard?subtest=OTHER`);
  assert.equal(invalidFilter.status, 400);
});

test("HTTP app handles malformed JSON, unknown routes, and unsupported methods", async (t) => {
  const { baseUrl } = await createServerHarness(t);
  const malformed = await fetch(`${baseUrl}/api/scores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{invalid"
  });
  assert.equal(malformed.status, 400);
  assert.equal((await malformed.json()).error.code, "SCORING_VALIDATION_FAILED");

  const missing = await fetch(`${baseUrl}/api/missing`);
  assert.equal(missing.status, 404);
  const wrongMethod = await fetch(`${baseUrl}/api/health`, { method: "POST" });
  assert.equal(wrongMethod.status, 405);
  assert.equal(wrongMethod.headers.get("allow"), "GET, POST, OPTIONS");
});

test("offline API client retains local queue and later flushes it without throwing", async () => {
  let queue = [];
  let configuredUrl = "";
  let fetchCalls = 0;
  const client = createApiClient({
    getBaseUrl: () => configuredUrl,
    getQueue: () => queue,
    saveQueue: (nextQueue) => { queue = nextQueue; },
    fetchImpl: async () => {
      fetchCalls++;
      return { ok: true, status: 201 };
    },
    createId: () => "123e4567-e89b-42d3-a456-426614174000"
  });

  const offline = await client.submitScore(validSubmission);
  assert.deepEqual(offline, { status: "queued", pending: 1, reason: "offline-or-unconfigured" });
  assert.equal(queue.length, 1);
  assert.equal(fetchCalls, 0);

  configuredUrl = "https://api.example.test/";
  const synced = await client.flushQueue();
  assert.deepEqual(synced, { status: "synced", pending: 0 });
  assert.deepEqual(queue, []);
  assert.equal(fetchCalls, 1);
  assert.throws(() => client.normalizeBaseUrl("file:///tmp/api"), TypeError);
});

test("offline API client keeps the queue when server or network is unavailable", async () => {
  let queue = [{ ...validSubmission, id: "123e4567-e89b-42d3-a456-426614174000" }];
  const client = createApiClient({
    getBaseUrl: () => "https://api.example.test",
    getQueue: () => queue,
    saveQueue: (nextQueue) => { queue = nextQueue; },
    fetchImpl: async () => { throw new Error("offline"); }
  });

  assert.deepEqual(await client.flushQueue(), {
    status: "queued",
    pending: 1,
    reason: "network-unavailable"
  });
  assert.equal(queue.length, 1);
});

test("API client retains queued scores for invalid endpoints and rejected server responses", async () => {
  let queue = [{ ...validSubmission, id: "123e4567-e89b-42d3-a456-426614174000" }];
  let endpoint = "not-a-url";
  const client = createApiClient({
    getBaseUrl: () => endpoint,
    getQueue: () => queue,
    saveQueue: (nextQueue) => { queue = nextQueue; },
    fetchImpl: async () => ({ ok: false, status: 503 })
  });

  assert.deepEqual(await client.flushQueue(), {
    status: "queued",
    pending: 1,
    reason: "invalid-endpoint"
  });
  endpoint = "https://api.example.test";
  assert.deepEqual(await client.flushQueue(), {
    status: "queued",
    pending: 1,
    reason: "server-rejected"
  });
  assert.equal(queue.length, 1);
});

test("API client drains scores queued while an earlier empty flush is completing", async () => {
  let queue = [];
  let posted = 0;
  const client = createApiClient({
    getBaseUrl: () => "https://api.example.test",
    getQueue: () => queue,
    saveQueue: (nextQueue) => { queue = nextQueue; },
    fetchImpl: async () => {
      posted++;
      return { ok: true, status: 201 };
    },
    createId: () => "123e4567-e89b-42d3-a456-426614174000"
  });

  const initialFlush = client.flushQueue();
  const submission = client.submitScore(validSubmission);
  assert.equal((await initialFlush).status, "synced");
  assert.equal((await submission).status, "synced");
  assert.equal(posted, 1);
  assert.equal(queue.length, 0);
});

test("API client preserves scores added while a network request is in flight", async () => {
  let queue = [];
  let requestCount = 0;
  let releaseFirstRequest;
  const firstRequest = new Promise((resolve) => { releaseFirstRequest = resolve; });
  const client = createApiClient({
    getBaseUrl: () => "https://api.example.test",
    getQueue: () => queue,
    saveQueue: (nextQueue) => { queue = nextQueue; },
    fetchImpl: async () => {
      requestCount++;
      if (requestCount === 1) await firstRequest;
      return { ok: true, status: 201 };
    },
    createId: (() => {
      let nextId = 0;
      return () => `123e4567-e89b-42d3-a456-42661417400${nextId++}`;
    })()
  });

  const firstSubmission = client.submitScore(validSubmission);
  const secondSubmission = client.submitScore({ ...validSubmission, participantName: "Peserta Kedua" });
  releaseFirstRequest();
  await Promise.all([firstSubmission, secondSubmission]);
  assert.equal(requestCount, 2);
  assert.equal(queue.length, 0);
});

test("JSON repository persists rows, deduplicates IDs, and selects persistent mode", async (t) => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "utbk-scores-"));
  const filePath = path.join(directory, "scores.json");
  t.after(() => fs.rm(directory, { recursive: true, force: true }));

  const repository = new ScoreRepository({ mode: "persistent", filePath });
  await repository.initialize();
  const row = { ...validSubmission, id: "123e4567-e89b-42d3-a456-426614174000", createdAt: "2026-01-01T00:00:00.000Z" };
  await repository.insertScore(row);
  await repository.insertScore({ ...row, irtScore: 200 });
  assert.equal((await repository.listScores({})).length, 1);

  await Promise.all([
    repository.insertScore({ ...row, id: "123e4567-e89b-42d3-a456-426614174001" }),
    repository.insertScore({ ...row, id: "123e4567-e89b-42d3-a456-426614174002" })
  ]);
  assert.equal((await repository.listScores({})).length, 3);

  const reopened = new ScoreRepository({ mode: "persistent", filePath });
  await reopened.initialize();
  assert.equal((await reopened.listScores({}))[0].irtScore, row.irtScore);
  assert.equal(reopened.mode, "persistent");
  assert.throws(() => repository.assertInitialized.call(new ScoreRepository({ mode: "persistent" })), /initialize/);
});

test("repository environment selects local storage and requires an adapter for DATABASE_URL", async (t) => {
  assert.equal(createScoreRepositoryFromEnvironment({ SCORE_STORAGE: "memory" }).mode, "memory");
  assert.equal(createScoreRepositoryFromEnvironment({}).mode, "persistent");
  assert.throws(() => createScoreRepositoryFromEnvironment({ SCORE_STORAGE: "unknown" }), /Unsupported score repository mode/);
  assert.throws(() => createScoreRepositoryFromEnvironment({ DATABASE_URL: "postgres://db" }), /no database adapter/);

  let initialized = false;
  const cloudRepository = createScoreRepositoryFromEnvironment(
    { DATABASE_URL: "libsql://db.example" },
    () => ({
      async initialize() { initialized = true; },
      async insertScore(score) { return score; },
      async listScores() { return []; }
    })
  );
  await cloudRepository.initialize();
  assert.equal(initialized, true);
  assert.equal(cloudRepository.mode, "persistent");

  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "utbk-adapter-"));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));
  const adapterModulePath = path.join(directory, "adapter.cjs");
  await fs.writeFile(adapterModulePath, "module.exports = (url) => ({ url, insertScore() {}, listScores() {} });");
  const loadedAdapter = createScoreRepositoryFromEnvironment({
    DATABASE_URL: "postgres://db",
    DATABASE_ADAPTER_MODULE: adapterModulePath
  });
  assert.equal(loadedAdapter.adapter.url, "postgres://db");
});

test("server startup accepts injected repositories and supports ephemeral ports", async (t) => {
  const repository = new ScoreRepository({ mode: "memory" });
  const server = await startServer({ env: { PORT: "0", CORS_ORIGIN: "*" }, repository });
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
  assert.equal(response.status, 200);
});

test("database schema declares score fields and leaderboard index", async () => {
  const schema = await fs.readFile(path.join(__dirname, "..", "server", "db", "schema.sql"), "utf8");
  for (const column of [
    "id TEXT PRIMARY KEY",
    "participant_name TEXT NOT NULL",
    "subtest TEXT NOT NULL",
    "week TEXT NOT NULL",
    "irt_score INTEGER NOT NULL",
    "theta REAL NOT NULL",
    "correct_count INTEGER NOT NULL",
    "total_questions INTEGER NOT NULL",
    "duration_seconds INTEGER NOT NULL",
    "created_at TEXT NOT NULL"
  ]) {
    assert.ok(schema.includes(column), `Schema missing ${column}`);
  }
  assert.match(schema, /scores_leaderboard_idx/);
});
