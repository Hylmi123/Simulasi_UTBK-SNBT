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
  assert.match(style, /\.hidden\s*\{\s*display:\s*none\s*!important;\s*\}\s*$/);
});

test("secondary screens, conditional banners, and overlays start hidden", () => {
  for (const id of ["screen-week-select", "screen-materi", "screen-exam", "screen-result"]) {
    assert.ok(classForId(id).split(/\s+/).includes("hidden"), `${id} must be hidden initially`);
  }
  for (const id of ["resume-session-banner", "challenge-banner", "home-challenge-banner"]) {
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
});

test("dark theme defines the requested high-contrast palette and readable controls", () => {
  const style = html.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "";
  assert.match(style, /body\.dark-mode\s*\{[^}]*background-color:\s*#0f172a/s);
  assert.match(style, /body\.dark-mode \.bg-white[^}]*background-color:\s*#1e293b\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-slate-900[^}]*color:\s*#f8fafc\s*!important/s);
  assert.match(style, /body\.dark-mode \.text-slate-700[^}]*color:\s*#cbd5e1\s*!important/s);
  assert.match(style, /body\.dark-mode \[class\*="border-slate-"\][^}]*border-color:\s*#334155\s*!important/s);
  assert.match(style, /body\.dark-mode input,[\s\S]*?background-color:\s*#0f172a\s*!important/);
  assert.match(style, /body\.dark-mode \.bg-slate-400\s*\{[^}]*background-color:\s*#475569\s*!important;[^}]*color:\s*#ffffff\s*!important/s);
});

test("bookmark and result-filter counters have no leading space before zero", () => {
  assert.doesNotMatch(html, /\(\s+0\s*\)/);
});
