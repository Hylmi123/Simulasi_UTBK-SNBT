/* exported checkPracticeAnswer, clearCurrentAnswer, copyResultToClipboard, exitExamToHome, jumpToQuestion, navigateQuestion, openBookmarkedQuestion, openWeakTopicMaterial, pauseExam, printResultPDF, resumeActiveSession, resumeFromPauseModal, retryCurrentExam, selectComplexAnswer, selectOption, toggleBookmarkCurrentQuestion, toggleFlagQuestion, updateShortAnswer */
/**
     * =========================================================================
     * 7. MESIN UJIAN CBT INTERAKTIF
     * =========================================================================
     */
    function startExam(subtestCode, weekKey) {
      const questions = bankSoal[subtestCode]?.[weekKey] || [];
      if (questions.length === 0) {
        openComingSoonModal(formatWeekLabel(weekKey));
        return;
      }

      const meta = SUBTEST_META.find((m) => m.code === subtestCode);
      currentSubtestCode = subtestCode;
      currentWeekKey = weekKey;

      db.activeSession = {
        subtestCode,
        weekKey,
        timerMode: selectedTimerMode,
        remainingSeconds: (meta ? meta.durationMinutes : 30) * 60,
        currentIndex: 0,
        answers: {},
        flagged: {},
        practiceChecked: {},
        startedAt: Date.now()
      };
      window.UTBKSchemaValidator.validateSession(db.activeSession);
      StorageEngine.save(db);

      launchExamWorkspace();
    }


    function startMarathon(weekKey) {
      const missing = MARATHON_CODES.filter((code) => !bankSoal[code]?.[weekKey]?.length);
      if (missing.length) {
        showToast(`Paket marathon belum lengkap: ${missing.join(", ")}.`, "error");
        return;
      }

      const startedAt = Date.now();
      currentWeekKey = weekKey;
      currentSubtestCode = MARATHON_CODES[0];
      selectedTimerMode = "timed";
      db.activeSession = {
        subtestCode: currentSubtestCode,
        weekKey,
        timerMode: "timed",
        remainingSeconds: MARATHON_DURATIONS[0],
        currentIndex: 0,
        answers: {},
        flagged: {},
        startedAt,
        lastTimerCheckpointAt: startedAt,
        marathon: {
          weekKey,
          segmentIndex: 0,
          results: [],
          totalRemainingSeconds: MARATHON_DURATIONS.reduce((sum, duration) => sum + duration, 0),
          totalDeadlineAt: startedAt + MARATHON_DURATIONS.reduce((sum, duration) => sum + duration, 0) * 1000
        }
      };
      db.activeSession.segmentDeadlineAt = startedAt + MARATHON_DURATIONS[0] * 1000;
      window.UTBKSchemaValidator.validateSession(db.activeSession);
      StorageEngine.save(db);
      launchExamWorkspace();
    }


    function resumeActiveSession() {
      if (!db.activeSession) return;
      try {
        window.UTBKSchemaValidator.validateSession(db.activeSession);
      } catch (error) {
        if (!(error instanceof window.UTBKErrors.ScoringValidationError)) throw error;
        showToast(`Sesi tersimpan tidak dapat dilanjutkan: ${error.message}`, "error");
        return;
      }
      currentSubtestCode = db.activeSession.subtestCode;
      currentWeekKey = db.activeSession.weekKey;
      selectedTimerMode = db.activeSession.timerMode || "timed";
      launchExamWorkspace();
    }


    function launchExamWorkspace() {
      const session = db.activeSession;
      if (!session) return;

      const meta = SUBTEST_META.find((m) => m.code === session.subtestCode);
      document.getElementById("exam-header-code").textContent = session.subtestCode;
      document.getElementById("exam-header-title").textContent =
        session.marathon
          ? `Marathon ${session.marathon.segmentIndex + 1}/7 — ${meta ? meta.name : session.subtestCode}`
          : `${meta ? meta.name : session.subtestCode} — ${formatWeekLabel(session.weekKey)}`;
      document.getElementById("exam-header-student").textContent =
        `Peserta: ${db.studentName.trim() ? db.studentName.trim() : "Tamu Simulasi UTBK"}`;

      const marathon = Boolean(session.marathon);
      document.getElementById("marathon-total-display").classList.toggle("hidden", !marathon);
      document.getElementById("exam-exit-button").classList.toggle("hidden", marathon);
      document.getElementById("btn-pause-exam").classList.toggle("hidden", marathon);
      document.getElementById("exam-header-submit").classList.toggle("hidden", marathon);
      document.getElementById("exam-side-submit").classList.toggle("hidden", marathon);
      isExamPaused = false;
      applyUIPreferences();
      setupExamTimer();
      renderExamQuestion();
      showScreen("screen-exam");
    }


    function setupExamTimer() {
      if (examInterval) {
        clearInterval(examInterval);
        examInterval = null;
      }

      const session = db.activeSession;
      const timerDisplay = document.getElementById("exam-timer-display");
      const pauseBtn = document.getElementById("btn-pause-exam");
      if (!session || !timerDisplay) return;

      if (session.marathon) {
        const now = Date.now();
        session.segmentDeadlineAt ||= now + session.remainingSeconds * 1000;
        session.marathon.totalDeadlineAt ||= now + session.marathon.totalRemainingSeconds * 1000;
        session.remainingSeconds = Math.max(
          0,
          Math.ceil((Math.min(session.segmentDeadlineAt, session.marathon.totalDeadlineAt) - now) / 1000)
        );
        session.marathon.totalRemainingSeconds = Math.max(0, Math.ceil((session.marathon.totalDeadlineAt - now) / 1000));
        session.lastTimerCheckpointAt = now;
        StorageEngine.save(db);
        if (session.remainingSeconds <= 0) {
          completeMarathonSegment();
          return;
        }
      }

      if (session.timerMode === "relaxed") {
        timerDisplay.textContent = "Mode Santai";
        if (pauseBtn) pauseBtn.classList.add("hidden");
        return;
      }
      if (session.timerMode === "practice") {
        timerDisplay.textContent = "Mode Latihan";
        if (pauseBtn) pauseBtn.classList.add("hidden");
        return;
      }

      if (pauseBtn && !session.marathon) pauseBtn.classList.remove("hidden");
      updateTimerDisplayText();

      examInterval = setInterval(() => {
        if (isExamPaused || !db.activeSession) return;
        const active = db.activeSession;
        if (active.marathon) {
          const now = Date.now();
          active.remainingSeconds = Math.max(
            0,
            Math.ceil((Math.min(active.segmentDeadlineAt, active.marathon.totalDeadlineAt) - now) / 1000)
          );
          active.marathon.totalRemainingSeconds = Math.max(0, Math.ceil((active.marathon.totalDeadlineAt - now) / 1000));
        } else {
          active.remainingSeconds = Math.max(0, active.remainingSeconds - 1);
        }
        updateTimerDisplayText();

        if (active.remainingSeconds % 5 === 0) {
          if (active.marathon) active.lastTimerCheckpointAt = Date.now();
          StorageEngine.save(db);
        }

        if (active.remainingSeconds <= 0) {
          clearInterval(examInterval);
          examInterval = null;
          if (active.marathon) {
            completeMarathonSegment();
          } else {
            showToast("Waktu ujian telah habis! Jawaban otomatis dikumpulkan.", "warning");
            submitExam();
          }
        }
      }, 1000);
    }


    function updateTimerDisplayText() {
      if (!db.activeSession) return;
      const sec = db.activeSession.remainingSeconds;
      const mins = Math.floor(sec / 60);
      const remSec = sec % 60;
      const formatted = `${String(mins).padStart(2, "0")}:${String(remSec).padStart(2, "0")}`;
      const el = document.getElementById("exam-timer-display");
      if (el) {
        el.textContent = formatted;
        if (sec <= 60) {
          el.classList.remove("text-amber-400");
          el.classList.add("text-rose-400");
        } else {
          el.classList.remove("text-rose-400");
          el.classList.add("text-amber-400");
        }
      }
      const totalDisplay = document.getElementById("marathon-total-display");
      if (totalDisplay && db.activeSession?.marathon) {
        const totalSeconds = db.activeSession.marathon.totalRemainingSeconds;
        totalDisplay.textContent = `${String(Math.floor(totalSeconds / 60)).padStart(3, "0")}:${String(totalSeconds % 60).padStart(2, "0")} total`;
      }
    }


    function pauseExam() {
      if (db.activeSession?.marathon) return;
      isExamPaused = true;
      document.getElementById("modal-pause").classList.remove("hidden");
    }


    function resumeFromPauseModal() {
      isExamPaused = false;
      closeAllModals();
    }


    function exitExamToHome() {
      StorageEngine.save(db);
      showScreen("screen-home");
    }


    function getBookmarkKey(subtestCode, weekKey, questionNumber) {
      return `${subtestCode}::${weekKey}::${questionNumber}`;
    }


    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      })[character]);
    }


    function renderDifficultyBadge(question, id = "") {
      const meta = window.UTBKScoring.getDifficultyMeta(question);
      const levelClass = meta.starCount <= 2 ? "easy" : meta.starCount === 3 ? "medium" : "hard";
      const bValue = meta.b === 0
        ? "0.0"
        : `${meta.b > 0 ? "+" : ""}${Number(meta.b.toFixed(2)).toString()}`;
      const badgeId = id ? ` id="${id}"` : "";
      return `<span${badgeId} class="difficulty-badge difficulty-${levelClass}" aria-label="${meta.starCount} dari 5 bintang, ${escapeHTML(meta.label)}, parameter kesulitan b ${bValue}"><span class="difficulty-stars" aria-hidden="true">${meta.starText}</span><span>${escapeHTML(meta.label)} (b: ${bValue})</span></span>`;
    }


    function getComplexStatements(question) {
      return question.statements || question.rows || [];
    }


    function getSessionQuestions(session) {
      if (session?.challenge?.type !== "duel") {
        return bankSoal[session?.subtestCode]?.[session?.weekKey] || [];
      }

      return session.challenge.questionRefs.map((reference) => {
        const questions = bankSoal[reference.subtestCode]?.[reference.weekKey] || [];
        const question = questions.find((item) => item.id === reference.id);
        if (!question) {
          throw new Error(`Soal duel ${reference.id} tidak ditemukan pada bank ${reference.subtestCode}.`);
        }
        return {
          ...question,
          challengeSubtestCode: reference.subtestCode,
          challengeWeekKey: reference.weekKey
        };
      });
    }


    function isQuestionAnswered(question, answer) {
      if (question.type === "complex_table") {
        return Array.isArray(answer) &&
          answer.length === getComplexStatements(question).length &&
          answer.every((value) => typeof value === "boolean");
      }
      if (question.type === "short_answer") {
        return answer !== undefined && String(answer).trim() !== "";
      }
      return answer !== undefined;
    }


    function renderExamQuestion() {
      const session = db.activeSession;
      if (!session) return;

      const questions = getSessionQuestions(session);
      const total = questions.length;
      const idx = Math.min(Math.max(0, session.currentIndex), total - 1);
      session.currentIndex = idx;
      const q = questions[idx];
      if (!q) return;
      session.practiceChecked ||= {};
      const practiceMode = session.timerMode === "practice";
      const practiceResult = session.practiceChecked[idx];

      const qNum = idx + 1;
      document.getElementById("exam-q-number").textContent = String(qNum);
      document.getElementById("exam-q-total").textContent = String(total);
      const topicBadge = document.getElementById("exam-q-topic");
      topicBadge.textContent =
        `${q.challengeSubtestCode ? `${q.challengeSubtestCode} • ` : ""}${q.category || q.topic || "Kompetensi SNPMB"}`;
      topicBadge.classList.toggle("dark-topic-badge", document.body.classList.contains("dark-mode"));
      const difficultyBadge = document.getElementById("exam-difficulty-badge");
      difficultyBadge.outerHTML = renderDifficultyBadge(q, "exam-difficulty-badge");

      // Stimulus bacaan/tabel
      const stimBox = document.getElementById("exam-stimulus-box");
      if (q.stimulus && q.stimulus.trim() !== "") {
        stimBox.innerHTML = q.stimulus;
        stimBox.classList.remove("hidden");
      } else {
        stimBox.innerHTML = "";
        stimBox.classList.add("hidden");
      }

      // Pertanyaan
      document.getElementById("exam-question-text").innerHTML = q.question;

      const optionsContainer = document.getElementById("exam-options-container");
      const selectedOpt = session.answers[idx];
      if (q.type === "complex_table") {
        const statements = getComplexStatements(q);
        const answers = Array.isArray(selectedOpt) ? selectedOpt : [];
        optionsContainer.innerHTML = `
          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="stimulus-table">
              <thead><tr><th>Pernyataan</th><th class="text-center">Benar</th><th class="text-center">Salah</th></tr></thead>
              <tbody>
                ${statements.map((statement, rowIndex) => {
                  const text = typeof statement === "string" ? statement : statement.text || statement.statement || "";
                  return `<tr>
                    <td>${escapeHTML(text)}</td>
                    ${[true, false].map((value) => {
                      const selected = answers[rowIndex] === value;
                      return `<td class="text-center">
                        <button type="button" aria-label="Pernyataan ${rowIndex + 1}: ${value ? "Benar" : "Salah"}" aria-pressed="${selected}" ${practiceResult ? "disabled" : ""} onclick="selectComplexAnswer(${rowIndex}, ${value})" class="px-3 py-1.5 rounded-lg border ${selected ? "bg-indigo-600 text-white border-indigo-700" : "bg-white text-slate-700 border-slate-300 hover:bg-indigo-50"} ${practiceResult ? "cursor-not-allowed opacity-70" : "cursor-pointer"}">
                          ${selected ? "✓ " : ""}${value ? "Benar" : "Salah"}
                        </button>
                      </td>`;
                    }).join("")}
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>`;
      } else if (q.type === "short_answer") {
        optionsContainer.innerHTML = `
          <label for="short-answer-input" class="block text-sm font-bold text-slate-700">Jawaban singkat</label>
          <input id="short-answer-input" type="text" inputmode="text" autocomplete="off" maxlength="120" value="${escapeHTML(selectedOpt ?? "")}" ${practiceResult ? "disabled" : ""} oninput="updateShortAnswer(this.value)" class="mt-2 w-full max-w-xl rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="Ketik jawaban Anda" />
          <p class="text-xs text-slate-500">Spasi di awal/akhir tidak memengaruhi pemeriksaan jawaban.</p>`;
      } else {
        const letters = ["A", "B", "C", "D", "E"];
        optionsContainer.innerHTML = q.options
          .map((optText, optIdx) => {
            const isSelected = selectedOpt === optIdx;
            const cardClass = isSelected
              ? "border-indigo-600 bg-indigo-50/80 ring-2 ring-indigo-500/30"
              : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50";
            const badgeClass = isSelected
              ? "bg-indigo-600 text-white border-indigo-600"
              : "bg-slate-100 text-slate-700 border-slate-300";

            return `
              <button
                type="button"
                ${practiceResult ? "disabled" : ""}
                onclick="selectOption(${optIdx})"
                class="w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 ${practiceResult ? "cursor-not-allowed opacity-70" : "cursor-pointer"} ${cardClass}"
              >
                <span class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${badgeClass}">
                  ${letters[optIdx]}
                </span>
                <span class="text-xs sm:text-sm text-slate-800 leading-relaxed">${optText}</span>
              </button>
            `;
          })
          .join("");
      }

      const checkButton = document.getElementById("practice-check-button");
      checkButton.classList.toggle("hidden", !practiceMode || Boolean(practiceResult));
      checkButton.disabled = !isQuestionAnswered(q, selectedOpt);
      const feedback = document.getElementById("practice-feedback");
      feedback.classList.toggle("hidden", !practiceMode || !practiceResult);
      if (practiceResult) {
        feedback.className = `rounded-xl border p-4 ${practiceResult.correct
          ? "border-emerald-300 bg-emerald-50 text-emerald-950"
          : "border-rose-300 bg-rose-50 text-rose-950"}`;
        feedback.innerHTML = `
          <h3 class="font-extrabold">${practiceResult.correct ? "Benar ✅" : "Salah ❌"}</h3>
          <p class="mt-2 text-sm"><strong>Kunci jawaban:</strong> ${renderReviewAnswer(q, null, q.answer, false)}</p>
          <p class="mt-2 text-sm font-bold">Pembahasan Lengkap</p>
          <div class="mt-1 text-sm leading-relaxed">${q.explanation}</div>`;
      } else {
        feedback.innerHTML = "";
      }

      // Tombol Flag Ragu-Ragu
      const flagBtn = document.getElementById("btn-toggle-flag");
      const isFlagged = Boolean(session.flagged[idx]);
      if (isFlagged) {
        flagBtn.className =
          "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-500 bg-amber-400 text-slate-900 shadow-xs transition-colors cursor-pointer";
        flagBtn.innerHTML = "🚩 Ditandai Ragu";
      } else {
        flagBtn.className =
          "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer";
        flagBtn.innerHTML = "🚩 Ragu-Ragu";
      }

      // Tombol Bookmark Soal per Minggu
      const bmBtn = document.getElementById("btn-toggle-bookmark");
      if (session.challenge?.type === "duel") {
        bmBtn.classList.add("hidden");
      } else {
        bmBtn.classList.remove("hidden");
        const bookmarkSubtest = q.challengeSubtestCode || session.subtestCode;
        const bookmarkWeek = q.challengeWeekKey || session.weekKey;
        const bmKey = getBookmarkKey(bookmarkSubtest, bookmarkWeek, q.no || qNum);
        const isBookmarked = db.bookmarks.includes(bmKey);
        if (isBookmarked) {
        bmBtn.className =
          "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-indigo-300 bg-indigo-50 text-indigo-700 transition-colors cursor-pointer";
        bmBtn.innerHTML = "🔖 Tersimpan";
        } else {
          bmBtn.className =
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer";
          bmBtn.innerHTML = "🔖 Tandai Soal";
        }
      }

      // Tombol Prev/Next
      document.getElementById("btn-prev-q").disabled = idx === 0;
      const nextBtn = document.getElementById("btn-next-q");
      if (session.marathon && idx === total - 1) {
        nextBtn.textContent = "Subtes Berikutnya Otomatis";
        nextBtn.disabled = true;
        nextBtn.className =
          "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-400 text-white shadow-sm cursor-not-allowed";
      } else if (idx === total - 1) {
        nextBtn.textContent = "Selesai & Kumpulkan ✔";
        nextBtn.disabled = false;
        nextBtn.className =
          "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors cursor-pointer";
      } else {
        nextBtn.textContent = "Berikutnya →";
        nextBtn.disabled = false;
        nextBtn.className =
          "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors cursor-pointer";
      }
      nextBtn.classList.toggle("hidden", practiceMode && !practiceResult);

      renderExamNavigationGrid();
    }


    function renderExamNavigationGrid() {
      const session = db.activeSession;
      if (!session) return;
      const questions = getSessionQuestions(session);
      const total = questions.length;
      const answeredCount = questions.reduce(
        (count, question, index) => count + (
          isQuestionAnswered(question, session.answers[index]) &&
          (session.timerMode !== "practice" || Boolean(session.practiceChecked?.[index])) ? 1 : 0
        ),
        0
      );

      document.getElementById("exam-progress-text").textContent = `${answeredCount}/${total} Terjawab`;

      const navGrid = document.getElementById("exam-nav-grid");
      navGrid.innerHTML = questions
        .map((_, i) => {
          const isCurrent = i === session.currentIndex;
          const isAnswered = isQuestionAnswered(questions[i], session.answers[i]) &&
            (session.timerMode !== "practice" || Boolean(session.practiceChecked?.[i]));
          const isFlagged = Boolean(session.flagged[i]);

          let btnClass = "bg-slate-100 text-slate-700 border border-slate-300 hover:bg-slate-200";
          if (isFlagged) {
            btnClass = "bg-amber-400 text-slate-950 border border-amber-500 font-bold";
          } else if (isAnswered) {
            btnClass = "bg-emerald-600 text-white border border-emerald-700 font-bold";
          }

          if (isCurrent) {
            btnClass += " ring-2 ring-indigo-600 ring-offset-1";
          }

          return `
            <button
              type="button"
              onclick="jumpToQuestion(${i})"
              class="h-9 rounded-lg text-xs font-mono-code transition-all cursor-pointer ${btnClass}"
            >
              ${i + 1}
            </button>
          `;
        })
        .join("");
    }


    function selectOption(optIndex) {
      if (!db.activeSession) return;
      if (db.activeSession.timerMode === "practice" && db.activeSession.practiceChecked?.[db.activeSession.currentIndex]) return;
      db.activeSession.answers[db.activeSession.currentIndex] = optIndex;
      StorageEngine.save(db);
      renderExamQuestion();
    }


    function selectComplexAnswer(rowIndex, value) {
      if (!db.activeSession) return;
      if (db.activeSession.timerMode === "practice" && db.activeSession.practiceChecked?.[db.activeSession.currentIndex]) return;
      const questions = getSessionQuestions(db.activeSession);
      const question = questions[db.activeSession.currentIndex];
      if (question?.type !== "complex_table" || typeof value !== "boolean") return;
      const answers = Array.isArray(db.activeSession.answers[db.activeSession.currentIndex])
        ? [...db.activeSession.answers[db.activeSession.currentIndex]]
        : Array(getComplexStatements(question).length).fill(null);
      if (rowIndex < 0 || rowIndex >= answers.length) return;
      answers[rowIndex] = value;
      db.activeSession.answers[db.activeSession.currentIndex] = answers;
      StorageEngine.save(db);
      renderExamQuestion();
    }


    function updateShortAnswer(value) {
      if (!db.activeSession) return;
      const currentIndex = db.activeSession.currentIndex;
      if (db.activeSession.timerMode === "practice" && db.activeSession.practiceChecked?.[currentIndex]) return;
      if (String(value).trim()) db.activeSession.answers[currentIndex] = String(value).slice(0, 120);
      else delete db.activeSession.answers[currentIndex];
      StorageEngine.save(db);
      renderExamQuestion();
    }


    function checkPracticeAnswer() {
      const session = db.activeSession;
      if (!session || session.timerMode !== "practice") return;
      const index = session.currentIndex;
      if (session.practiceChecked?.[index]) return;
      const question = getSessionQuestions(session)[index];
      const userAnswer = session.answers[index];
      if (!question || !isQuestionAnswered(question, userAnswer)) {
        showToast("Pilih atau isi jawaban terlebih dahulu.", "warning");
        return;
      }
      session.practiceChecked ||= {};
      session.practiceChecked[index] = {
        correct: isCorrectAnswer(question, userAnswer),
        checkedAt: Date.now()
      };
      StorageEngine.save(db);
      renderExamQuestion();
    }


    function clearCurrentAnswer() {
      if (!db.activeSession) return;
      const index = db.activeSession.currentIndex;
      if (db.activeSession.timerMode === "practice" && db.activeSession.practiceChecked?.[index]) {
        showToast("Jawaban yang sudah dikunci tidak dapat diubah.", "warning");
        return;
      }
      delete db.activeSession.answers[index];
      StorageEngine.save(db);
      renderExamQuestion();
    }


    function toggleFlagQuestion() {
      if (!db.activeSession) return;
      const idx = db.activeSession.currentIndex;
      if (db.activeSession.flagged[idx]) {
        delete db.activeSession.flagged[idx];
      } else {
        db.activeSession.flagged[idx] = true;
      }
      StorageEngine.save(db);
      renderExamQuestion();
    }


    function toggleBookmarkCurrentQuestion() {
      if (!db.activeSession) return;
      const { subtestCode, weekKey, currentIndex } = db.activeSession;
      const qNum = currentIndex + 1;
      const bmKey = getBookmarkKey(subtestCode, weekKey, qNum);

      const existingPos = db.bookmarks.indexOf(bmKey);
      if (existingPos >= 0) {
        db.bookmarks.splice(existingPos, 1);
        showToast(`Soal No. ${qNum} dihapus dari daftar tertandai.`, "info");
      } else {
        db.bookmarks.push(bmKey);
        showToast(`Soal No. ${qNum} disimpan ke daftar tertandai!`, "success");
      }
      StorageEngine.save(db);
      renderExamQuestion();
    }


    function jumpToQuestion(index) {
      if (!db.activeSession) return;
      db.activeSession.currentIndex = index;
      StorageEngine.save(db);
      renderExamQuestion();
    }


    function navigateQuestion(delta) {
      if (!db.activeSession) return;
      if (db.activeSession.timerMode === "practice" &&
        delta > 0 &&
        !db.activeSession.practiceChecked?.[db.activeSession.currentIndex]) {
        showToast("Kunci jawaban dan baca pembahasan sebelum lanjut.", "warning");
        return;
      }
      const questions = getSessionQuestions(db.activeSession);
      const nextIdx = db.activeSession.currentIndex + delta;

      if (nextIdx >= questions.length) {
        openSubmitModal();
        return;
      }
      if (nextIdx >= 0 && nextIdx < questions.length) {
        db.activeSession.currentIndex = nextIdx;
        StorageEngine.save(db);
        renderExamQuestion();
      }
    }


    /**
     * =========================================================================
     * 8. PENGUMPULAN UJIAN, PERHITUNGAN SKOR & LAYAR HASIL EVALUASI
     * =========================================================================
     */
    function openSubmitModal() {
      if (!db.activeSession || db.activeSession.marathon) return;
      const questions = getSessionQuestions(db.activeSession);
      const total = questions.length;
      const answered = questions.reduce(
        (count, question, index) => count + (isQuestionAnswered(question, db.activeSession.answers[index]) ? 1 : 0),
        0
      );
      const unanswered = total - answered;

      document.getElementById("modal-submit-summary").textContent =
        `Anda telah menjawab ${answered} dari ${total} soal (${unanswered} soal belum dijawab). Yakin ingin mengakhiri simulasi dan melihat pembahasan?`;
      document.getElementById("modal-submit").classList.remove("hidden");
    }


    function normalizeShortAnswer(value) {
      const normalized = String(value ?? "").trim().toLocaleLowerCase("id-ID").replace(/\s+/g, " ");
      return /^-?\d+(?:[.,]\d+)?$/.test(normalized) ? normalized.replace(",", ".") : normalized;
    }


    function isCorrectAnswer(question, userAnswer) {
      const type = question.type || "pg";
      if (type === "complex_table") {
        return Array.isArray(userAnswer) &&
          Array.isArray(question.answer) &&
          userAnswer.length === question.answer.length &&
          question.answer.every((value, index) => userAnswer[index] === value);
      }
      if (type === "short_answer") {
        const acceptable = Array.isArray(question.answer) ? question.answer : [question.answer];
        return acceptable.some((answer) => normalizeShortAnswer(answer) === normalizeShortAnswer(userAnswer));
      }
      return userAnswer !== undefined && userAnswer === question.answer;
    }


    function gradeExamSession(session) {
      const questions = getSessionQuestions(session);
      let correct = 0;
      let wrong = 0;
      let empty = 0;
      const items = questions.map((questionObj, index) => {
        const userAnswer = session.answers[index];
        const isAnswered = isQuestionAnswered(questionObj, userAnswer) &&
          (session.timerMode !== "practice" || Boolean(session.practiceChecked?.[index]));
        const isCorrect = isAnswered && isCorrectAnswer(questionObj, userAnswer);
        if (!isAnswered) empty++;
        else if (isCorrect) correct++;
        else wrong++;
        return {
          number: index + 1,
          questionObj,
          userAnswer,
          status: !isAnswered ? "empty" : isCorrect ? "correct" : "wrong",
          subtestCode: questionObj.challengeSubtestCode || session.subtestCode
        };
      });
      return window.UTBKSchemaValidator.validateScorePayload({
        correct,
        wrong,
        empty,
        total: questions.length,
        items
      });
    }


    function calculateWeightedScore(items) {
      return window.UTBKScoring.calculateIRTScore(items);
    }


    function saveWeeklyScore(subtestCode, weekKey, result) {
      const accuracy = result.total ? Math.round((result.correct / result.total) * 100) : 0;
      const ability = window.UTBKScoring.estimateIRTAbility(result.items);
      const score = ability.score;
      window.UTBKSchemaValidator.validateScorePayload({
        ...result,
        score,
        theta: ability.theta
      });
      if (!db.weeklyScores[subtestCode]) db.weeklyScores[subtestCode] = {};
      const previous = db.weeklyScores[subtestCode][weekKey];
      if (!previous || score >= previous.score) {
        db.weeklyScores[subtestCode][weekKey] = {
          score,
          theta: ability.theta,
          abilityCategory: ability.category,
          correct: result.correct,
          wrong: result.wrong,
          empty: result.empty,
          total: result.total,
          completedAt: Date.now()
        };
      }
      return { accuracy, ...ability };
    }


    function queueScoreForSync(session, result, score, durationSeconds) {
      if (session.challenge || !window.UTBKApiClient) return;
      const payload = {
        participantName: db.studentName.trim() || "Tamu Simulasi UTBK",
        subtest: session.subtestCode,
        week: session.weekKey,
        irtScore: score.score,
        theta: score.theta,
        correctCount: result.correct,
        totalQuestions: result.total,
        durationSeconds
      };
      window.UTBKApiClient.submitScore(payload).catch((error) => {
        console.error("Score sync queue rejected a completed local result:", error);
      });
    }


    function completeMarathonSegment() {
      const session = db.activeSession;
      if (!session?.marathon) return;
      const marathon = session.marathon;
      const result = gradeExamSession(session);
      const score = saveWeeklyScore(session.subtestCode, marathon.weekKey, result);
      queueScoreForSync(
        session,
        result,
        score,
        MARATHON_DURATIONS[marathon.segmentIndex]
      );
      marathon.results.push({
        subtestCode: session.subtestCode,
        ...result,
        ...score
      });

      const nextIndex = marathon.segmentIndex + 1;
      if (nextIndex < MARATHON_CODES.length) {
        const completedCode = session.subtestCode;
        const nextCode = MARATHON_CODES[nextIndex];
        const segmentDeadline = Number(session.segmentDeadlineAt) || Date.now();
        marathon.segmentIndex = nextIndex;
        session.subtestCode = nextCode;
        session.remainingSeconds = MARATHON_DURATIONS[nextIndex];
        session.segmentDeadlineAt = segmentDeadline + MARATHON_DURATIONS[nextIndex] * 1000;
        session.currentIndex = 0;
        session.answers = {};
        session.flagged = {};
        session.lastTimerCheckpointAt = Date.now();
        StorageEngine.save(db);
        showToast(`Subtes ${completedCode} selesai. Subtes ${nextCode} dimulai otomatis.`, "info");
        launchExamWorkspace();
        return;
      }

      const items = marathon.results.flatMap((segment) => segment.items);
      const total = items.length;
      const correct = items.filter((item) => item.status === "correct").length;
      const wrong = items.filter((item) => item.status === "wrong").length;
      const empty = items.filter((item) => item.status === "empty").length;
      const accuracy = total ? Math.round((correct / total) * 100) : 0;
      const weightedScore = calculateWeightedScore(items);
      const ability = window.UTBKScoring.estimateIRTAbility(items);
      lastResultData = {
        studentName: db.studentName.trim() || "Tamu Simulasi UTBK",
        subtestCode: "MARATHON",
        weekKey: marathon.weekKey,
        marathon: true,
        segmentResults: marathon.results,
        weightedScore,
        ability,
        correct,
        wrong,
        empty,
        total,
        accuracy,
        items
      };
      db.activeSession = null;
      StorageEngine.save(db);
      renderResultScreen();
      showScreen("screen-result");
      showToast("Full Tryout Marathon selesai. Hasil tujuh subtes siap ditinjau.", "success");
    }


    function submitExam() {
      if (!db.activeSession || db.activeSession.marathon) return;
      if (examInterval) {
        clearInterval(examInterval);
        examInterval = null;
      }

      const session = db.activeSession;
      const result = gradeExamSession(session);
      const { correct, wrong, empty, total, items } = result;

      // Estimasikan kemampuan laten dari pola respons menggunakan model 3PL.
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      const ability = window.UTBKScoring.estimateIRTAbility(items);
      const weightedScore = session.challenge?.type === "duel"
        ? ability.score
        : saveWeeklyScore(session.subtestCode, session.weekKey, result).score;
      const sessionScore = { score: weightedScore, theta: ability.theta };
      const elapsedSeconds = session.challenge?.type === "duel" && session.challenge.config.mode === "timed"
        ? Math.max(0, session.challenge.config.count * 90 - session.remainingSeconds)
        : Math.max(0, Math.floor((Date.now() - session.startedAt) / 1000));
      let duelResult = null;
      if (session.challenge?.type === "duel") {
        const challenge = session.challenge;
        const player = {
          name: db.studentName.trim() || "Peserta UTBK",
          score: weightedScore,
          timeSeconds: elapsedSeconds,
          mode: challenge.config.mode
        };
        if (challenge.role === "participant") {
          const challenger = {
            name: challenge.challenger.name,
            score: challenge.challenger.score,
            timeSeconds: challenge.challenger.timeSeconds,
            mode: challenge.config.mode
          };
          duelResult = {
            role: "participant",
            status: window.UTBKScoring.evaluateChallengeDuel(challenger, player),
            challengerName: challenger.name,
            challengerScore: challenger.score,
            challengerTime: challenger.timeSeconds,
            playerName: player.name,
            playerScore: player.score,
            playerTime: player.timeSeconds,
            config: challenge.config
          };
        } else {
          duelResult = {
            role: "challenger",
            status: null,
            challengerName: player.name,
            challengerScore: player.score,
            challengerTime: player.timeSeconds,
            playerName: player.name,
            playerScore: player.score,
            playerTime: player.timeSeconds,
            config: challenge.config
          };
        }
      }

      // Simpan skor terbaik ke weeklyScores[subtestCode][weekKey]
      lastResultData = {
        studentName: db.studentName.trim() || "Tamu Simulasi UTBK",
        subtestCode: session.subtestCode,
        weekKey: session.weekKey,
        weightedScore,
        ability,
        correct,
        wrong,
        empty,
        total,
        accuracy,
        items,
        duel: duelResult
      };

      // Hapus sesi aktif setelah dikumpulkan agar banner Beranda otomatis hilang
      db.activeSession = null;
      StorageEngine.save(db);
      queueScoreForSync(session, result, sessionScore, elapsedSeconds);

      renderResultScreen();
      showScreen("screen-result");
      showToast("Simulasi selesai! Kartu rapor & pembahasan berhasil dimuat.", "success");
    }


    function getScorePredicate(score) {
      if (score >= 800) return "Sangat Unggul (Top PTN)";
      if (score >= 680) return "Kompetitif Tinggi";
      if (score >= 550) return "Cukup Baik";
      return "Perlu Penguatan Konsep";
    }


    function renderResultScreen() {
      if (!lastResultData) return;
      const meta = SUBTEST_META.find((m) => m.code === lastResultData.subtestCode);

      document.getElementById("result-meta-info").textContent =
        lastResultData.marathon
          ? `Peserta: ${lastResultData.studentName} • Full Tryout Marathon • Paket: ${formatWeekLabel(lastResultData.weekKey)}`
          : lastResultData.duel
            ? `Peserta: ${lastResultData.studentName} • Duel Kustom • ${describeChallengeSubtest(lastResultData.duel.config.subtest)} • ${lastResultData.duel.config.count} soal`
          : `Peserta: ${lastResultData.studentName} • Subtes: ${meta ? meta.name : lastResultData.subtestCode} (${lastResultData.subtestCode}) • Paket: ${formatWeekLabel(lastResultData.weekKey)}`;
      document.getElementById("result-weighted-score").textContent = String(lastResultData.weightedScore);
      document.getElementById("result-predicate").textContent = getScorePredicate(lastResultData.weightedScore);
      const ability = lastResultData.ability || window.UTBKScoring.estimateIRTAbility(lastResultData.items);
      document.getElementById("result-ability-info").textContent =
        `θ ${ability.theta.toFixed(2)} • ${ability.category}`;
      document.getElementById("result-challenge-button").classList.toggle(
        "hidden",
        lastResultData.marathon ||
        Boolean(lastResultData.duel) ||
        !bankSoal[lastResultData.subtestCode]?.[lastResultData.weekKey]?.length
      );
      document.getElementById("result-challenge-button").textContent =
        `🤝 Tantang Teman (Target ${lastResultData.weightedScore})`;
      document.getElementById("result-retry-button").classList.toggle("hidden", Boolean(lastResultData.duel));
      document.getElementById("result-correct-count").textContent = String(lastResultData.correct);
      document.getElementById("result-wrong-count").textContent = String(lastResultData.wrong);
      document.getElementById("result-empty-count").textContent = String(lastResultData.empty);
      document.getElementById("result-accuracy").textContent = `${lastResultData.accuracy}%`;

      // Update angka filter tanpa spasi berlebih: (0)
      document.getElementById("filter-count-all").textContent = String(lastResultData.total);
      document.getElementById("filter-count-wrong").textContent = String(lastResultData.wrong + lastResultData.empty);
      document.getElementById("filter-count-correct").textContent = String(lastResultData.correct);

      const marathonCard = document.getElementById("marathon-results-card");
      if (marathonCard) {
        marathonCard.classList.toggle("hidden", !lastResultData.marathon);
        if (lastResultData.marathon) {
          marathonCard.innerHTML = `
            <h3 class="font-extrabold text-slate-900">Hasil per Subtes</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
              ${lastResultData.segmentResults.map((segment) => {
                const segmentMeta = SUBTEST_META.find((item) => item.code === segment.subtestCode);
                return `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p class="text-xs font-bold text-slate-700">${segmentMeta ? segmentMeta.name : segment.subtestCode}</p>
                  <p class="text-lg font-extrabold text-indigo-700">${segment.score}</p>
                  <p class="text-xs text-slate-500">${segment.correct}/${segment.total} benar • ${segment.accuracy}%</p>
                </div>`;
              }).join("")}
            </div>`;
        }
      }

      renderDuelResultsCard();
      renderWeakTopicDiagnostics();
      filterResultReview("all");
    }


    function renderWeakTopicDiagnostics() {
      const card = document.getElementById("weak-topic-card");
      const list = document.getElementById("weak-topic-list");
      if (!card || !list || !lastResultData) return;
      const categories = new Map();
      lastResultData.items.forEach((item) => {
        const code = item.subtestCode || lastResultData.subtestCode;
        const category = item.questionObj.category || item.questionObj.topic || "Kompetensi umum";
        const key = `${code}::${category}`;
        const record = categories.get(key) || { code, category, total: 0, errors: 0 };
        record.total++;
        if (item.status === "wrong" || item.status === "empty") record.errors++;
        categories.set(key, record);
      });
      const weakest = [...categories.values()]
        .filter((record) => record.errors > 0)
        .sort((left, right) =>
          right.errors / right.total - left.errors / left.total ||
          right.errors - left.errors ||
          left.category.localeCompare(right.category)
        )
        .slice(0, 3);

      card.classList.remove("hidden");
      list.innerHTML = weakest.length
        ? weakest.map((record) => {
          const errorRate = Math.round((record.errors / record.total) * 100);
          const meta = SUBTEST_META.find((item) => item.code === record.code);
          return `<article class="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <p class="text-xs font-bold text-amber-800">${escapeHTML(meta ? meta.code : record.code)}</p>
            <h4 class="text-sm font-extrabold text-slate-900 mt-1">${escapeHTML(record.category)}</h4>
            <p class="text-xs text-slate-600 mt-1">${errorRate}% kesalahan (${record.errors}/${record.total})</p>
            <button type="button" onclick="openWeakTopicMaterial('${escapeHTML(record.code)}')" class="mt-3 px-3 py-1.5 rounded-lg text-xs font-bold text-indigo-700 bg-white border border-indigo-200 hover:bg-indigo-50 cursor-pointer">
              Buka Materi ${escapeHTML(meta ? meta.code : record.code)} →
            </button>
          </article>`;
        }).join("")
        : `<p class="col-span-full text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-4">Tidak ada jawaban salah atau kosong. Pertahankan hasil ini!</p>`;
    }


    function openWeakTopicMaterial(subtestCode) {
      if (!materiSubtes[subtestCode]) return;
      currentSubtestCode = subtestCode;
      openMateriScreen();
    }


    function renderReviewAnswer(question, answer, expectedAnswer, isUserAnswer) {
      if (question.type === "complex_table") {
        const statements = getComplexStatements(question);
        const values = Array.isArray(isUserAnswer ? answer : expectedAnswer) ? (isUserAnswer ? answer : expectedAnswer) : [];
        return `<table class="w-full text-xs border-collapse">
          <tbody>${statements.map((statement, index) => {
            const text = typeof statement === "string" ? statement : statement.text || statement.statement || "";
            const value = values[index];
            const answerText = typeof value === "boolean" ? (value ? "Benar" : "Salah") : "Belum dijawab";
            return `<tr><td class="border-b border-slate-200 py-1.5 pr-2">${escapeHTML(text)}</td><td class="border-b border-slate-200 py-1.5 font-semibold">${answerText}</td></tr>`;
          }).join("")}</tbody>
        </table>`;
      }
      if (question.type === "short_answer") {
        const value = isUserAnswer ? answer : expectedAnswer;
        return escapeHTML(value === undefined || value === null || value === "" ? "Tidak dijawab" : value);
      }
      const letters = ["A", "B", "C", "D", "E"];
      const index = isUserAnswer ? answer : expectedAnswer;
      return index === undefined ? "Tidak dijawab" : `${letters[index]}. ${escapeHTML(question.options[index])}`;
    }


    function filterResultReview(filterType) {
      currentResultFilter = filterType;
      if (!lastResultData) return;

      const btns = {
        all: document.getElementById("filter-btn-all"),
        wrong: document.getElementById("filter-btn-wrong"),
        correct: document.getElementById("filter-btn-correct")
      };

      Object.keys(btns).forEach((key) => {
        if (!btns[key]) return;
        if (key === filterType) {
          btns[key].className =
            "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white shadow-sm transition-colors cursor-pointer";
        } else {
          btns[key].className =
            "px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer";
        }
      });

      const filteredItems = lastResultData.items.filter((item) => {
        if (filterType === "wrong") return item.status === "wrong" || item.status === "empty";
        if (filterType === "correct") return item.status === "correct";
        return true;
      });

      const container = document.getElementById("result-review-list");
      if (filteredItems.length === 0) {
        container.innerHTML = `
          <div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            Tidak ada butir soal pada kategori filter ini.
          </div>
        `;
        return;
      }

      container.innerHTML = filteredItems
        .map((item) => {
          const q = item.questionObj;
          const difficultyBadge = renderDifficultyBadge(q);
          const badgeMap = {
            correct: `<span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800">✔ Benar</span>`,
            wrong: `<span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-100 text-rose-800">✕ Salah</span>`,
            empty: `<span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-200 text-slate-700">○ Kosong</span>`
          };

          const userAnsText = renderReviewAnswer(q, item.userAnswer, q.answer, true);
          const correctAnsText = renderReviewAnswer(q, item.userAnswer, q.answer, false);

          return `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3.5 print-card">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div class="flex items-center gap-2">
                  ${lastResultData.marathon ? `<span class="px-2 py-1 rounded-lg bg-indigo-100 text-indigo-800 font-bold text-xs">${escapeHTML(item.subtestCode)}</span>` : ""}
                  <span class="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold text-xs">No. ${item.number}</span>
                  ${difficultyBadge}
                  <span class="text-xs font-semibold text-slate-500">${escapeHTML(q.category || q.topic || "")}</span>
                </div>
                ${badgeMap[item.status]}
              </div>

              ${
                q.stimulus
                  ? `<div class="bg-slate-50 border-l-4 border-slate-300 rounded-r-xl p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">${q.stimulus}</div>`
                  : ""
              }

              <div class="text-sm font-semibold text-slate-900 leading-relaxed">${q.question}</div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                <div class="p-3 rounded-xl border ${
                  item.status === "correct"
                    ? "bg-emerald-50/70 border-emerald-200 text-emerald-900"
                    : "bg-rose-50/70 border-rose-200 text-rose-900"
                }">
                  <span class="font-bold block text-[11px] uppercase tracking-wider opacity-75 mb-0.5">Jawaban Anda:</span>
                  <span>${userAnsText}</span>
                </div>
                <div class="p-3 rounded-xl border bg-indigo-50/70 border-indigo-200 text-indigo-950">
                  <span class="font-bold block text-[11px] uppercase tracking-wider text-indigo-700 mb-0.5">Kunci Jawaban Benar:</span>
                  <span class="font-semibold">${correctAnsText}</span>
                </div>
              </div>

              <div class="bg-amber-50/60 border border-amber-200/80 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                <span class="font-bold text-amber-900">💡 Pembahasan Strategis:</span> ${q.explanation}
              </div>
            </div>
          `;
        })
        .join("");
    }


    function retryCurrentExam() {
      if (!lastResultData) return;
      if (lastResultData.marathon) {
        startMarathon(lastResultData.weekKey);
        return;
      }
      startExam(lastResultData.subtestCode, lastResultData.weekKey);
    }


    /**
     * =========================================================================
     * 9. SALIN HASIL KE CLIPBOARD (DENGAN FALLBACK EXEC_COMMAND) & CETAK PDF
     * =========================================================================
     */
    function copyResultToClipboard() {
      if (!lastResultData) return;
      const meta = SUBTEST_META.find((m) => m.code === lastResultData.subtestCode);
      const summaryText = [
        "=== KARTU RAPOR SIMULASI UTBK-SNBT ===",
        `Peserta : ${lastResultData.studentName}`,
        `Subtes  : ${lastResultData.marathon ? "Full Tryout Marathon (7 subtes)" : `${meta ? meta.name : lastResultData.subtestCode} (${lastResultData.subtestCode})`}`,
        `Paket   : ${formatWeekLabel(lastResultData.weekKey)}`,
        `Skor berbobot: ${lastResultData.weightedScore} (${getScorePredicate(lastResultData.weightedScore)})`,
        `Rincian : Benar ${lastResultData.correct} | Salah ${lastResultData.wrong} | Kosong ${lastResultData.empty} (Akurasi ${lastResultData.accuracy}%)`,
        "======================================"
      ].join("\n");

      const fallbackCopy = () => {
        try {
          const textArea = document.createElement("textarea");
          textArea.value = summaryText;
          textArea.style.position = "fixed";
          textArea.style.left = "-9999px";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          const ok = document.execCommand("copy");
          document.body.removeChild(textArea);
          if (ok) {
            showToast("📋 Hasil rapor berhasil disalin ke clipboard!", "success");
          } else {
            showToast("Gagal menyalin otomatis. Silakan salin manual dari kartu rapor.", "warning");
          }
        } catch {
          showToast("Peramban membatasi akses clipboard.", "warning");
        }
      };

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(summaryText).then(
          () => showToast("📋 Hasil rapor berhasil disalin ke clipboard!", "success"),
          () => fallbackCopy()
        );
      } else {
        fallbackCopy();
      }
    }


    function printResultPDF() {
      if (!lastResultData) return;
      // Pastikan seluruh soal ditampilkan saat mencetak PDF pembahasan
      if (currentResultFilter !== "all") {
        filterResultReview("all");
      }
      setTimeout(() => {
        window.print();
      }, 150);
    }


    function openBookmarkedQuestion(code, weekKey, qIndex) {
      closeAllModals();
      const meta = SUBTEST_META.find((m) => m.code === code);
      if (!db.activeSession || db.activeSession.subtestCode !== code || db.activeSession.weekKey !== weekKey) {
        db.activeSession = {
          subtestCode: code,
          weekKey,
          timerMode: selectedTimerMode,
          remainingSeconds: (meta ? meta.durationMinutes : 30) * 60,
          currentIndex: qIndex,
          answers: {},
          flagged: {},
          startedAt: Date.now()
        };
      } else {
        db.activeSession.currentIndex = qIndex;
      }
      StorageEngine.save(db);
      launchExamWorkspace();
    }
