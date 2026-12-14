"use strict";

const http = require("node:http");
const { ScoringValidationError, UTBKBaseError } = require("../js/errors.js");
const { ScoreRepository, createScoreRepositoryFromEnvironment } = require("./db/repository.js");
const { createScoreRoutes } = require("./routes/scores.js");

const MAX_BODY_BYTES = 64 * 1024;
const ALLOWED_METHODS = "GET, POST, OPTIONS";
const ALLOWED_HEADERS = "Content-Type";

function createHttpApp({
  repository = new ScoreRepository({ mode: "memory" }),
  corsOrigin = "*",
  now
} = {}) {
  const routes = createScoreRoutes({ repository, now });
  const allowedOrigins = String(corsOrigin).split(",").map((origin) => origin.trim()).filter(Boolean);

  return async function handleRequest(request, response) {
    applyCorsHeaders(request, response, allowedOrigins);
    if (request.method === "OPTIONS") {
      response.writeHead(204);
      response.end();
      return;
    }

    try {
      const requestUrl = new URL(request.url, "http://localhost");
      if (requestUrl.pathname === "/api/health" && request.method === "GET") {
        return writeJson(response, 200, routes.health());
      }
      if (requestUrl.pathname === "/api/scores" && request.method === "POST") {
        const payload = await readJsonBody(request);
        const score = await routes.submit(payload);
        return writeJson(response, 201, { score });
      }
      if (requestUrl.pathname === "/api/leaderboard" && request.method === "GET") {
        const scores = await routes.leaderboard(requestUrl.searchParams);
        return writeJson(response, 200, { scores });
      }
      if (["/api/health", "/api/scores", "/api/leaderboard"].includes(requestUrl.pathname)) {
        response.setHeader("Allow", ALLOWED_METHODS);
        return writeJson(response, 405, { error: { code: "METHOD_NOT_ALLOWED", message: "Metode HTTP tidak diizinkan." } });
      }
      return writeJson(response, 404, { error: { code: "NOT_FOUND", message: "Endpoint tidak ditemukan." } });
    } catch (error) {
      if (error instanceof UTBKBaseError) {
        return writeJson(response, 400, { error: error.toJSON() });
      }
      console.error("API request failed:", error);
      return writeJson(response, 500, {
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "Terjadi kesalahan internal saat memproses permintaan."
        }
      });
    }
  };
}

function applyCorsHeaders(request, response, allowedOrigins) {
  const requestOrigin = request.headers.origin;
  if (allowedOrigins.includes("*")) {
    response.setHeader("Access-Control-Allow-Origin", "*");
  } else if (requestOrigin && allowedOrigins.includes(requestOrigin)) {
    response.setHeader("Access-Control-Allow-Origin", requestOrigin);
    response.setHeader("Vary", "Origin");
  }
  response.setHeader("Access-Control-Allow-Methods", ALLOWED_METHODS);
  response.setHeader("Access-Control-Allow-Headers", ALLOWED_HEADERS);
}

async function readJsonBody(request) {
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of request) {
    totalBytes += chunk.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new ScoringValidationError("Ukuran payload melebihi batas 64 KB.", {
        details: { maximumBytes: MAX_BODY_BYTES }
      });
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch (error) {
    throw new ScoringValidationError("Body permintaan harus berupa JSON yang valid.", {
      details: { cause: error.message }
    });
  }
}

function writeJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

async function startServer({ env = process.env, repository } = {}) {
  const scoreRepository = repository || createScoreRepositoryFromEnvironment(env);
  await scoreRepository.initialize();
  const app = createHttpApp({
    repository: scoreRepository,
    corsOrigin: env.CORS_ORIGIN || "*"
  });
  const server = http.createServer(app);
  const port = Number(env.PORT || 3000);
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "0.0.0.0", resolve);
  });
  return server;
}

if (require.main === module) {
  startServer().then((server) => {
    const address = server.address();
    console.info(`UTBK score API listening on port ${address.port}.`);
  }).catch((error) => {
    console.error("Could not start UTBK score API:", error);
    process.exitCode = 1;
  });
}

module.exports = { createHttpApp, readJsonBody, startServer };
