(() => {
  const target = typeof window !== "undefined" ? window : globalThis;

  class UTBKBaseError extends Error {
    constructor(message, { code = "UTBK_ERROR", details = {}, timestamp = new Date().toISOString(), cause } = {}) {
      super(message, cause === undefined ? undefined : { cause });
      this.name = new.target.name;
      this.code = code;
      this.details = details;
      this.timestamp = timestamp;
    }

    toJSON() {
      return {
        name: this.name,
        message: this.message,
        code: this.code,
        details: this.details,
        timestamp: this.timestamp
      };
    }
  }

  class QuestionSchemaError extends UTBKBaseError {
    constructor(message, options = {}) {
      super(message, { code: "QUESTION_SCHEMA_INVALID", ...options });
    }
  }

  class ScoringValidationError extends UTBKBaseError {
    constructor(message, options = {}) {
      super(message, { code: "SCORING_VALIDATION_FAILED", ...options });
    }
  }

  class StorageQuotaError extends UTBKBaseError {
    constructor(message, options = {}) {
      super(message, { code: "STORAGE_QUOTA_EXCEEDED", ...options });
    }
  }

  class NetworkSyncError extends UTBKBaseError {
    constructor(message, options = {}) {
      super(message, { code: "NETWORK_SYNC_FAILED", ...options });
    }
  }

  const errors = {
    UTBKBaseError,
    QuestionSchemaError,
    ScoringValidationError,
    StorageQuotaError,
    NetworkSyncError
  };
  target.UTBKErrors = errors;
  if (typeof module !== "undefined" && module.exports) module.exports = errors;
})();
