/**
 * সহজ প্রাথমিক — the exam-copy answer ("পরীক্ষার খাতায় যেভাবে লিখবে") as a
 * teacher marks it in the exercise book:
 *
 *         বাগানে আম ছিল  = ৮৬৫ টি
 *     (−) আম বিক্রি হলো  = ৪৩২  "
 *         ─────────────────────────
 *         বাগানে আম থাকল = ৪৩৩ টি
 *     উত্তর: ৪৩৩টি আম।
 *
 * "label = value" lines with the "=" signs and the numbers lined up, the sign
 * of the sum in front of its last row, a rule, then the result. No যাচাই.
 *
 * The rewritten answers live in src/data/sohoj-exam/<classId>.json, apart from
 * the chapter JSON that content-work exports, so a re-export does not wipe
 * them. Each entry repeats the problem it was written for and a fingerprint of
 * the exported answer it replaces, and is used only while both still match: if
 * content-work changes either, its own answer is shown instead of a stale one
 * (and npm run test:sohoj-exam says which entry to look at again).
 *
 * The same file can set rules for every other answer of the class (first line
 * "উত্তর:", no যাচাই line) and replace a few tips that teach the old way.
 *
 * This module has no imports, so its tests compile it on their own
 * (npm run test:sohoj-exam).
 */

export type Column = {
  op: '+' | '-' | '×' | '÷';
  rows: string[];
  result: string;
  carry?: string;
  borrow?: string[];
  remainder?: string;
};

/** A number with its unit, as in "৮৬৫টি" → { n: '৮৬৫', u: 'টি' } or "৫০ পয়সা". */
export type LedgerPart = { n: string; u: string };

export type LedgerRow = {
  /** Left of the label: "∴", or "(+)" / "(−)" on the last row of a sum. */
  pre?: string;
  /** The words left of "="; empty on a continuation row ("= ১২০ টাকা"). */
  label: string;
  /** Steps between label and value: "… = ৩টি = ৩ × ১০০০ = ৩০০০" → ["৩টি", "৩ × ১০০০"]. */
  mids: string[];
  /** Everything after the last "=". */
  value: string;
  /** The value as numbers and units, for the right-aligned column of a sum. */
  parts?: LedgerPart[];
};

export type Ledger = {
  /** Set for a sum or difference: rows, rule, `result`. Unset: aligned "label = value" lines. */
  op?: '+' | '-';
  rows: LedgerRow[];
  result?: LedgerRow;
};

/** An answer line as stored in src/data/sohoj-exam/<classId>.json. */
export type EntryLine =
  | string
  | { text?: string; speech?: string; column?: Column }
  | { ledger: { op?: '+' | '-'; rows: string[]; result?: string } };

export type ExamEntry = { problem: string; was?: string; lines: EntryLine[] };

/** For the answers of a class that have no entry of their own. */
export type ExamRules = {
  /** Replaces a first line "সমাধান:" (the exam copy opens with উত্তর:). */
  firstLine?: string;
  /** Leaves out lines that start with "যাচাই". */
  dropCheck?: boolean;
};

/** src/data/sohoj-exam/<classId>.json */
export type ClassOverlay = {
  rules?: ExamRules;
  exams?: Record<string, ExamEntry>;
  /** Tips and texts that teach the exam copy, keyed "chNN/bNN"; used only while the block still reads `was`. */
  texts?: Record<string, { was: string; text: string }>;
};

export type BuiltLine = { text: string; speech: string; column?: Column; ledger?: Ledger };

// --- reading numbers aloud -----------------------------------------------------

const UPTO_99 = [
  'শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়',
  'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ',
  'বিশ', 'একুশ', 'বাইশ', 'তেইশ', 'চব্বিশ', 'পঁচিশ', 'ছাব্বিশ', 'সাতাশ', 'আঠাশ', 'উনত্রিশ',
  'ত্রিশ', 'একত্রিশ', 'বত্রিশ', 'তেত্রিশ', 'চৌত্রিশ', 'পঁয়ত্রিশ', 'ছত্রিশ', 'সাঁইত্রিশ', 'আটত্রিশ', 'উনচল্লিশ',
  'চল্লিশ', 'একচল্লিশ', 'বিয়াল্লিশ', 'তেতাল্লিশ', 'চুয়াল্লিশ', 'পঁয়তাল্লিশ', 'ছেচল্লিশ', 'সাতচল্লিশ', 'আটচল্লিশ', 'উনপঞ্চাশ',
  'পঞ্চাশ', 'একান্ন', 'বাহান্ন', 'তিপ্পান্ন', 'চুয়ান্ন', 'পঞ্চান্ন', 'ছাপ্পান্ন', 'সাতান্ন', 'আটান্ন', 'উনষাট',
  'ষাট', 'একষট্টি', 'বাষট্টি', 'তেষট্টি', 'চৌষট্টি', 'পঁয়ষট্টি', 'ছেষট্টি', 'সাতষট্টি', 'আটষট্টি', 'উনসত্তর',
  'সত্তর', 'একাত্তর', 'বাহাত্তর', 'তিয়াত্তর', 'চুয়াত্তর', 'পঁচাত্তর', 'ছিয়াত্তর', 'সাতাত্তর', 'আটাত্তর', 'উনআশি',
  'আশি', 'একাশি', 'বিরাশি', 'তিরাশি', 'চুরাশি', 'পঁচাশি', 'ছিয়াশি', 'সাতাশি', 'আটাশি', 'উননব্বই',
  'নব্বই', 'একানব্বই', 'বিরানব্বই', 'তিরানব্বই', 'চুরানব্বই', 'পঁচানব্বই', 'ছিয়ানব্বই', 'সাতানব্বই', 'আটানব্বই', 'নিরানব্বই',
];

const ORDINAL: Record<string, string> = {
  '১': 'প্রথম', '২': 'দ্বিতীয়', '৩': 'তৃতীয়', '৪': 'চতুর্থ', '৫': 'পঞ্চম', '৬': 'ষষ্ঠ',
};

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const toInt = (s: string) => Number([...s].map((ch) => BN_DIGITS.indexOf(ch)).join(''));

/** 48654 → "আটচল্লিশ হাজার ছয় শত চুয়ান্ন" (কোটি, লক্ষ, হাজার, শত, as the book reads). */
export function numberWords(n: number): string {
  if (!Number.isInteger(n) || n < 0) return String(n);
  if (n < 100) return UPTO_99[n]!;
  const out: string[] = [];
  const crore = Math.floor(n / 10_000_000);
  let r = n % 10_000_000;
  const lakh = Math.floor(r / 100_000);
  r %= 100_000;
  const thousand = Math.floor(r / 1000);
  r %= 1000;
  const hundred = Math.floor(r / 100);
  r %= 100;
  if (crore) out.push(`${numberWords(crore)} কোটি`);
  if (lakh) out.push(`${UPTO_99[lakh]} লক্ষ`);
  if (thousand) out.push(`${UPTO_99[thousand]} হাজার`);
  if (hundred) out.push(`${UPTO_99[hundred]} শত`);
  if (r) out.push(UPTO_99[r]!);
  return out.join(' ');
}

/** What 🔊 says for a written line: numbers in words, signs as words. */
export function speakText(s: string): string {
  return s
    .replace(/‘=’/g, 'সমান চিহ্ন')
    // ৩/৫ → "পাঁচ ভাগের তিন ভাগ", but "৩/৫ অংশ" → "পাঁচ ভাগের তিন অংশ"; (২ + ৩)/৫ → "পাঁচ ভাগের দুই যোগ তিন ভাগ"
    .replace(/(\(([^()]+)\)|([০-৯]+))\/([০-৯]+)(\s*অংশ)?/g,
      (_, _n: string, expr: string | undefined, a: string | undefined, b: string, part: string | undefined) =>
        `${numberWords(toInt(b))} ভাগের ${expr ?? numberWords(toInt(a ?? ''))}${part ? ' অংশ' : ' ভাগ'}`)
    .replace(/([০-৯])(ম|য়|র্থ|ষ্ঠ)(?=\s|:|$)/g, (m, d: string) => ORDINAL[d] ?? m)
    .replace(/([০-৯]+):([০-৯]{2})/g, (_, h: string, m: string) =>
      `${numberWords(toInt(h))}টা${toInt(m) ? ` ${numberWords(toInt(m))} মিনিট` : ''}`)
    .replace(/([০-৯/]+)\s*([<>])\s*([০-৯/]+)/g, (_, a: string, op: string, b: string) =>
      `${a} ${op === '>' ? 'বড়' : 'ছোট'} ${b} এর চেয়ে`)
    .replace(/(^|[^০-৯])২টি/g, '$1দুটি')
    .replace(/(^|[^০-৯])২ জন/g, '$1দুজন')
    .replace(/[০-৯]+/g, (d) => numberWords(toInt(d)))
    .replace(/\(\+\)|\(−\)/g, (m) => (m === '(+)' ? ' যোগ ' : ' বিয়োগ '))
    .replace(/\s*=\s*/g, ' সমান ')
    .replace(/\s*\+\s*/g, ' যোগ ')
    .replace(/\s+[−–-]\s+/g, ' বিয়োগ ')
    .replace(/\s*×\s*/g, ' গুণ ')
    .replace(/\s*÷\s*/g, ' ভাগ ')
    .replace(/∴\s*/g, 'সুতরাং ')
    .replace(/[()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// --- parsing a ledger row ------------------------------------------------------

const PART = /([০-৯]+(?:\/[০-৯]+)?)\s*([^০-৯]*)/gu;

/** "৮৬ টাকা ৫০ পয়সা" → [{n:'৮৬',u:'টাকা'},{n:'৫০',u:'পয়সা'}]. Throws on anything else. */
export function splitValue(value: string): LedgerPart[] {
  const parts: LedgerPart[] = [];
  let seen = '';
  for (const m of value.matchAll(PART)) {
    parts.push({ n: m[1]!, u: m[2]!.trim() });
    seen += m[0];
  }
  if (!parts.length || seen.replace(/\s/g, '') !== value.replace(/\s/g, '')) {
    throw new Error(`a sum's value must be numbers with units, got "${value}"`);
  }
  return parts;
}

/** "∴ ৬টি খাতার দাম = (২০ × ৬) টাকা", "= ১২০ টাকা", "মিনার কাছে … = ৩টি = ৩ × ১০০০ = ৩০০০". */
export function parseRow(raw: string, sum: boolean): LedgerRow {
  let s = raw.trim();
  let pre: string | undefined;
  if (s.startsWith('∴')) {
    pre = '∴';
    s = s.slice(1).trim();
  }
  let label = '';
  let rest: string[];
  if (s.startsWith('=')) {
    rest = [s.slice(1).trim()];
  } else {
    const p = s.split(/\s+=\s+/);
    label = p[0]!.trim();
    rest = p.slice(1).map((x) => x.trim());
  }
  if (!rest.length || rest.some((x) => !x)) throw new Error(`a ledger row needs "label = value", got "${raw}"`);
  const row: LedgerRow = sum
    ? { label, mids: rest.slice(0, -1), value: rest[rest.length - 1]!, parts: splitValue(rest[rest.length - 1]!) }
    : { label, mids: [], value: rest.join(' = ') };
  if (pre) row.pre = pre;
  return row;
}

export function buildLedger(spec: { op?: '+' | '-'; rows: string[]; result?: string }): Ledger {
  const sum = spec.op === '+' || spec.op === '-';
  const rows = spec.rows.map((r) => parseRow(r, sum));
  if (!sum) {
    if (spec.result) throw new Error('a ledger with a result needs op "+" or "-"');
    return { rows };
  }
  if (rows.length < 2 || !spec.result) throw new Error('a sum needs at least two rows and a result');
  rows[rows.length - 1]!.pre = spec.op === '+' ? '(+)' : '(−)';
  return { op: spec.op, rows, result: parseRow(spec.result, true) };
}

function rowSpeech(r: LedgerRow): string {
  const left = [r.pre ?? '', r.label].filter(Boolean).join(' ');
  return speakText(`${left} = ${[...r.mids, r.value].join(' = ')}`);
}

export function ledgerSpeech(l: Ledger): string {
  return [...l.rows, ...(l.result ? [l.result] : [])].map(rowSpeech).join(' । ');
}

/** The answer lines of one entry, ready for ChapterReader and the quiz. */
export function buildExamLines(entry: ExamEntry): BuiltLine[] {
  return entry.lines.map((l): BuiltLine => {
    if (typeof l === 'string') return { text: l, speech: speakText(l) };
    if ('ledger' in l) {
      const ledger = buildLedger(l.ledger);
      return { text: '', speech: ledgerSpeech(ledger), ledger };
    }
    const out: BuiltLine = { text: l.text ?? '', speech: l.speech ?? speakText(l.text ?? '') };
    if (l.column) out.column = l.column;
    return out;
  });
}

/**
 * Fingerprint of an exported answer: FNV-1a (32 bit) over the JSON of its line texts.
 * Short, and the same in the overlay's generator, the loader and the tests.
 */
export function fingerprint(lines: { text: string }[]): string {
  const s = JSON.stringify(lines.map((l) => l.text));
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

/** An exported answer with the class rules applied; null when nothing changes. */
export function applyRules<L extends { text: string; speech?: string }>(lines: L[], rules: ExamRules): L[] | null {
  let out = rules.dropCheck ? lines.filter((l) => !l.text.startsWith('যাচাই')) : lines;
  const first = out[0];
  if (rules.firstLine && first && /^সমাধান:?$/.test(first.text.trim())) {
    out = [{ ...first, text: rules.firstLine, speech: speakText(rules.firstLine) }, ...out.slice(1)];
  }
  return out === lines ? null : out;
}
