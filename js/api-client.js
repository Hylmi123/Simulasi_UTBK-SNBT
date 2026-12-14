/* exported UTBKApiClient */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const validator = target.UTBKSchemaValidator ||
    (typeof require === "function" ? require("./schema-validator.js") : null);

  function createApiClient({
    getBaseUrl = () => target.UTBK_API_BASE_URL || "",
    getQueue = () => [],
    saveQueue = () => {},
    fetchImpl = (...args) => target.fetch(...args),
    validate = (payload) => validator?.validateScoreSubmission(payload),
    createId = () => {
      if (target.crypto?.randomUUID) return target.crypto.randomUUID();
      return `score-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }
  } = {}) {
    const settings = { getBaseUrl, getQueue, saveQueue, fetchImpl, validate, createId };
    let activeSync = null;

    function normalizeBaseUrl(value) {
      if (!value) return "";
      const url = new URL(String(value));
      if (!["http:", "https:"].includes(url.protocol)) {
        throw new TypeError("API endpoint must use HTTP or HTTPS.");
      }
      if (url.username || url.password || url.search || url.hash) {
        throw new TypeError("API endpoint must not contain credentials, query parameters, or a fragment.");
      }
      return url.href.replace(/\/+$/, "");
    }

    async function submitScore(payload) {
      settings.validate(payload);
      const entry = { ...payload, id: payload.id || settings.createId() };
      const queue = settings.getQueue();
      if (!queue.some((queued) => queued.id === entry.id)) {
        settings.saveQueue([...queue, entry]);
      }
      return flushQueue();
    }

    function flushQueue() {
      if (activeSync) {
        return activeSync.then((result) => {
          if (result.status === "synced" && settings.getQueue().length > 0) return flushQueue();
          return result;
        });
      }
      activeSync = flushPendingScores().finally(() => {
        activeSync = null;
      });
      return activeSync;
    }

    async function flushPendingScores() {
      let baseUrl;
      try {
        baseUrl = normalizeBaseUrl(settings.getBaseUrl());
      } catch {
        return { status: "queued", pending: settings.getQueue().length, reason: "invalid-endpoint" };
      }
      if (!baseUrl || typeof settings.fetchImpl !== "function") {
        return { status: "queued", pending: settings.getQueue().length, reason: "offline-or-unconfigured" };
      }

      while (settings.getQueue().length) {
        const queue = settings.getQueue();
        const entry = queue[0];
        let response;
        try {
          response = await settings.fetchImpl(`${baseUrl}/api/scores`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(entry)
          });
        } catch {
          return { status: "queued", pending: settings.getQueue().length, reason: "network-unavailable" };
        }
        if (!response.ok) {
          return { status: "queued", pending: settings.getQueue().length, reason: "server-rejected" };
        }
        const remainingQueue = settings.getQueue().filter((queued) => queued.id !== entry.id);
        settings.saveQueue(remainingQueue);
      }
      return { status: "synced", pending: 0 };
    }

    function configure(options = {}) {
      Object.assign(settings, options);
    }

    return { configure, flushQueue, normalizeBaseUrl, submitScore };
  }

  const apiClient = createApiClient();
  apiClient.createApiClient = createApiClient;
  target.UTBKApiClient = apiClient;
  if (typeof module !== "undefined" && module.exports) module.exports = apiClient;
})();
