/**
 * Checks for the rewritten exam-copy answers in src/data/sohoj-exam/<classId>.json.
 *
 *   cd apps/web
 *   npm run test:sohoj-exam
 *
 * A child copies these answers into an exam script, so every number has to be
 * right. For every entry this recomputes, from the written lines alone:
 *   - each sum or difference under a rule, with টাকা/পয়সা, কিলোমিটার/মিটার,
 *     কিলোগ্রাম/গ্রাম and ঘণ্টা/মিনিট carried, and fractions;
 *   - each "= …" continuation against the line it continues ("(২০ × ৬) টাকা" → "১২০ টাকা"),
 *     including quotient and remainder;
 *   - each middle step of a ledger row ("৩টি = ৩ × ১০০০ = ৩০০০");
 *   - each column drawing;
 * and that the closing "উত্তর:" line carries the last result, that the entry's
 * problem and the exported answer it replaces still match the chapter (otherwise
 * the page quietly shows the exported answer), that after the class rules no
 * exam box opens with "সমাধান:" or keeps a যাচাই line, that each rewritten tip
 * still finds the text it replaces, and that 🔊 gets no digits.
 */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';

const require = createRequire(import.meta.url);
const compiled = process.argv[2];
if (!compiled) {
  console.error('usage: node check.mjs <compiled examFormat.js>');
  process.exit(1);
}
const { applyRules, buildExamLines, fingerprint, speakText, splitValue } = require(path.resolve(compiled));

const WEB = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..', '..');
const DATA = path.join(WEB, 'src', 'data', 'sohoj');
const EXAMS = path.join(WEB, 'src', 'data', 'sohoj-exam');

const BN = '০১২৩৪৫৬৭৮৯';
const ascii = (s) => s.replace(/[০-৯]/g, (d) => String(BN.indexOf(d)));
const num = (s) => {
  const [a, b] = ascii(s).split('/');
  return b === undefined ? Number(a) : Number(a) / Number(b);
};
const near = (a, b) => Math.abs(a - b) < 1e-9;

/** Unit → [family, size in the family's smallest unit]. */
const UNITS = {
  'টাকা': ['money', 100], 'পয়সা': ['money', 1],
  'কিলোমিটার': ['length', 1000], 'মিটার': ['length', 1],
  'কিলোগ্রাম': ['mass', 1000], 'কেজি': ['mass', 1000], 'গ্রাম': ['mass', 1],
  'ঘণ্টা': ['time', 60], 'মিনিট': ['time', 1],
};
const unitOf = (u) => UNITS[u.normalize('NFC')] ?? null;

/** A sum's value, e.g. "৮৬ টাকা ৫০ পয়সা" → 8650 (in পয়সা), "৮৬৫টি" → 865, "৩/৫ অংশ" → 0.6. */
function amount(parts, where) {
  let total = 0;
  let family = null;
  for (const p of parts) {
    const u = unitOf(p.u);
    if (!u) {
      assert.equal(parts.length, 1, `${where}: no conversion for unit "${p.u}"`);
      return num(p.n);
    }
    assert.ok(!family || family === u[0], `${where}: mixed units in one value`);
    family = u[0];
    total += num(p.n) * u[1];
  }
  return total;
}

/** "(২০ × ৬) টাকা" → { v: 120, unit: 'টাকা' }; "৫ কিলোমিটার ৫০ মিটার" → { v: 5050, unit: 'মিটার' }. */
function evaluate(value, where) {
  try {
    const parts = splitValue(value);
    if (parts.length > 1) {
      const smallest = parts[parts.length - 1].u;
      return { v: amount(parts, where), unit: smallest, base: true };
    }
    const u = unitOf(parts[0].u);
    return u ? { v: num(parts[0].n) * u[1], unit: parts[0].u, base: true } : { v: num(parts[0].n), unit: parts[0].u };
  } catch {
    // an expression followed by a unit
  }
  const expr = ascii(value).replace(/[−–]/g, '-').replace(/×/g, '*').replace(/÷/g, '/');
  const math = expr.match(/^[\d\s+\-*/().]+/);
  assert.ok(math && /\d/.test(math[0]), `${where}: cannot read "${value}"`);
  const unit = expr.slice(math[0].length).trim();
  const v = Function(`"use strict"; return (${math[0]});`)();
  const u = unitOf(unit);
  return u ? { v: v * u[1], unit, base: true } : { v, unit };
}

/** Checks one ledger; returns the last value it states (for the উত্তর line). */
function checkLedger(l, where) {
  if (l.op) {
    for (const r of [...l.rows, l.result]) {
      for (const m of r.mids) {
        if (/[+\-−–×÷]/.test(m)) {
          const got = evaluate(m, `${where} "${m}"`).v;
          assert.ok(near(got, num(r.parts[0].n)), `${where}: "${m}" is ${got}, the row says ${r.value}`);
        }
      }
    }
    const vals = l.rows.map((r) => amount(r.parts, where));
    const want = l.op === '+' ? vals.reduce((a, b) => a + b) : vals.slice(1).reduce((a, b) => a - b, vals[0]);
    const got = amount(l.result.parts, where);
    assert.ok(near(got, want), `${where}: ${l.rows.map((r) => r.value).join(l.op === '+' ? ' + ' : ' − ')} is not ${l.result.value}`);
    return l.result.value;
  }
  let last = '';
  l.rows.forEach((r, i) => {
    const next = l.rows[i + 1];
    last = r.value;
    if (!next || next.label) return;
    const here = `${where} "${r.value}" → "${next.value}"`;
    if (/অবশিষ্ট|ভাগশেষ/.test(next.value)) {
      const m = ascii(r.value).match(/\((\d+)\s*÷\s*(\d+)\)/);
      assert.ok(m, `${here}: a remainder needs "(a ÷ b)" before it`);
      const [q, rem] = (ascii(next.value).match(/\d+/g) ?? []).map(Number);
      assert.equal(q, Math.floor(Number(m[1]) / Number(m[2])), `${here}: quotient`);
      assert.equal(rem, Number(m[1]) % Number(m[2]), `${here}: remainder`);
      return;
    }
    const a = evaluate(r.value, here);
    const b = evaluate(next.value, here);
    assert.ok(near(a.v, b.v), `${here}: ${a.v} ≠ ${b.v}`);
    if (!a.base || !b.base) assert.equal(a.unit, b.unit, `${here}: unit changes`);
  });
  return last;
}

function checkColumn(c, where) {
  const n = c.rows.map(num);
  const want = { '+': () => n.reduce((a, b) => a + b), '-': () => n.slice(1).reduce((a, b) => a - b, n[0]),
    '×': () => n.reduce((a, b) => a * b), '÷': () => Math.floor(n[0] / n[1]) }[c.op]();
  assert.equal(num(c.result), want, `${where}: column ${c.rows.join(` ${c.op} `)} ≠ ${c.result}`);
}

let entries = 0;
let ledgers = 0;
for (const file of readdirSync(EXAMS).filter((f) => /^class-\d\.json$/.test(f))) {
  const classId = file.replace(/\.json$/, '');
  const overlay = JSON.parse(readFileSync(path.join(EXAMS, file), 'utf8'));
  const exams = overlay.exams ?? {};
  const chapters = new Map();
  const dir = path.join(DATA, classId, 'math');
  for (const f of readdirSync(dir).filter((x) => /^ch\d{2}\.json$/.test(x))) {
    const ch = JSON.parse(readFileSync(path.join(dir, f), 'utf8'));
    chapters.set(ch.chapterId, ch);
  }
  const replaced = new Set();
  for (const [key, entry] of Object.entries(exams)) {
    const where = `${classId} ${key}`;
    const [chapterId, id] = key.split('/');
    const ch = chapters.get(chapterId);
    assert.ok(ch, `${where}: no chapter ${chapterId}`);
    const item = ch.blocks.find((b) => b.id === id && b.type === 'example')
      ?? ch.questions.find((q) => q.id === id && q.type === 'short');
    assert.ok(item, `${where}: no example or short question ${id}`);
    assert.equal(entry.problem, item.problem ?? item.text,
      `${where}: the chapter's problem has changed; rewrite this answer for the new problem`);
    assert.equal(entry.was, fingerprint(item.exam?.lines ?? []),
      `${where}: the exported answer has changed since this was written; check it, then update "was"`);
    replaced.add(key);

    const lines = buildExamLines(entry);
    let last = '';
    for (const [i, l] of lines.entries()) {
      const at = `${where} line ${i + 1}`;
      assert.ok(!l.text.startsWith('যাচাই'), `${at}: যাচাই is not written in the exam copy`);
      assert.ok(!/[০-৯]/.test(l.speech), `${at}: digits left in what 🔊 reads: ${l.speech}`);
      if (l.ledger) {
        last = checkLedger(l.ledger, at);
        ledgers += 1;
      }
      if (l.column) checkColumn(l.column, at);
      // a worked line after the ledger ("১১৫ পয়সা = … = ১ টাকা ১৫ পয়সা") states the result anew
      if (last && !l.ledger && l.text.includes(' = ') && !l.text.startsWith('উত্তর')) last = l.text.split(' = ').pop();
    }
    const answer = lines[lines.length - 1].text;
    assert.ok(answer.startsWith('উত্তর:'), `${where}: the last line must be the উত্তর`);
    if (last) {
      const n = (last.match(/[০-৯]+(?:\/[০-৯]+)?/) ?? [])[0];
      assert.ok(n && answer.includes(n), `${where}: the উত্তর line does not carry the result ${last}`);
    }
    entries += 1;
  }
  // Every other exam box, as the class rules leave it.
  for (const ch of chapters.values()) {
    const items = [...ch.blocks.filter((b) => b.type === 'example'), ...ch.questions.filter((q) => q.type === 'short')];
    for (const it of items) {
      const key = `${ch.chapterId}/${it.id}`;
      if (replaced.has(key) || !it.exam) continue;
      const lines = (overlay.rules && applyRules(it.exam.lines, overlay.rules)) || it.exam.lines;
      for (const l of lines) {
        assert.ok(!l.text.startsWith('যাচাই'), `${classId} ${key}: যাচাই left in the exam box`);
      }
      if (overlay.rules?.firstLine) {
        assert.ok(!/^সমাধান:?$/.test(lines[0].text.trim()), `${classId} ${key}: still opens with সমাধান`);
      }
    }
  }
  for (const [key, t] of Object.entries(overlay.texts ?? {})) {
    const [chapterId, id] = key.split('/');
    const b = chapters.get(chapterId)?.blocks.find((x) => x.id === id);
    assert.ok(b, `${classId} ${key}: no such block`);
    assert.equal(t.was, b.text, `${classId} ${key}: the tip has changed in the export; rewrite it again`);
    assert.ok(!/[০-৯]/.test(speakText(t.text)), `${classId} ${key}: digits left in what 🔊 reads`);
  }
}
console.log(`sohoj-exam: ${entries} answers, ${ledgers} ledgers checked`);
