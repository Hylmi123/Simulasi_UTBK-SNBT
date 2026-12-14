const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const style = fs.readFileSync(path.join(__dirname, "..", "css", "styles.css"), "utf8");
const examScript = fs.readFileSync(path.join(__dirname, "..", "js", "ui-exam.js"), "utf8");

function classForId(id) {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(new RegExp(`<[^>]+\\bid="${escapedId}"[^>]*\\bclass="([^"]*)"`, "i"));
  return match?.[1] || "";
}

test("hidden utility is the last CSS rule and always overrides display utilities", () => {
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
  assert.match(style, /#screen-home > header[\s\S]*?background-color:\s*#1e3a8a/);
  assert.match(style, /#screen-exam > header\s*\{[^}]*background-color:\s*#0b192c/);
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
  assert.match(html, /id="api-endpoint-input"[^>]*onchange="handleApiEndpointChange\(this\.value\)"/);
  assert.match(html, /id="api-endpoint-status"/);
});

test("reading font control exists only inside the exam screen and layout clips horizontal overflow", () => {
  assert.equal((html.match(/id="reading-font-/g) || []).length, 1);
  const examStart = html.indexOf('id="screen-exam"');
  const examEnd = html.indexOf('id="screen-result"');
  const controlPosition = html.indexOf('id="reading-font-exam"');
  assert.ok(controlPosition > examStart && controlPosition < examEnd);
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
  assert.match(examScript, /function renderDifficultyBadge\(question, id = ""\)/);
  assert.match(examScript, /window\.UTBKScoring\.getDifficultyMeta\(question\)/);
  assert.match(examScript, /\$\{difficultyBadge\}/);
  assert.match(examScript, /difficulty-stars/);
  assert.match(style, /\.difficulty-easy\s*\{[^}]*#e0f2fe/s);
  assert.match(style, /\.difficulty-medium\s*\{[^}]*#fef3c7/s);
  assert.match(style, /\.difficulty-hard\s*\{[^}]*#f43f5e/s);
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
  const appScript = fs.readFileSync(path.join(__dirname, "..", "js", "app.js"), "utf8");
  const subtestDescriptions = [...appScript.matchAll(/description:\s*"([^"]+)"/g)].map((match) => match[1]);
  assert.equal(subtestDescriptions.length, 7);
  assert.ok(subtestDescriptions.every((description) => description.split(/\s+/).length <= 12));
});

test("mobile question navigation uses two columns with the next button beside previous", () => {
  assert.match(style, /\.exam-question-navigation\s*\{[^}]*grid-template-columns:\s*1fr auto 1fr/s);
  assert.match(style, /@media\s*\(max-width:\s*600px\)\s*\{[\s\S]*?\.exam-question-navigation\s*\{[^}]*grid-template-columns:\s*1fr 1fr/s);
  assert.match(style, /#btn-next-q\s*\{[^}]*grid-column:\s*2;[^}]*grid-row:\s*1/s);
  assert.match(style, /#btn-clear-answer\s*\{[^}]*grid-column:\s*1\s*\/\s*-1;[^}]*grid-row:\s*2/s);
  assert.match(html, /id="exam-question-navigation" class="exam-question-navigation/);
  assert.match(html, /id="btn-clear-answer"/);
});

test("index is a compact semantic shell that loads the extracted application modules", () => {
  assert.ok(html.split(/\r?\n/).length < 600, "index.html must stay below 600 lines");
  assert.match(html, /<link rel="stylesheet" href="\.\/css\/styles\.css"/);
  const modulePaths = [
    "js/errors.js",
    "js/schema-validator.js",
    "js/materi.js",
    "js/soal-generator.js",
    "js/soal-minggu2.js",
    "js/soal-minggu3.js",
    "js/soal-minggu4.js",
    "js/scoring.js",
    "js/api-client.js",
    "js/app.js",
    "js/ui-exam.js",
    "js/ui-duel.js"
  ];
  const scriptPaths = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((match) => match[1]);
  for (const modulePath of modulePaths) {
    assert.equal(scriptPaths.filter((path) => path === modulePath).length, 1, `${modulePath} must load exactly once`);
    assert.ok(html.includes(`<script src="${modulePath}"></script>`), `${modulePath} must load as a separate script`);
  }
  assert.ok(scriptPaths.indexOf("js/errors.js") < scriptPaths.indexOf("js/schema-validator.js"));
  assert.ok(scriptPaths.indexOf("js/schema-validator.js") < scriptPaths.indexOf("js/soal-generator.js"));
  assert.ok(scriptPaths.indexOf("js/soal-generator.js") < scriptPaths.indexOf("js/soal-minggu2.js"));
  assert.ok(scriptPaths.indexOf("js/soal-minggu4.js") < scriptPaths.indexOf("js/scoring.js"));
  assert.ok(scriptPaths.indexOf("js/scoring.js") < scriptPaths.indexOf("js/api-client.js"));
  assert.ok(scriptPaths.indexOf("js/api-client.js") < scriptPaths.indexOf("js/app.js"));
  assert.ok(scriptPaths.indexOf("js/scoring.js") < scriptPaths.indexOf("js/app.js"));
  assert.ok(scriptPaths.indexOf("js/app.js") < scriptPaths.indexOf("js/ui-exam.js"));
  assert.ok(scriptPaths.indexOf("js/ui-exam.js") < scriptPaths.indexOf("js/ui-duel.js"));
  assert.doesNotMatch(html, /<script>\s*(?:const|let|function|async function)\b/);
});
