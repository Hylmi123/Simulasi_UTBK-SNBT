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
  assert.match(style, /body\.dark-mode\s*\{[^}]*background-color:\s*#0f172a/s);
  assert.match(style, /body\.dark-mode \.bg-white[^}]*background-color:\s*#1e293b\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-slate-900[^}]*color:\s*#f8fafc\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-slate-700[^}]*color:\s*#cbd5e1\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-emerald-950[^}]*color:\s*#6ee7b7\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-rose-950[^}]*color:\s*#fda4af\s*!important/s);
  assert.match(style, /body\.dark-mode \[class\*="border-slate-"\][^}]*border-color:\s*#334155\s*!important/s);
  assert.match(style, /body\.dark-mode input,[\s\S]*?background-color:\s*#0f172a\s*!important/);
  assert.match(style, /body\.dark-mode \.bg-slate-400\s*\{[^}]*background-color:\s*#475569\s*!important;[^}]*color:\s*#ffffff\s*!important/s);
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
  assert.match(style, /body\.dark-mode #exam-q-topic\s*\{[^}]*background-color:\s*#334155\s*!important;[^}]*color:\s*#93c5fd\s*!important/s);
});

test("homepage includes four usage steps and three simulation-mode controls", () => {
  assert.match(html, /Cara Menggunakan Portal Simulasi \(4 Langkah\)/);
  assert.match(html, /id="mode-btn-practice" onclick="setExamTimerMode\('practice'\)"/);
  assert.match(html, /id="practice-check-button"[\s\S]*?Kunci &amp; Cek Pembahasan/);
  assert.match(html, /id="practice-feedback"[^>]*aria-live="polite"/);
  assert.match(html, /Skor IRT \(200–1000\)/);
  assert.match(html, /id="result-ability-info"/);
});
