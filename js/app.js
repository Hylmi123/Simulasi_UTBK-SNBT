/* exported MARATHON_CODES, MARATHON_DURATIONS, StorageEngine, confirmResetActiveSession, confirmResetAllHistory, currentResultFilter, currentWeekKey, handleApiEndpointChange, handleStudentNameChange, installPortalApp, isExamPaused, lastResultData, openComingSoonModal, openMateriScreen, openResetHistoryModal, openResetSessionModal, removeBookmarkFromModal, setReadingFontSize, toggleDarkMode */
/**
     * 1. METADATA 7 SUBTES RESMI SNPMB UTBK-SNBT
     */
    const SUBTEST_META = [
      {
        code: "PU",
        name: "Penalaran Umum",
        category: "Tes Potensi Skolastik (TPS)",
        questionCount: 35,
        durationMinutes: 30,
        color: "indigo",
        icon: "🧠",
        description: "Melatih pola, logika, dan penalaran kuantitatif berbasis data."
      },
      {
        code: "PPU",
        name: "Pengetahuan & Pemahaman Umum",
        category: "Tes Potensi Skolastik (TPS)",
        questionCount: 20,
        durationMinutes: 15,
        color: "blue",
        icon: "🌐",
        description: "Mengasah kosakata, makna kontekstual, dan wawasan kebahasaan."
      },
      {
        code: "PBM",
        name: "Pemahaman Bacaan & Menulis",
        category: "Tes Potensi Skolastik (TPS)",
        questionCount: 20,
        durationMinutes: 25,
        color: "cyan",
        icon: "✍️",
        description: "Menguatkan EYD V, kalimat efektif, dan kepaduan paragraf."
      },
      {
        code: "PK",
        name: "Pengetahuan Kuantitatif",
        category: "Tes Potensi Skolastik (TPS)",
        questionCount: 20,
        durationMinutes: 20,
        color: "emerald",
        icon: "📐",
        description: "Mengasah aljabar, geometri, statistika, fungsi, dan kecukupan data."
      },
      {
        code: "LBI",
        name: "Literasi dalam Bahasa Indonesia",
        category: "Tes Literasi",
        questionCount: 30,
        durationMinutes: 42,
        color: "amber",
        icon: "📚",
        description: "Melatih analisis bacaan saintek, soshum, sastra, dan inferensi kritis."
      },
      {
        code: "LBE",
        name: "Literasi dalam Bahasa Inggris",
        category: "Tes Literasi",
        questionCount: 20,
        durationMinutes: 20,
        color: "purple",
        icon: "🌍",
        description: "Melatih gagasan utama, inferensi, dan pemahaman teks akademik Inggris."
      },
      {
        code: "PM",
        name: "Penalaran Matematika",
        category: "Tes Literasi",
        questionCount: 20,
        durationMinutes: 43,
        color: "rose",
        icon: "📊",
        description: "Menerapkan matematika untuk memecahkan masalah kontekstual secara sistematis."
      }
    ];


    const materiSubtes = window.materiSubtes;

    const bankSoal = window.bankSoal;


    /**
     * =========================================================================
     * 2. STORAGE ENGINE 3 LAPIS SIAP GITHUB PAGES (Cookie 1 Tahun + localStorage + window.name)
     * =========================================================================
     */
    const StorageEngine = {
      LS_KEY: "UTBK_SNBT_GITHUB_DB_V4",
      COOKIE_NAME: "utbk_snbt_gh_cookie_v4",
      WIN_PREFIX: "UTBK_GH_DB::",
      saveTimer: null,

      defaultData() {
        return {
          studentName: "",
          weeklyScores: {
            PU: {},
            PPU: {},
            PBM: {},
            PK: {},
            LBI: {},
            LBE: {},
            PM: {}
          },
          bookmarks: [], // Format elemen: "${subtestCode}::${weekKey}::${questionNumber}"
          activeSession: null,
          apiBaseUrl: "",
          pendingScores: [],
          updatedAt: Date.now()
        };
      },

      setCookie(name, value, maxAgeSeconds = 31536000) {
        try {
          const encoded = encodeURIComponent(value);
          document.cookie = `${name}=${encoded}; max-age=${maxAgeSeconds}; path=/; SameSite=Lax`;
        } catch (err) {
          console.warn("Cookie storage fallback skipped:", err);
        }
      },

      getCookie(name) {
        try {
          const cookies = document.cookie ? document.cookie.split("; ") : [];
          for (let i = 0; i < cookies.length; i++) {
            const parts = cookies[i].split("=");
            const key = parts[0];
            if (key === name) {
              return decodeURIComponent(parts.slice(1).join("="));
            }
          }
        } catch (err) {
          console.warn("Cookie read failed:", err);
        }
        return null;
      },

      pulseStatusBadge() {
        const badge = document.getElementById("save-status-badge");
        if (!badge) return;
        badge.textContent = "💾 Menyimpan...";
        badge.classList.remove("bg-emerald-50", "text-emerald-700", "border-emerald-200");
        badge.classList.add("bg-amber-50", "text-amber-700", "border-amber-200", "saving-pulse");

        clearTimeout(this.saveTimer);
        this.saveTimer = setTimeout(() => {
          badge.textContent = "✔ Tersimpan Otomatis";
          badge.classList.remove("bg-amber-50", "text-amber-700", "border-amber-200", "saving-pulse");
          badge.classList.add("bg-emerald-50", "text-emerald-700", "border-emerald-200");
        }, 550);
      },

      load() {
        const base = this.defaultData();
        let loaded = null;

        // Lapis 1: localStorage
        try {
          const rawLS = localStorage.getItem(this.LS_KEY);
          if (rawLS) {
            loaded = JSON.parse(rawLS);
          }
        } catch (err) {
          console.warn("localStorage read failed:", err);
        }

        // Lapis 2: window.name fallback jika localStorage kosong/diblokir
        if (!loaded) {
          try {
            if (typeof window.name === "string" && window.name.startsWith(this.WIN_PREFIX)) {
              const rawWin = window.name.slice(this.WIN_PREFIX.length);
              loaded = JSON.parse(rawWin);
            }
          } catch (err) {
            console.warn("window.name read failed:", err);
          }
        }

        // Lapis 3: HTTP Cookie 1 Tahun untuk pemulihan profil nama & skor tertinggi mingguan
        try {
          const rawCookie = this.getCookie(this.COOKIE_NAME);
          if (rawCookie) {
            const cookiePayload = JSON.parse(rawCookie);
            if (!loaded) {
              loaded = this.defaultData();
            }
            if (!loaded.studentName && cookiePayload.studentName) {
              loaded.studentName = cookiePayload.studentName;
            }
            if (cookiePayload.weeklyScores) {
              Object.keys(base.weeklyScores).forEach((code) => {
                if (!loaded.weeklyScores) loaded.weeklyScores = {};
                if (!loaded.weeklyScores[code]) loaded.weeklyScores[code] = {};
                const cWeeks = cookiePayload.weeklyScores[code] || {};
                Object.keys(cWeeks).forEach((wk) => {
                  const existing = loaded.weeklyScores[code][wk];
                  if (!existing || (cWeeks[wk] && cWeeks[wk].score > existing.score)) {
                    loaded.weeklyScores[code][wk] = cWeeks[wk];
                  }
                });
              });
            }
          }
        } catch (err) {
          console.warn("Cookie merge failed:", err);
        }

        if (!loaded) return base;

        // Normalisasi struktur agar selalu valid
        return {
          studentName: typeof loaded.studentName === "string" ? loaded.studentName : "",
          weeklyScores: Object.assign({}, base.weeklyScores, loaded.weeklyScores || {}),
          bookmarks: Array.isArray(loaded.bookmarks) ? loaded.bookmarks : [],
          activeSession: loaded.activeSession || null,
          apiBaseUrl: typeof loaded.apiBaseUrl === "string" ? loaded.apiBaseUrl : "",
          pendingScores: Array.isArray(loaded.pendingScores) ? loaded.pendingScores : [],
          updatedAt: loaded.updatedAt || Date.now()
        };
      },

      save(dbObj) {
        dbObj.updatedAt = Date.now();
        const serialized = JSON.stringify(dbObj);

        // 1. Simpan ke localStorage
        try {
          localStorage.setItem(this.LS_KEY, serialized);
        } catch (err) {
          console.warn("localStorage write failed:", err);
        }

        // 2. Simpan cadangan instan ke window.name
        try {
          window.name = this.WIN_PREFIX + serialized;
        } catch (err) {
          console.warn("window.name write failed:", err);
        }

        // 3. Simpan payload ringkas (Nama + Skor Tertinggi Mingguan) ke Cookie 365 hari
        try {
          const compactScores = {};
          Object.keys(dbObj.weeklyScores || {}).forEach((code) => {
            compactScores[code] = {};
            const weeks = dbObj.weeklyScores[code] || {};
            Object.keys(weeks).forEach((wk) => {
              if (weeks[wk] && typeof weeks[wk].score === "number") {
                compactScores[code][wk] = {
                  score: weeks[wk].score,
                  correct: weeks[wk].correct,
                  total: weeks[wk].total
                };
              }
            });
          });
          const cookiePayload = JSON.stringify({
            studentName: (dbObj.studentName || "").slice(0, 60),
            weeklyScores: compactScores
          });
          this.setCookie(this.COOKIE_NAME, cookiePayload, 31536000);
        } catch (err) {
          console.warn("Cookie write failed:", err);
        }

        this.pulseStatusBadge();
      }
    };


    /**
     * =========================================================================
     * 3. STATE GLOBAL APLIKASI
     * =========================================================================
     */
    let db = StorageEngine.load();

    let currentSubtestCode = "PU";

    let currentWeekKey = "minggu1";

    let selectedTimerMode = "timed";
 // 'timed' | 'relaxed'
    let examInterval = null;

    let isExamPaused = false;

    let lastResultData = null;

    let currentResultFilter = "all";

    let uiPreferences = loadUIPreferences();

    let challengeContext = null;

    let deferredInstallPrompt = null;

    const MARATHON_CODES = ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"];

    const MARATHON_DURATIONS = [1800, 900, 1500, 1200, 2550, 1200, 2550];


    function installPortalServiceWorker() {
      if (!("serviceWorker" in navigator) || !window.isSecureContext) {
        updateOfflineStatus("unavailable");
        return;
      }

      navigator.serviceWorker.addEventListener("controllerchange", () => updateOfflineStatus());
      window.addEventListener("online", () => updateOfflineStatus());
      window.addEventListener("offline", () => updateOfflineStatus());
      navigator.serviceWorker.register("./sw.js")
        .then(() => {
          console.info("Offline application worker registered.");
          updateOfflineStatus();
          return navigator.serviceWorker.ready;
        })
        .then(() => updateOfflineStatus())
        .catch((error) => {
          console.error("Service worker registration failed:", error);
          updateOfflineStatus("error");
          showToast("Pendaftaran mode offline gagal. Muat ulang halaman saat koneksi tersedia.", "warning");
        });
    }


    function updateOfflineStatus(forcedState = null) {
      const badge = document.getElementById("offline-status-badge");
      if (!badge) return;

      const state = forcedState || (
        navigator.serviceWorker?.controller
          ? navigator.onLine ? "ready" : "offline"
          : "loading"
      );
      const status = {
        ready: ["✔ Offline Ready", "bg-emerald-50 text-emerald-700 border-emerald-200"],
        offline: ["📴 Mode Offline", "bg-amber-50 text-amber-800 border-amber-200"],
        loading: ["⏳ Menyiapkan offline", "bg-slate-100 text-slate-600 border-slate-200"],
        unavailable: ["⚠ Offline tidak tersedia", "bg-rose-50 text-rose-700 border-rose-200"],
        error: ["⚠ Offline gagal", "bg-rose-50 text-rose-700 border-rose-200"]
      }[state];

      badge.textContent = status[0];
      badge.className = `inline-flex items-center gap-1 px-2 py-1.5 rounded-xl text-[10px] sm:text-xs font-semibold border ${status[1]}`;
    }


    async function installPortalApp() {
      if (!deferredInstallPrompt) {
        showToast("Gunakan menu peramban “Tambahkan ke layar utama” untuk memasang aplikasi.", "info");
        return;
      }

      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById("install-app-button").classList.add("hidden");
      if (outcome === "accepted") showToast("Portal UTBK berhasil dipasang.", "success");
    }


    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      document.getElementById("install-app-button")?.classList.remove("hidden");
    });


    function loadUIPreferences() {
      const defaults = { darkMode: false, readingFontSize: "normal" };
      try {
        const saved = localStorage.getItem("UTBK_SNBT_UI_PREFERENCES_V1");
        if (!saved) return defaults;
        const parsed = JSON.parse(saved);
        return {
          darkMode: parsed.darkMode === true,
          readingFontSize: ["normal", "large", "xlarge"].includes(parsed.readingFontSize)
            ? parsed.readingFontSize
            : defaults.readingFontSize
        };
      } catch (err) {
        console.warn("UI preference read failed:", err);
        return defaults;
      }
    }


    function saveUIPreferences() {
      try {
        localStorage.setItem("UTBK_SNBT_UI_PREFERENCES_V1", JSON.stringify(uiPreferences));
      } catch (err) {
        console.warn("UI preference write failed:", err);
      }
    }


    function applyUIPreferences() {
      document.body.classList.toggle("dark-mode", uiPreferences.darkMode);
      document.body.style.setProperty(
        "--reading-font-size",
        { normal: "1rem", large: "1.25rem", xlarge: "1.5rem" }[uiPreferences.readingFontSize]
      );
      const readingSelect = document.getElementById("reading-font-exam");
      if (readingSelect) readingSelect.value = uiPreferences.readingFontSize;
      const homeToggle = document.getElementById("theme-toggle-home");
      if (homeToggle) {
        homeToggle.textContent = uiPreferences.darkMode ? "☀️ Mode Terang" : "🌙 Mode Gelap";
        homeToggle.setAttribute("aria-pressed", String(uiPreferences.darkMode));
      }
      const examToggle = document.getElementById("theme-toggle-exam");
      if (examToggle) {
        examToggle.textContent = uiPreferences.darkMode ? "☀️" : "🌙";
        examToggle.setAttribute("aria-pressed", String(uiPreferences.darkMode));
      }
    }


    function toggleDarkMode() {
      uiPreferences.darkMode = !uiPreferences.darkMode;
      saveUIPreferences();
      applyUIPreferences();
    }


    function setReadingFontSize(size) {
      if (!["normal", "large", "xlarge"].includes(size)) return;
      uiPreferences.readingFontSize = size;
      saveUIPreferences();
      applyUIPreferences();
    }


    function toggleHomeMenu(forceOpen = null) {
      const panel = document.getElementById("home-menu-panel");
      const button = document.getElementById("home-menu-toggle");
      if (!panel || !button) return;
      const shouldOpen = forceOpen === null ? panel.classList.contains("hidden") : forceOpen;
      panel.classList.toggle("hidden", !shouldOpen);
      button.setAttribute("aria-expanded", String(shouldOpen));
      button.setAttribute("aria-label", shouldOpen ? "Tutup menu pengaturan" : "Buka menu pengaturan");
    }


    function closeHomeMenu() {
      toggleHomeMenu(false);
    }


    /**
     * =========================================================================
     * 4. SINGLE-SCREEN VISIBILITY & MODAL CONTROLLER
     * =========================================================================
     */
    function showScreen(screenId) {
      // Hentikan interval timer jika meninggalkan layar ujian
      if (screenId !== "screen-exam" && examInterval) {
        clearInterval(examInterval);
        examInterval = null;
      }

      // Sembunyikan semua layar dengan prioritas tertinggi (.hidden)
      const allScreens = document.querySelectorAll(".screen-view");
      allScreens.forEach((el) => {
        el.classList.add("hidden");
      });

      // Tutup seluruh modal agar tidak ada sisa overlay
      closeAllModals();

      // Tampilkan layar yang dituju
      const target = document.getElementById(screenId);
      if (target) {
        target.classList.remove("hidden");
      }

      if (screenId === "screen-home") {
        renderHomeScreen();
      }

      window.scrollTo(0, 0);
    }


    function closeAllModals() {
      const modalIds = [
        "modal-submit",
        "modal-reset-session",
        "modal-reset-history",
        "modal-bookmark",
        "modal-coming-soon",
        "modal-pause",
        "modal-challenge-builder"
      ];
      modalIds.forEach((id) => {
        const modal = document.getElementById(id);
        if (modal) modal.classList.add("hidden");
      });
      closeHomeMenu();
    }


    function showToast(message, type = "info") {
      const container = document.getElementById("toast-container");
      if (!container) return;

      const colorMap = {
        success: "bg-emerald-800 text-white border-emerald-700",
        warning: "bg-amber-800 text-white border-amber-700",
        error: "bg-rose-800 text-white border-rose-700",
        info: "bg-slate-900 text-white border-slate-700"
      };

      const toast = document.createElement("div");
      toast.className = `pointer-events-auto px-4 py-3 rounded-xl border shadow-lg text-xs sm:text-sm font-medium transition-all duration-300 ${colorMap[type] || colorMap.info}`;
      toast.textContent = message;

      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(8px)";
        setTimeout(() => toast.remove(), 300);
      }, 2800);
    }


    /**
     * =========================================================================
     * 5. RENDER LAYAR BERANDA, BANNER SESI & GRAFIK SKOR
     * =========================================================================
     */
    function hasMeaningfulSessionProgress(session) {
      if (!session || typeof session !== "object") return false;
      const answeredCount = session.answers ? Object.keys(session.answers).length : 0;
      const flaggedCount = session.flagged ? Object.keys(session.flagged).length : 0;
      const currentIdx = typeof session.currentIndex === "number" ? session.currentIndex : 0;
      return answeredCount > 0 || currentIdx > 0 || flaggedCount > 0;
    }


    function renderHomeScreen() {
      renderHomeChallengeBanner();

      // Sinkronkan input nama
      const nameInput = document.getElementById("student-name-input");
      if (nameInput && nameInput.value !== db.studentName) {
        nameInput.value = db.studentName || "";
      }

      // Update penghitung bookmark tanpa spasi berlebih: (0)
      const bookmarkCountEl = document.getElementById("home-bookmark-count");
      if (bookmarkCountEl) {
        bookmarkCountEl.textContent = String(db.bookmarks.length);
      }

      // Cek logika akurat Banner "Lanjutkan Sesi"
      const banner = document.getElementById("active-session-banner");
      if (banner) {
        if (hasMeaningfulSessionProgress(db.activeSession)) {
          const s = db.activeSession;
          const meta = SUBTEST_META.find((m) => m.code === s.subtestCode);
          const answeredCount = Object.keys(s.answers || {}).length;
          const totalQ = getSessionQuestions(s).length;

          document.getElementById("resume-session-badge").textContent =
            `${meta ? meta.name : s.subtestCode} • ${formatWeekLabel(s.weekKey)}`;
          document.getElementById("resume-session-detail").textContent =
            `Terjawab ${answeredCount} dari ${totalQ} soal (Terakhir di Soal No. ${(s.currentIndex || 0) + 1}). Klik Lanjutkan untuk meneruskan.`;

          banner.classList.remove("hidden");
        } else {
          banner.classList.add("hidden");
        }
      }

      // Hitung statistik ringkas
      let completedSubtests = 0;
      let totalBestScoreSum = 0;
      let totalAnsweredQuestions = 0;

      SUBTEST_META.forEach((sub) => {
        const weeksObj = db.weeklyScores[sub.code] || {};
        const scoresList = Object.values(weeksObj).filter((w) => w && typeof w.score === "number");
        if (scoresList.length > 0) {
          completedSubtests++;
          const maxScore = Math.max(...scoresList.map((w) => w.score));
          totalBestScoreSum += maxScore;
          scoresList.forEach((w) => {
            totalAnsweredQuestions += (w.correct || 0) + (w.wrong || 0);
          });
        }
      });

      const avgScore = completedSubtests > 0 ? Math.round(totalBestScoreSum / completedSubtests) : 0;
      document.getElementById("stat-completed-subtests").textContent = `${completedSubtests}/7`;
      document.getElementById("stat-average-score").textContent = String(avgScore);
      document.getElementById("stat-total-answered").textContent = String(totalAnsweredQuestions);

      renderScoreChart();
      renderSubtestCards();
    }


    function handleStudentNameChange(val) {
      db.studentName = val;
      StorageEngine.save(db);
    }


    function configureApiClient() {
      const apiClient = window.UTBKApiClient;
      if (!apiClient) return;
      apiClient.configure({
        getBaseUrl: () => window.UTBK_API_BASE_URL || db.apiBaseUrl,
        getQueue: () => db.pendingScores,
        saveQueue: (pendingScores) => {
          db.pendingScores = pendingScores;
          StorageEngine.save(db);
        },
        validate: (payload) => window.UTBKSchemaValidator.validateScoreSubmission(payload)
      });
    }


    function handleApiEndpointChange(value) {
      const status = document.getElementById("api-endpoint-status");
      const field = document.getElementById("api-endpoint-input");
      const endpoint = String(value || "").trim();
      if (endpoint) {
        try {
          window.UTBKApiClient.normalizeBaseUrl(endpoint);
        } catch (error) {
          if (status) status.textContent = error.message;
          if (field) field.setAttribute("aria-invalid", "true");
          return;
        }
      }

      db.apiBaseUrl = endpoint ? window.UTBKApiClient.normalizeBaseUrl(endpoint) : "";
      StorageEngine.save(db);
      configureApiClient();
      if (status) {
        status.textContent = window.UTBK_API_BASE_URL
          ? "Memakai endpoint yang dikonfigurasi untuk aplikasi."
          : endpoint
            ? "Skor tersimpan lokal dan akan disinkronkan saat server tersedia."
            : "Sinkronisasi API nonaktif; skor tetap tersimpan di perangkat.";
      }
      if (field) field.removeAttribute("aria-invalid");
      window.UTBKApiClient.flushQueue();
    }


    function renderScoreChart() {
      const container = document.getElementById("score-chart-container");
      if (!container) return;

      const dataPoints = SUBTEST_META.map((sub) => {
        const weeksObj = db.weeklyScores[sub.code] || {};
        const scoresList = Object.values(weeksObj).filter((w) => w && typeof w.score === "number");
        const bestScore = scoresList.length > 0 ? Math.max(...scoresList.map((w) => w.score)) : 0;
        return { code: sub.code, name: sub.name, score: bestScore };
      });

      const hasAnyScore = dataPoints.some((d) => d.score > 0);
      if (!hasAnyScore) {
        container.innerHTML = `
          <div class="text-center py-6 px-4">
            <div class="text-2xl mb-1.5">📊</div>
            <p class="text-xs sm:text-sm font-semibold text-slate-700">Belum Ada Rekaman Skor Simulasi</p>
            <p class="text-xs text-slate-500 mt-1">Selesaikan salah satu paket subtes di bawah untuk melihat grafik perbandingan skor UTBK (skala 1000).</p>
          </div>
        `;
        return;
      }

      // Render SVG Bar Chart Responsif
      const width = 620;
      const height = 180;
      const padLeft = 36;
      const padBottom = 28;
      const padTop = 18;
      const chartH = height - padTop - padBottom;
      const barSlot = (width - padLeft - 16) / dataPoints.length;
      const isDarkMode = document.body.classList.contains("dark-mode");
      const axisColor = isDarkMode ? "#cbd5e1" : "#1e3a8a";
      const gridColor = isDarkMode ? "#1e3a8a" : "#bfdbfe";

      let gridLines = "";
      [0, 250, 500, 750, 1000].forEach((tick) => {
        const y = padTop + chartH - (tick / 1000) * chartH;
        gridLines += `
          <line x1="${padLeft}" y1="${y}" x2="${width - 10}" y2="${y}" stroke="${gridColor}" stroke-dasharray="3,3" stroke-width="1" />
          <text x="${padLeft - 6}" y="${y + 3}" text-anchor="end" font-size="9" fill="${axisColor}" font-family="Inter, sans-serif">${tick}</text>
        `;
      });

      let bars = "";
      dataPoints.forEach((pt, idx) => {
        const barW = Math.min(38, barSlot * 0.56);
        const x = padLeft + idx * barSlot + (barSlot - barW) / 2;
        const barH = Math.max(4, (pt.score / 1000) * chartH);
        const y = padTop + chartH - barH;
        const fill = pt.score >= 700 ? "#10b981" : pt.score >= 500 ? "#2563eb" : pt.score > 0 ? "#f59e0b" : "#cbd5e1";

        bars += `
          <g>
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="${fill}" />
            <text x="${x + barW / 2}" y="${y - 5}" text-anchor="middle" font-size="10" font-weight="700" fill="${axisColor}" font-family="JetBrains Mono, monospace">
              ${pt.score > 0 ? pt.score : "-"}
            </text>
            <text x="${x + barW / 2}" y="${height - 8}" text-anchor="middle" font-size="10" font-weight="700" fill="${axisColor}" font-family="Inter, sans-serif">
              ${pt.code}
            </text>
          </g>
        `;
      });

      container.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" class="w-full h-auto max-h-[195px]" role="img" aria-label="Grafik Skor Tertinggi 7 Subtes UTBK">
          ${gridLines}
          ${bars}
        </svg>
      `;
    }


    function renderSubtestCards() {
      const grid = document.getElementById("subtest-cards-grid");
      if (!grid) return;

      grid.innerHTML = SUBTEST_META.map((sub) => {
        const w1Result = db.weeklyScores[sub.code]?.minggu1;
        const hasScore = w1Result && typeof w1Result.score === "number";

        return `
          <div class="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div class="flex items-start justify-between gap-2 mb-3">
                <div class="flex items-center gap-2.5">
                  <div class="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-indigo-50 flex items-center justify-center text-xl transition-colors">
                    ${sub.icon}
                  </div>
                  <div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">${sub.code}</span>
                    <h3 class="text-base font-extrabold text-slate-900 leading-snug">${sub.name}</h3>
                  </div>
                </div>
                ${
                  hasScore
                    ? `<span class="px-2.5 py-1 rounded-xl text-xs font-extrabold font-mono-code bg-emerald-50 text-emerald-700 border border-emerald-200">Skor: ${w1Result.score}</span>`
                    : `<span class="px-2.5 py-1 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600">Belum Tes</span>`
                }
              </div>

              <p class="text-xs text-slate-600 leading-relaxed mb-4">
                ${sub.description}
              </p>
            </div>

            <div class="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="text-xs font-semibold text-slate-500">
                📝 ${sub.questionCount} Soal &bull; ⏱ ${sub.durationMinutes} Menit
              </div>
              <button
                type="button"
                onclick="selectSubtest('${sub.code}')"
                class="px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors cursor-pointer"
              >
                Pilih Paket →
              </button>
            </div>
          </div>
        `;
      }).join("");
    }


    /**
     * =========================================================================
     * 6. LAYAR PEMILIHAN MINGGU & MATERI SUBTES
     * =========================================================================
     */
    function formatWeekLabel(weekKey) {
      const map = {
        minggu1: "Minggu 1",
        minggu2: "Minggu 2",
        minggu3: "Minggu 3",
        minggu4: "Minggu 4"
      };
      return map[weekKey] || weekKey;
    }


    function selectSubtest(code) {
      currentSubtestCode = code;
      const meta = SUBTEST_META.find((m) => m.code === code);
      if (!meta) return;

      document.getElementById("week-select-subtest-code").textContent = `${meta.code} • ${meta.category}`;
      document.getElementById("week-select-badge").textContent = meta.category;
      document.getElementById("week-select-meta").textContent = `${meta.questionCount} Soal HOTS • ${meta.durationMinutes} Menit`;
      document.getElementById("week-select-title").textContent = `${meta.icon} ${meta.name}`;
      document.getElementById("week-select-desc").textContent = meta.description;

      const challengeBanner = document.getElementById("challenge-banner");
      if (challengeBanner) {
        const isChallengeTarget = !challengeContext?.challenge && challengeContext?.subtestCode === code;
        challengeBanner.classList.toggle("hidden", !isChallengeTarget);
        if (isChallengeTarget) {
          const targetDescription = challengeContext.targetScore === null
            ? "Tidak ada target skor khusus."
            : `Target skor latihan: ${challengeContext.targetScore}.`;
          document.getElementById("challenge-description").textContent =
            `Teman mengajak Anda mengerjakan ${meta.name}, ${formatWeekLabel(challengeContext.weekKey)} bersama. ${targetDescription} Mulai paket yang sama saat siap.`;
        }
      }

      setExamTimerMode(selectedTimerMode);
      renderWeeksGrid();
      showScreen("screen-week-select");
    }


    function setExamTimerMode(mode) {
      selectedTimerMode = mode;
      const modes = {
        timed: "mode-btn-timed",
        relaxed: "mode-btn-relaxed",
        practice: "mode-btn-practice"
      };
      Object.entries(modes).forEach(([key, id]) => {
        const button = document.getElementById(id);
        if (!button) return;
        const isActive = key === mode;
        button.className = `mode-option rounded-xl px-3 py-2.5 text-xs ${isActive ? "font-bold is-active" : "font-semibold"} transition-all cursor-pointer`;
        button.setAttribute("aria-pressed", String(isActive));
      });
    }


    function renderWeeksGrid() {
      const grid = document.getElementById("weeks-grid");
      const meta = SUBTEST_META.find((m) => m.code === currentSubtestCode);
      if (!grid || !meta) return;

      const weeks = [
        { key: "minggu1", label: "Paket Minggu 1 (Tryout Utama)", subtitle: "Paket lengkap dengan soal HOTS standar SNPMB." },
        { key: "minggu2", label: "Paket Minggu 2 (Pendalaman Konsep)", subtitle: "Pendalaman penalaran, kuantitatif, dan literasi." },
        { key: "minggu3", label: "Paket Minggu 3 (Pemantapan Strategi)", subtitle: "Latihan strategi analisis data dan bahasa." },
        { key: "minggu4", label: "Paket Minggu 4 (Simulasi Akbar)", subtitle: "Simulasi terpadu dengan soal kontekstual." }
      ];

      grid.innerHTML = weeks.map((w) => {
        const questions = bankSoal[currentSubtestCode]?.[w.key] || [];
        const isAvailable = questions.length > 0;
        const scoreRecord = db.weeklyScores[currentSubtestCode]?.[w.key];

        if (isAvailable) {
          return `
            <div class="bg-white rounded-2xl border-2 border-indigo-200 p-5 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    ✔ Tersedia (${questions.length} Soal)
                  </span>
                  ${
                    scoreRecord
                      ? `<span class="text-xs font-extrabold font-mono-code text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">Skor Terbaik: ${scoreRecord.score}</span>`
                      : `<span class="text-xs text-slate-400">Belum dikerjakan</span>`
                  }
                </div>
                <h4 class="text-base font-extrabold text-slate-900">${w.label}</h4>
                <p class="truncate text-xs text-slate-600 mt-1">${w.subtitle}</p>
              </div>
              <button
                type="button"
                onclick="startExam('${currentSubtestCode}', '${w.key}')"
                class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors cursor-pointer"
              >
                🚀 Mulai Simulasi ${formatWeekLabel(w.key)}
              </button>
              <button
                type="button"
                onclick="copyChallengeLink('${currentSubtestCode}', '${w.key}')"
                class="w-full py-2 px-4 rounded-xl text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 cursor-pointer"
              >
                🔗 Bagikan Paket Ini
              </button>
            </div>
          `;
        } else {
          return `
            <div class="bg-slate-50 rounded-2xl border border-slate-200 p-5 flex flex-col justify-between space-y-4 opacity-85">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-200 text-slate-600">
                    🔒 Slot Terjadwal
                  </span>
                  <span class="text-xs text-slate-400">${meta.questionCount} Soal</span>
                </div>
                <h4 class="text-base font-bold text-slate-700">${w.label}</h4>
                <p class="truncate text-xs text-slate-500 mt-1">${w.subtitle}</p>
              </div>
              <button
                type="button"
                onclick="openComingSoonModal('${w.label}')"
                class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 bg-white hover:bg-slate-100 border border-slate-300 transition-colors cursor-pointer"
              >
                Lihat Jadwal Paket
              </button>
            </div>
          `;
        }
      }).join("");
    }


    function openMateriScreen() {
      const materi = materiSubtes[currentSubtestCode];
      const container = document.getElementById("materi-content-container");
      if (!materi || !container) return;

      container.innerHTML = `
        <div class="border-b border-slate-200 pb-5">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-2">
            📖 Ringkasan Materi &amp; Strategi SNPMB
          </span>
          <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">${materi.title}</h2>
          <p class="text-xs sm:text-sm text-slate-500 mt-1">${materi.subtitle}</p>
        </div>

        <div class="space-y-6">
          ${materi.sections
            .map(
              (sec) => `
              <div class="bg-slate-50 rounded-2xl border border-slate-200/80 p-5 space-y-3">
                <h3 class="text-base font-bold text-indigo-900">${sec.heading}</h3>
                <ul class="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                  ${sec.points.map((pt) => `<li>${pt}</li>`).join("")}
                </ul>
              </div>
            `
            )
            .join("")}
        </div>

        ${
          materi.examples && materi.examples.length
            ? `
              <section class="space-y-3">
                <h3 class="text-base font-extrabold text-slate-900">Contoh Soal Terapan &amp; Pembahasan</h3>
                ${materi.examples
                  .map(
                    (example, index) => `
                      <article class="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 space-y-2">
                        <h4 class="text-sm font-bold text-indigo-900">Contoh ${index + 1}</h4>
                        <p class="text-sm text-slate-800 leading-relaxed">${example.question}</p>
                        <p class="text-sm font-semibold text-slate-900">Jawaban: ${example.answer}</p>
                        <p class="text-sm text-slate-700 leading-relaxed">${example.explanation}</p>
                      </article>
                    `
                  )
                  .join("")}
              </section>
            `
            : ""
        }
      `;

      showScreen("screen-materi");
    }


    function openComingSoonModal(weekLabel) {
      document.getElementById("coming-soon-title").textContent = `${weekLabel} — Belum Tersedia`;
      document.getElementById("coming-soon-desc").textContent =
        `${weekLabel} belum memiliki paket soal aktif. Pilih paket lain yang sudah tersedia untuk melanjutkan latihan.`;
      document.getElementById("modal-coming-soon").classList.remove("hidden");
    }


    /**
     * =========================================================================
     * 10. MANAJEMEN MODAL BOOKMARK & RESET DATA
     * =========================================================================
     */
    function openBookmarkModal() {
      const listContainer = document.getElementById("bookmark-modal-list");
      if (!listContainer) return;

      if (db.bookmarks.length === 0) {
        listContainer.innerHTML = `
          <div class="text-center py-8 px-4">
            <div class="text-3xl mb-2">🔖</div>
            <p class="text-sm font-bold text-slate-800">Belum Ada Soal yang Ditandai</p>
            <p class="text-xs text-slate-500 mt-1">Klik tombol "Tandai Soal" saat mengerjakan simulasi untuk menyimpan soal HOTS penting ke daftar ini.</p>
          </div>
        `;
      } else {
        listContainer.innerHTML = db.bookmarks
          .map((bmKey) => {
            const [code, weekKey, numStr] = bmKey.split("::");
            const qNum = parseInt(numStr, 10);
            const qObj = bankSoal[code]?.[weekKey]?.[qNum - 1];
            const meta = SUBTEST_META.find((m) => m.code === code);

            if (!qObj) return "";

            return `
              <div class="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-indigo-100 text-indigo-800">
                    ${meta ? meta.name : code} • ${formatWeekLabel(weekKey)} • Soal No. ${qNum}
                  </span>
                  <button
                    type="button"
                    onclick="removeBookmarkFromModal('${bmKey}')"
                    class="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
                <p class="text-xs sm:text-sm font-medium text-slate-800 line-clamp-2">${qObj.question}</p>
                <div class="pt-1 flex justify-end">
                  <button
                    type="button"
                    onclick="openBookmarkedQuestion('${code}', '${weekKey}', ${qNum - 1})"
                    class="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
                  >
                    Buka Soal di Simulasi →
                  </button>
                </div>
              </div>
            `;
          })
          .join("");
      }

      document.getElementById("modal-bookmark").classList.remove("hidden");
    }


    function removeBookmarkFromModal(bmKey) {
      db.bookmarks = db.bookmarks.filter((item) => item !== bmKey);
      StorageEngine.save(db);
      renderHomeScreen();
      openBookmarkModal();
    }


    function openResetSessionModal() {
      document.getElementById("modal-reset-session").classList.remove("hidden");
    }


    function confirmResetActiveSession() {
      db.activeSession = null;
      StorageEngine.save(db);
      closeAllModals();
      renderHomeScreen();
      showToast("Sesi latihan aktif telah dibatalkan.", "info");
    }


    function openResetHistoryModal() {
      document.getElementById("modal-reset-history").classList.remove("hidden");
    }


    function confirmResetAllHistory() {
      const preservedName = db.studentName;
      db = StorageEngine.defaultData();
      db.studentName = preservedName;
      StorageEngine.save(db);
      closeAllModals();
      renderHomeScreen();
      showToast("Seluruh riwayat skor dan bookmark berhasil direset.", "info");
    }


    /**
     * =========================================================================
     * 11. INISIALISASI HALAMAN SAAT DOMContentLoaded
     * =========================================================================
     */
    document.addEventListener("DOMContentLoaded", () => {
      db = StorageEngine.load();
      const apiEndpointInput = document.getElementById("api-endpoint-input");
      if (apiEndpointInput) apiEndpointInput.value = db.apiBaseUrl;
      configureApiClient();
      window.addEventListener("online", () => window.UTBKApiClient?.flushQueue());
      window.UTBKApiClient?.flushQueue();
      applyUIPreferences();
      installPortalServiceWorker();
      challengeContext = readChallengeFromUrl();
      // Pastikan hanya layar Beranda (#screen-home) yang aktif tampil & semua layar/modal lain tersembunyi
      showScreen("screen-home");
      renderHomeChallengeBanner();
      document.addEventListener("click", (event) => {
        const panel = document.getElementById("home-menu-panel");
        const toggle = document.getElementById("home-menu-toggle");
        if (panel && toggle && !panel.classList.contains("hidden") &&
          !panel.contains(event.target) && !toggle.contains(event.target)) {
          closeHomeMenu();
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeHomeMenu();
      });
      if (challengeContext && !challengeContext.challenge) {
        selectSubtest(challengeContext.subtestCode);
        showToast(`Paket tantangan ${challengeContext.subtestCode} ${formatWeekLabel(challengeContext.weekKey)} siap.`, "info");
      } else if (challengeContext?.challenge) {
        showToast(`Tantangan duel dari ${challengeContext.challenger} siap.`, "info");
      }
    });
