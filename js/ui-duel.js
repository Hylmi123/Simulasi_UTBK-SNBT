/* exported closeChallengeBuilder, copyChallengeLink, copyDuelChallengeLink, openChallengeBuilderFromResult, readChallengeFromUrl, renderDuelResultsCard, shareResultChallenge, startChallengePackage, startConfiguredChallenge */
function readChallengeFromUrl() {
      const challenge = window.UTBKScoring.parseChallengeParams(window.location.href);
      if (!challenge) return null;
      if (!challenge.challenge) {
        if (!bankSoal[challenge.subtestCode]?.[challenge.weekKey]?.length) return null;
        return challenge;
      }
      try {
        window.UTBKScoring.selectChallengeQuestions(bankSoal, challenge);
        return challenge;
      } catch (error) {
        console.warn("Incoming challenge is not playable:", error);
        showToast(error.message, "warning");
        return null;
      }
    }


    function startChallengePackage() {
      if (!challengeContext) return;
      if (challengeContext.challenge) {
        acceptIncomingChallenge();
        return;
      }
      currentWeekKey = challengeContext.weekKey;
      selectedTimerMode = "timed";
      startExam(challengeContext.subtestCode, challengeContext.weekKey);
    }


    function formatElapsedTime(seconds) {
      const safeSeconds = Math.max(0, Math.floor(Number(seconds) || 0));
      const minutes = Math.floor(safeSeconds / 60);
      const remainingSeconds = safeSeconds % 60;
      return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
    }


    function describeChallengeSubtest(subtest) {
      if (subtest === "RANDOM") return "Campuran semua subtes";
      const meta = SUBTEST_META.find((item) => item.code === subtest);
      return meta ? `${meta.code} — ${meta.name}` : subtest;
    }


    function describeChallengeDifficulty(diff) {
      return {
        all: "Semua tingkat (campuran)",
        easy: "Mudah (Easy)",
        medium: "Sedang (Medium)",
        hard: "Sulit (Hard / HOTS)"
      }[diff] || diff;
    }


    function renderHomeChallengeBanner() {
      const banner = document.getElementById("home-challenge-banner");
      if (!banner) return;
      const isDuel = Boolean(challengeContext?.challenge);
      banner.classList.toggle("hidden", !isDuel);
      if (!isDuel) return;

      document.getElementById("home-challenge-title").textContent =
        `⚔️ Tantangan Duel dari ${challengeContext.challenger}`;
      document.getElementById("home-challenge-detail").textContent =
        `${describeChallengeSubtest(challengeContext.subtest)} • ${challengeContext.count} soal • ${describeChallengeDifficulty(challengeContext.diff)} • ${challengeContext.mode === "timed" ? "Mode Timer" : "Mode Santai"} • Target skor ${challengeContext.targetScore} • Waktu target ${formatElapsedTime(challengeContext.targetTime)}`;
    }


    function openChallengeBuilderFromResult() {
      openChallengeBuilder(lastResultData);
    }


    function openChallengeBuilder(result = null) {
      closeAllModals();
      const nameInput = document.getElementById("challenge-challenger-name");
      nameInput.value = db.studentName.trim();
      if (result && !result.marathon && ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].includes(result.subtestCode)) {
        document.getElementById("challenge-subtest").value = result.subtestCode;
      } else {
        document.getElementById("challenge-subtest").value = "RANDOM";
      }
      document.getElementById("challenge-question-count").value = "10";
      document.getElementById("challenge-difficulty").value = "all";
      document.getElementById("challenge-time-mode").value = "timed";
      document.getElementById("modal-challenge-builder").classList.remove("hidden");
      nameInput.focus();
    }


    function closeChallengeBuilder() {
      document.getElementById("modal-challenge-builder").classList.add("hidden");
    }


    function createChallengeSeed() {
      const seedValues = new Uint32Array(1);
      if (window.crypto?.getRandomValues) {
        window.crypto.getRandomValues(seedValues);
        return seedValues[0] || 1;
      }
      return Math.max(1, Math.floor(Math.random() * 0xffffffff));
    }


    function createChallengeSession(config, role, incomingChallenge = null) {
      const selectedQuestions = window.UTBKScoring.selectChallengeQuestions(bankSoal, config);
      const startedAt = Date.now();
      currentSubtestCode = config.subtest;
      currentWeekKey = "challenge";
      selectedTimerMode = config.mode;
      db.activeSession = {
        subtestCode: config.subtest,
        weekKey: "challenge",
        timerMode: config.mode,
        remainingSeconds: config.mode === "timed" ? config.count * 90 : 0,
        currentIndex: 0,
        answers: {},
        flagged: {},
        startedAt,
        challenge: {
          type: "duel",
          role,
          challengerName: role === "challenger" ? config.challenger : null,
          config: {
            subtest: config.subtest,
            count: config.count,
            diff: config.diff,
            mode: config.mode,
            seed: config.seed
          },
          challenger: role === "participant"
            ? {
              name: incomingChallenge.challenger,
              score: incomingChallenge.targetScore,
              timeSeconds: incomingChallenge.targetTime
            }
            : null,
          questionRefs: selectedQuestions.map((question) => ({
            subtestCode: question.challengeSubtestCode,
            weekKey: question.challengeWeekKey,
            id: question.id
          }))
        }
      };
      window.UTBKSchemaValidator.validateSession(db.activeSession);
      StorageEngine.save(db);
      closeAllModals();
      renderHomeChallengeBanner();
      launchExamWorkspace();
    }


    function startConfiguredChallenge() {
      const challenger = document.getElementById("challenge-challenger-name").value.trim();
      if (!challenger) {
        showToast("Masukkan nama penantang sebelum memulai duel.", "warning");
        document.getElementById("challenge-challenger-name").focus();
        return;
      }
      const config = {
        challenger,
        subtest: document.getElementById("challenge-subtest").value,
        count: Number(document.getElementById("challenge-question-count").value),
        diff: document.getElementById("challenge-difficulty").value,
        mode: document.getElementById("challenge-time-mode").value,
        seed: createChallengeSeed()
      };
      try {
        createChallengeSession(config, "challenger");
      } catch (error) {
        console.warn("Challenge setup failed:", error);
        showToast(error.message, "warning");
      }
    }


    function acceptIncomingChallenge() {
      if (!challengeContext?.challenge) return;
      try {
        createChallengeSession(challengeContext, "participant", challengeContext);
      } catch (error) {
        console.error("Could not start incoming challenge:", error);
        showToast(error.message, "error");
      }
    }


    async function shareChallengeUrl(link, title = "Tantangan Simulasi UTBK-SNBT") {
      try {
        if (navigator.share) {
          await navigator.share({ title, url: link });
          showToast("Tautan tantangan berhasil dibagikan.", "success");
          return;
        }
        await navigator.clipboard.writeText(link);
        showToast("Tautan tantangan berhasil disalin.", "success");
      } catch (error) {
        if (error.name === "AbortError") return;
        console.warn("Native link sharing failed; trying clipboard fallback:", error);
        try {
          const field = document.createElement("textarea");
          field.value = link;
          field.setAttribute("readonly", "");
          field.style.position = "fixed";
          field.style.opacity = "0";
          document.body.appendChild(field);
          field.select();
          const copied = document.execCommand("copy");
          field.remove();
          if (!copied) throw new Error("Clipboard fallback was rejected.");
          showToast("Tautan tantangan berhasil disalin.", "success");
        } catch (fallbackError) {
          console.error("Challenge link copy failed:", fallbackError);
          window.prompt("Salin tautan paket tantangan ini:", link);
        }
      }
    }


    async function copyChallengeLink(subtestCode = currentSubtestCode, weekKey = currentWeekKey) {
      if (!bankSoal[subtestCode]?.[weekKey]?.length) {
        showToast("Pilih paket soal yang tersedia sebelum membuat tautan tantangan.", "warning");
        return;
      }
      const link = window.UTBKScoring.createChallengeUrl(window.location.href, { subtestCode, weekKey });
      await shareChallengeUrl(link);
    }


    async function shareResultChallenge() {
      if (!lastResultData || lastResultData.marathon) return;
      const { subtestCode, weekKey, weightedScore } = lastResultData;
      if (!bankSoal[subtestCode]?.[weekKey]?.length) {
        showToast("Paket hasil ini tidak dapat digunakan untuk membuat tantangan.", "warning");
        return;
      }
      const link = window.UTBKScoring.createChallengeUrl(window.location.href, {
        subtestCode,
        weekKey,
        targetScore: weightedScore
      });
      await shareChallengeUrl(link, `Tantangan UTBK-SNBT — Target ${weightedScore}`);
    }


    function renderDuelResultsCard() {
      const card = document.getElementById("duel-results-card");
      if (!card || !lastResultData?.duel) {
        card?.classList.add("hidden");
        return;
      }

      const duel = lastResultData.duel;
      card.classList.remove("hidden");
      if (duel.role === "challenger") {
        card.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p class="text-xs font-bold uppercase tracking-wide text-indigo-700">⚔️ Duel siap dibagikan</p>
              <h3 class="text-lg font-extrabold text-slate-900 mt-1">Target tantangan berhasil dibuat</h3>
              <p class="text-sm text-slate-600 mt-1">${escapeHTML(duel.challengerName)} • Skor IRT ${duel.challengerScore} • Waktu ${formatElapsedTime(duel.challengerTime)}</p>
            </div>
            <button type="button" onclick="copyDuelChallengeLink()" class="shrink-0 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 cursor-pointer">
              📋 Salin Link Duel Tantangan
            </button>
          </div>`;
        return;
      }

      const outcome = {
        win: ["🏆 KAMU MENANG!", "text-emerald-700"],
        lose: ["💀 KAMU KALAH!", "text-rose-700"],
        draw: ["🤝 HASIL SERI!", "text-amber-700"]
      }[duel.status];
      card.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div class="flex-1">
            <p class="text-xs font-bold uppercase tracking-wide text-indigo-700">⚔️ Papan Duel Head-to-Head</p>
            <h3 class="text-xl font-extrabold ${outcome[1]} mt-1">${outcome[0]}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <div class="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p class="text-xs font-bold text-slate-600">Penantang: ${escapeHTML(duel.challengerName)}</p>
                <p class="text-lg font-extrabold text-slate-900">${duel.challengerScore} <span class="text-xs font-semibold text-slate-500">IRT</span></p>
                <p class="text-xs text-slate-600">Waktu tempuh: ${formatElapsedTime(duel.challengerTime)}</p>
              </div>
              <div class="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
                <p class="text-xs font-bold text-indigo-700">Kamu: ${escapeHTML(duel.playerName)}</p>
                <p class="text-lg font-extrabold text-slate-900">${duel.playerScore} <span class="text-xs font-semibold text-slate-500">IRT</span></p>
                <p class="text-xs text-slate-600">Waktu tempuh: ${formatElapsedTime(duel.playerTime)}</p>
              </div>
            </div>
          </div>
          <button type="button" onclick="copyDuelChallengeLink()" class="shrink-0 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 cursor-pointer">
            🔄 Balas Tantangan (Buat Link Balasan)
          </button>
        </div>`;
    }


    async function copyDuelChallengeLink() {
      const duel = lastResultData?.duel;
      if (!duel) return;
      const link = window.UTBKScoring.buildChallengeUrl(window.location.href, {
        challenger: duel.role === "challenger" ? duel.challengerName : duel.playerName,
        subtest: duel.config.subtest,
        count: duel.config.count,
        diff: duel.config.diff,
        mode: duel.config.mode,
        seed: duel.config.seed,
        targetScore: duel.role === "challenger" ? duel.challengerScore : duel.playerScore,
        targetTime: duel.role === "challenger" ? duel.challengerTime : duel.playerTime
      });

      try {
        await navigator.clipboard.writeText(link);
      } catch (error) {
        console.warn("Clipboard API unavailable; using manual copy fallback:", error);
        const field = document.createElement("textarea");
        field.value = link;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) {
          window.prompt("Salin tautan duel tantangan ini:", link);
          return;
        }
      }
      showToast(
        duel.role === "challenger" ? "Link duel tantangan berhasil disalin." : "Link balasan tantangan berhasil disalin.",
        "success"
      );
    }
