// Capacity check for news-image-20261205 — run BEFORE writing the renderer.
// Loads the real font atlas + stories.json, wraps every text box at its
// planned font/size/width, and reports lines needed vs lines available.
// The rule: if a box does not fit, change the LAYOUT or trim WORDS —
// never shrink the font or pack the leading. Exit 1 on any overflow.
import { readFileSync } from 'node:fs';

const ATLAS = JSON.parse(readFileSync(new URL('../font-atlas.json', import.meta.url), 'utf8'));
const DATA = JSON.parse(readFileSync(new URL('../stories.json', import.meta.url), 'utf8'));
const MASTER = ATLAS.master;

function glyphs(variant) { return ATLAS.glyphs[variant]; }
function textWidth(str, size, bold, font = 'sans') {
  const g = glyphs(bold ? (font === 'serif' ? 'serifBold' : 'sansBold') : (font === 'serif' ? 'serifBold' : 'sans'));
  let w = 0;
  for (const ch of str) {
    const gl = g[ch];
    if (!gl) throw new Error(`missing glyph ${JSON.stringify(ch)} in ${font}${bold ? 'B' : ''}`);
    w += gl[0];
  }
  return (w * size) / MASTER;
}
function wrapText(str, maxW, size, bold, font = 'sans') {
  const words = str.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const cand = cur ? cur + ' ' + w : w;
    if (textWidth(cand, size, bold, font) <= maxW || !cur) cur = cand;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

let fails = 0;
function check(box, str, size, bold, font, maxW, maxLines, note = '') {
  const lines = wrapText(str, maxW, size, bold, font);
  const worst = Math.max(...lines.map((l) => textWidth(l, size, bold, font)));
  const cpl = Math.max(...lines.map((l) => l.length));
  const ok = lines.length <= maxLines;
  if (!ok) fails++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${box.padEnd(26)} ${font}${bold ? 'B' : ''} ${String(size).padStart(5)}px w=${String(maxW).padStart(4)} lines=${lines.length}/${maxLines} maxChars/line=${cpl} worstW=${worst.toFixed(1)} ${note} :: ${JSON.stringify(str.slice(0, 60))}`);
  if (!ok) for (const l of lines) console.log(`        | ${l} (${textWidth(l, size, bold, font).toFixed(1)}px)`);
  return lines;
}

// ---- masthead (title is 38px by choice: at 40px the 25-char date is
// 688px wide, 8px over the 680px box; 38px keeps the same weight) ----
check('masthead.title', DATA.masthead.title, 38, false, 'serif', 680, 1);
check('masthead.kicker', DATA.masthead.kicker, 9.5, false, 'sans', 680, 1);
check('masthead.rightBig', DATA.masthead.rightBig, 19, true, 'serif', 320, 1);
check('masthead.rightMid', DATA.masthead.rightMid, 9, false, 'sans', 320, 1);
check('masthead.rightSmall', DATA.masthead.rightSmall, 9, false, 'sans', 320, 1);

// ---- ticker (timeline): 2 explicit lines at 11px bold in a 34px
// strip (layout change: the 6-item timeline needs ~1420px at 13px, so
// the strip grew from 26px to 34px instead of shrinking the font).
// The lines are pre-split in stories.json so the break falls between
// items, never inside one ("Abu Dhabi quali" used to split).
DATA.ticker.forEach((ln, i) => check(`ticker[${i}]`, ln, 11, true, 'sans', 1000, 1));

// ---- numbers strip (6 boxes, bw 168) ----
const bw = 1008 / 6;
DATA.numbers.forEach((n, i) => {
  if (n.top) check(`strip[${i}].top`, n.top, 6.5, true, 'sans', bw - 14, 1);
  check(`strip[${i}].value`, n.value, 15, true, 'serif', bw - 14, 1);
  check(`strip[${i}].label`, n.label, 7, false, 'sans', bw - 24, 2);
});

// ---- leads ----
for (const c of DATA.leads) {
  check(`lead${c.n}.kicker`, c.kicker, 9.5, true, 'sans', 318, 1);
  check(`lead${c.n}.headline`, c.headline, 14.5, true, 'serif', 318, 2);
  check(`lead${c.n}.summary`, c.summary, 8.5, false, 'sans', 318, 3);
  check(`lead${c.n}.why`, c.why, 7.5, false, 'sans', 300, 2);
  check(`lead${c.n}.source`, c.source, 7.5, false, 'sans', 228, 1);
  check(`lead${c.n}.chip`, c.chip, 8, true, 'sans', 200, 1);
}

// ---- smalls ----
for (const c of DATA.cards) {
  check(`card${c.n}.kicker`, c.kicker, 8, true, 'sans', 234, 1);
  check(`card${c.n}.headline`, c.headline, 9.5, true, 'serif', 234, 2);
  check(`card${c.n}.summary`, c.summary, 7, false, 'sans', 234, 3);
  check(`card${c.n}.source`, c.source, 7, false, 'sans', 160, 1);
  check(`card${c.n}.chip`, c.chip, 7, true, 'sans', 160, 1);
}

// ---- map title / note ----
check('map.title', 'WHERE IT HAPPENED · PINS 1-11', 10, true, 'sans', 368, 1);
check('map.note', DATA.mapNote, 7.5, false, 'sans', 368, 1);

// ---- briefs (2 cols of 8, colW 284, gutter 30, number ~14px + 4) ----
// Gutter 30px (was 12): user 6 Dec 01:32 WIB — columns too close.
const colW = (618 - 20 - 30) / 2;
const cols = [DATA.briefs.slice(0, 8), DATA.briefs.slice(8)];
cols.forEach((col, ci) => {
  let totalLines = 0;
  col.forEach((b) => {
    const numW = textWidth(String(b.n) + ' ', 7, true);
    const avail = colW - numW - 4;
    const lines = wrapText(b.text, avail, 7, false);
    totalLines += lines.length;
    const ok = lines.length <= 3;
    if (!ok) fails++;
    console.log(`${ok ? 'OK  ' : 'FAIL'} brief${String(b.n).padStart(2)} col${ci} sans 7px avail=${avail.toFixed(0)} lines=${lines.length}/3 :: ${JSON.stringify(b.text.slice(0, 55))}`);
    if (!ok) for (const l of lines) console.log(`        | ${l}`);
  });
  // panel budget: header 28 + footnote 12, height 232 -> briefs budget 192px.
  // Gap between brief rows is 4.5px (was 1.25): user 6 Dec 01:43 WIB,
  // brief rows still look cramped — ruled lines like in a book need
  // real air (7 gaps x 4.5 = 31.5px; the gap is NOT added after the
  // last brief). The 7 thin rules sit in those gaps, 1px each.
  const px = totalLines * 9.5 + 7 * 4.5;
  const ok = px <= 192;
  if (!ok) fails++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} briefs col${ci} total ${totalLines} lines = ${px.toFixed(1)}px / 192px`);
});
check('briefs.title', 'ALSO ON SATURDAY 5 DECEMBER · 16 MORE', 10, true, 'sans', 598, 1);
check('briefs.footnote', DATA.footnote, 7.5, false, 'sans', 598, 1);

// ---- date check (body, 2 lines) + legend ----
const dcBody = DATA.datecheck.replace(/^DATE CHECK · /, '');
check('datecheck.body', dcBody, 8.5, false, 'sans', 992, 2);
let total = 0;
for (const item of DATA.legend) total += textWidth(item.tag, 8.5, true) + 4 + textWidth(item.def, 8.5) + 14;
console.log(`${total <= 1008 ? 'OK  ' : 'FAIL'} legend total width ${total.toFixed(1)}px / 1008px`);

console.log(fails === 0 ? '\nCAPACITY: ALL BOXES FIT' : `\nCAPACITY: ${fails} OVERFLOW(S) — trim words or change layout, never the font`);
process.exit(fails === 0 ? 0 : 1);
