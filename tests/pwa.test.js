const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const origin = "https://utbk.example.test";
const serviceWorkerSource = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const appScript = fs.readFileSync(path.join(root, "js", "app.js"), "utf8");

function createServiceWorkerHarness() {
  const handlers = new Map();
  const entries = new Map();
  const cacheCalls = { addAll: [], deleted: [], fetch: 0, navigated: [], claimed: 0 };
  const cacheNames = [];
  const windowClients = [];

  function cacheKey(request) {
    const url = typeof request === "string" ? new URL(request, origin) : new URL(request.url);
    return url.href;
  }

  const cache = {
    async addAll(requests) {
      cacheCalls.addAll = requests;
      for (const request of requests) {
        entries.set(cacheKey(request), `cached:${request}`);
      }
    },
    async match(request) {
      const value = entries.get(cacheKey(request));
      return value === undefined ? undefined : { value };
    },
    async put(request, response) {
      entries.set(cacheKey(request), response);
    }
  };
  const sandbox = {
    AbortSignal,
    Request,
    URL,
    console,
    caches: {
      async open() {
        return cache;
      },
      async keys() {
        return cacheNames;
      },
      async delete(name) {
        cacheCalls.deleted.push(name);
        return true;
      }
    },
    async fetch() {
      cacheCalls.fetch += 1;
      return {
        ok: true,
        type: "opaque",
        clone() {
          return this;
        }
      };
    },
    self: {
      location: { origin },
      clients: {
        async claim() {
          cacheCalls.claimed += 1;
        },
        async matchAll() {
          return windowClients;
        }
      },
      addEventListener(type, handler) {
        handlers.set(type, handler);
      },
      async skipWaiting() {}
    }
  };

  vm.runInNewContext(serviceWorkerSource, sandbox, { filename: "sw.js" });
  return { cacheCalls, cacheNames, entries, handlers, windowClients };
}

async function installServiceWorker(harness) {
  let installPromise;
  harness.handlers.get("install")({
    waitUntil(promise) {
      installPromise = promise;
    }
  });
  await installPromise;
}

test("PWA manifest is installable and references existing local icons", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

  assert.match(html, /id="offline-status-badge" role="status" aria-live="polite"/);
  assert.match(appScript, /function updateOfflineStatus\(/);
  assert.match(appScript, /navigator\.serviceWorker\.register\("\.\/sw\.js"\)/);
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.lang, "id");
  assert.ok(html.includes('<link rel="manifest" href="./manifest.json" />'));
  assert.ok(manifest.icons.length >= 2);

  for (const icon of manifest.icons) {
    const iconPath = path.join(root, icon.src.replace(/^\.\//, ""));
    assert.ok(fs.existsSync(iconPath), `Missing PWA icon: ${icon.src}`);
    assert.equal(icon.type, "image/svg+xml");
    assert.match(icon.sizes, /^\d+x\d+$/);
  }
});

test("service worker precaches all app-shell assets and every browser JavaScript module", async () => {
  const harness = createServiceWorkerHarness();
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

  await installServiceWorker(harness);

  assert.ok(harness.cacheCalls.addAll.includes("./index.html"));
  assert.match(serviceWorkerSource, /const CACHE_NAME = `\$\{CACHE_PREFIX\}v1\.4\.0`;/);
  assert.ok(harness.cacheCalls.addAll.includes("./manifest.json"));
  assert.ok(harness.cacheCalls.addAll.includes("./js/scoring.js"));
  assert.ok(harness.cacheCalls.addAll.includes("./css/styles.css"));
  assert.ok(harness.cacheCalls.addAll.includes("./js/schema-validator.js"));
  assert.ok(harness.cacheCalls.addAll.includes("./js/api-client.js"));
  for (const asset of harness.cacheCalls.addAll) {
    if (!asset.startsWith("./")) continue;
    const localPath = path.join(root, asset === "./" ? "index.html" : asset.slice(2));
    assert.ok(fs.existsSync(localPath), `Missing precached app-shell asset: ${asset}`);
  }

  for (const match of html.matchAll(/<script\s+src="([^"]+)"/g)) {
    if (/^https?:\/\//.test(match[1])) continue;
    const asset = `./${match[1]}`;
    assert.ok(harness.cacheCalls.addAll.includes(asset), `Browser module is not precached: ${asset}`);
  }
});

test("service worker serves cached static assets and offline navigation cache-first", async () => {
  const harness = createServiceWorkerHarness();
  await installServiceWorker(harness);
  harness.cacheCalls.fetch = 0;

  let staticResponse;
  harness.handlers.get("fetch")({
    request: new Request(`${origin}/js/scoring.js`),
    respondWith(response) {
      staticResponse = response;
    }
  });
  assert.equal((await staticResponse).value, "cached:./js/scoring.js");
  assert.equal(harness.cacheCalls.fetch, 0);

  let navigationResponse;
  harness.handlers.get("fetch")({
    request: {
      method: "GET",
      mode: "navigate",
      url: `${origin}/?subtest=PU&week=minggu1`
    },
    respondWith(response) {
      navigationResponse = response;
    }
  });
  assert.equal((await navigationResponse).value, "cached:./index.html");
  assert.equal(harness.cacheCalls.fetch, 0);
});

test("service worker invalidates old caches and reloads open pages after an app update", async () => {
  const harness = createServiceWorkerHarness();
  harness.cacheNames.push("utbk-snbt-pwa-v3", "unrelated-cache");
  harness.windowClients.push({
    url: `${origin}/?challenge=1`,
    async navigate(url) {
      harness.cacheCalls.navigated.push(url);
    }
  });

  let activation;
  harness.handlers.get("activate")({
    waitUntil(promise) {
      activation = promise;
    }
  });
  await activation;

  assert.deepEqual(harness.cacheCalls.deleted, ["utbk-snbt-pwa-v3"]);
  assert.equal(harness.cacheCalls.claimed, 1);
  assert.deepEqual(harness.cacheCalls.navigated, [`${origin}/?challenge=1`]);
});
