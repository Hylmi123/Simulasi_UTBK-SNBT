import js from "@eslint/js";
import globals from "globals";

const browserGlobals = {
  ...globals.browser,
  ...globals.serviceworker,
  module: "readonly",
  require: "readonly"
};

export default [
  {
    ignores: ["node_modules/**"]
  },
  js.configs.recommended,
  {
    files: ["js/**/*.js"],
    languageOptions: {
      sourceType: "script",
      globals: browserGlobals
    }
  },
  {
    files: ["js/app.js"],
    languageOptions: {
      globals: {
        getSessionQuestions: "readonly",
        readChallengeFromUrl: "readonly",
        renderHomeChallengeBanner: "readonly"
      }
    }
  },
  {
    files: ["js/ui-exam.js"],
    languageOptions: {
      globals: {
        MARATHON_CODES: "readonly",
        MARATHON_DURATIONS: "readonly",
        SUBTEST_META: "readonly",
        StorageEngine: "readonly",
        applyUIPreferences: "readonly",
        bankSoal: "readonly",
        closeAllModals: "readonly",
        currentResultFilter: "writable",
        currentSubtestCode: "writable",
        currentWeekKey: "writable",
        db: "writable",
        describeChallengeSubtest: "readonly",
        examInterval: "writable",
        formatWeekLabel: "readonly",
        isExamPaused: "writable",
        lastResultData: "writable",
        materiSubtes: "readonly",
        openComingSoonModal: "readonly",
        openMateriScreen: "readonly",
        renderDuelResultsCard: "readonly",
        selectedTimerMode: "writable",
        showScreen: "readonly",
        showToast: "readonly"
      }
    }
  },
  {
    files: ["js/ui-duel.js"],
    languageOptions: {
      globals: {
        SUBTEST_META: "readonly",
        StorageEngine: "readonly",
        bankSoal: "readonly",
        challengeContext: "writable",
        closeAllModals: "readonly",
        currentSubtestCode: "writable",
        currentWeekKey: "writable",
        db: "writable",
        escapeHTML: "readonly",
        lastResultData: "writable",
        launchExamWorkspace: "readonly",
        selectedTimerMode: "writable",
        showToast: "readonly",
        startExam: "readonly"
      }
    }
  },
  {
    files: ["tests/**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: globals.node
    }
  },
  {
    files: ["eslint.config.mjs"],
    languageOptions: {
      globals: globals.node
    }
  },
  {
    files: ["server/**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: globals.node
    }
  },
  {
    files: ["sw.js"],
    languageOptions: {
      sourceType: "script",
      globals: globals.serviceworker
    }
  }
];
