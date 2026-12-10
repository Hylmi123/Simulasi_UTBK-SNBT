const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

function classForId(id) {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(new RegExp(`<[^>]+\\bid="${escapedId}"[^>]*\\bclass="([^"]*)"`, "i"));
  return match?.[1] || "";
}

test("hidden utility is the last CSS rule and always overrides display utilities", () => {
  const style = html.match(/<style>([\s\S]*?)<\/style>/i)?.[1];
  assert.ok(style, "Expected inline stylesheet");
  assert.match(style, /\.hidden\s*,\s*\[hidden\]\s*\{\s*display:\s*none\s*!important;\s*\}\s*$/);
});

test("secondary screens, conditional banners, and overlays start hidden", () => {
  for (const id of ["screen-week-select", "screen-materi", "screen-exam", "screen-result"]) {
    assert.ok(classForId(id).split(/\s+/).includes("hidden"), `${id} must be hidden initially`);
  }
  for (const id of ["active-session-banner", "challenge-banner", "home-challenge-banner"]) {
    assert.ok(classForId(id).split(/\s+/).includes("hidden"), `${id} must be hidden initially`);
  }
  for (const id of [
    "modal-submit",
    "modal-reset-session",
    "modal-reset-history",
    "modal-bookmark",
    "modal-coming-soon",
    "modal-pause",
    "modal-challenge-builder"
  ]) {
    assert.ok(classForId(id).split(/\s+/).includes("hidden"), `${id} must be hidden initially`);
  }
  assert.ok(classForId("home-menu-panel").split(/\s+/).includes("hidden"), "home-menu-panel must be hidden initially");
});

test("dark theme defines the requested high-contrast palette and readable controls", () => {
  const style = html.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "";
  assert.match(style, /body\.dark-mode\s*\{[^}]*background-color:\s*#09111e/s);
  assert.match(style, /body\.dark-mode \.bg-white[^}]*background-color:\s*#111c33\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-slate-900[^}]*color:\s*#f8fafc\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-slate-700[^}]*color:\s*#cbd5e1\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-emerald-950[^}]*color:\s*#6ee7b7\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-rose-950[^}]*color:\s*#fda4af\s*!important/s);
  assert.match(style, /body\.dark-mode \[class\*="border-slate-"\][^}]*border-color:\s*#1e3a8a\s*!important/s);
  assert.match(style, /body\.dark-mode input,[\s\S]*?background-color:\s*#09111e\s*!important/);
  assert.match(style, /body\.dark-mode \.bg-slate-400\s*\{[^}]*background-color:\s*#475569\s*!important;[^}]*color:\s*#ffffff\s*!important/s);
  assert.match(style, /body\.dark-mode \.bg-indigo-600,\s*body\.dark-mode \.bg-indigo-700\s*\{\s*background-color:\s*#2563eb\s*!important/s);
  assert.match(style, /body\.dark-mode \.bg-indigo-600:hover[\s\S]*?background-color:\s*#1d4ed8\s*!important/s);
  assert.match(style, /html,\s*body\s*\{[^}]*background-color:\s*#f0f6ff/s);
  assert.match(style, /body:not\(\.dark-mode\) \[class\*="border-slate-"\][\s\S]*?border-color:\s*#bfdbfe\s*!important/s);
  assert.match(html, /#screen-home > header[\s\S]*?bg-\[#1e3a8a\][\s\S]*?text-white/);
  assert.match(html, /#screen-exam[\s\S]*?bg-\[#0b192c\]/);
});

test("bookmark and result-filter counters have no leading space before zero", () => {
  assert.doesNotMatch(html, /\(\s+0\s*\)/);
});

test("home settings are grouped under the responsive three-dot menu", () => {
  assert.match(html, /id="home-menu-toggle"[^>]*aria-label="Buka menu pengaturan"/);
  assert.ok(classForId("home-menu-panel").split(/\s+/).includes("hidden"));
  const menuStart = html.indexOf('id="home-menu-panel"');
  const menuEnd = html.indexOf("</header>", menuStart);
  for (const id of ["student-name-input", "theme-toggle-home", "home-bookmark-count", "offline-status-badge", "save-status-badge"]) {
    assert.ok(html.slice(menuStart, menuEnd).includes(`id="${id}"`), `${id} must be part of the home menu`);
  }
});

test("reading font control exists only inside the exam screen and layout clips horizontal overflow", () => {
  assert.equal((html.match(/id="reading-font-/g) || []).length, 1);
  const examStart = html.indexOf('id="screen-exam"');
  const examEnd = html.indexOf('id="screen-result"');
  const controlPosition = html.indexOf('id="reading-font-exam"');
  assert.ok(controlPosition > examStart && controlPosition < examEnd);
  const style = html.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "";
  assert.match(style, /html,\s*body\s*\{[^}]*max-width:\s*100%;[^}]*overflow-x:\s*hidden;/s);
  assert.match(style, /body\.dark-mode #exam-q-topic\s*\{[^}]*background-color:\s*#172554\s*!important;[^}]*color:\s*#e0f2fe\s*!important/s);
});

test("homepage includes four usage steps and three simulation-mode controls", () => {
  assert.match(html, /Cara Menggunakan Portal Simulasi \(4 Langkah\)/);
  assert.match(html, /id="mode-btn-practice" onclick="setExamTimerMode\('practice'\)"/);
  assert.match(html, /id="practice-check-button"[\s\S]*?Kunci &amp; Cek Pembahasan/);
  assert.match(html, /id="practice-feedback"[^>]*aria-live="polite"/);
  assert.match(html, /Skor IRT \(200–1000\)/);
  assert.match(html, /id="result-ability-info"/);
});

test("exam and result review show difficulty stars with transparent IRT parameters", () => {
  assert.match(html, /id="exam-difficulty-badge"[^>]*class="difficulty-badge/);
  assert.match(html, /function renderDifficultyBadge\(question, id = ""\)/);
  assert.match(html, /window\.UTBKScoring\.getDifficultyMeta\(question\)/);
  assert.match(html, /\$\{difficultyBadge\}/);
  assert.match(html, /difficulty-stars/);
  assert.match(html, /\.difficulty-easy\s*\{[^}]*#e0f2fe/s);
  assert.match(html, /\.difficulty-medium\s*\{[^}]*#fef3c7/s);
  assert.match(html, /\.difficulty-hard\s*\{[^}]*#f43f5e/s);
});

test("simulation modes and material action are concise, clear interactive controls", () => {
  for (const [id, label, detail] of [
    ["mode-btn-timed", "Mode CBT", "Timer resmi SNPMB"],
    ["mode-btn-relaxed", "Mode Santai", "Tanpa batas waktu"],
    ["mode-btn-practice", "Mode Latihan", "Pembahasan per soal"]
  ]) {
    const tag = html.match(new RegExp(`<button[^>]*id="${id}"[^>]*>[\\s\\S]*?<\\/button>`))?.[0] || "";
    assert.ok(tag.includes(label), `${id} must include its concise mode label`);
    assert.ok(tag.includes(detail), `${id} must include its concise detail`);
    assert.match(tag, /class="[^"]*mode-option/);
    assert.match(tag, /mode-check/);
  }
  assert.match(html, /class="material-action[^"]*"[\s\S]*?material-action-arrow[^>]*>→/);
  assert.doesNotMatch(html, /Gunakan Mode Standar CBT untuk melatih/);
  const subtestDescriptions = [...html.matchAll(/description:\s*"([^"]+)"/g)].map((match) => match[1]);
  assert.equal(subtestDescriptions.length, 7);
  assert.ok(subtestDescriptions.every((description) => description.split(/\s+/).length <= 12));
});

test("mobile question navigation uses two columns with the next button beside previous", () => {
  const style = html.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "";
  assert.match(style, /\.exam-question-navigation\s*\{[^}]*grid-template-columns:\s*1fr auto 1fr/s);
  assert.match(style, /@media\s*\(max-width:\s*600px\)\s*\{[\s\S]*?\.exam-question-navigation\s*\{[^}]*grid-template-columns:\s*1fr 1fr/s);
  assert.match(style, /#btn-next-q\s*\{[^}]*grid-column:\s*2;[^}]*grid-row:\s*1/s);
  assert.match(style, /#btn-clear-answer\s*\{[^}]*grid-column:\s*1\s*\/\s*-1;[^}]*grid-row:\s*2/s);
  assert.match(html, /id="exam-question-navigation" class="exam-question-navigation/);
  assert.match(html, /id="btn-clear-answer"/);
});
