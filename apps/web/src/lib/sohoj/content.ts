import 'server-only';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * সহজ প্রাথমিক — content loader.
 *
 * The chapter JSON is exported from the content project by
 * `tools/export_web.py` (Primary Preparation/content-work) into
 * src/data/sohoj/<classId>/. It is read from disk at build time, so each
 * chapter's text lands in its own static page and is never bundled into
 * client JavaScript. Only the quiz questions of the open chapter go to the
 * browser, as props.
 *
 * Format: content-work/schema.md (v1). Internal fields (reviewNotes, verify,
 * imagePrompt) are stripped by the exporter.
 */

/** URL base of the whole section. Bangla on purpose; encode it wherever a raw URL is needed. */
export const BASE = '/সহজ-প্রাথমিক';
export const BOOK_ID = 'math';

const DATA = join(process.cwd(), 'src', 'data', 'sohoj');

export type Column = {
  op: '+' | '-' | '×' | '÷';
  rows: string[];
  result: string;
  carry?: string;
  borrow?: string[];
  remainder?: string;
};
export type LedgerRow = { label: string; work?: string; value: string; unit?: string; values?: string[] };
export type Ledger = { op: '+' | '-'; rows: LedgerRow[]; total: LedgerRow; carry?: string;
  cols?: string[]; base?: number | number[] };
export type Line = { text: string; speech?: string; column?: Column; ledger?: Ledger };
export type Exam = { lines: Line[] };

export type Block =
  | { id: string; type: 'heading' | 'text' | 'tip'; text: string; speech?: string; audio?: boolean }
  | { id: string; type: 'wordMeaning'; text?: string; speech?: string; audio?: boolean;
      items: { word: string; meaning: string; speech?: string }[] }
  | { id: string; type: 'example'; text?: string; speech?: string; audio?: boolean;
      problem: string; problemSpeech?: string; steps: Line[]; answer: string;
      answerSpeech?: string; exam?: Exam }
  | { id: string; type: 'image'; text?: string; speech?: string; audio?: boolean;
      file: string; alt: string };

type QBase = { id: string; difficulty: number; text: string; speech?: string;
  explanation: string; explanationSpeech?: string; column?: Column };
export type Question =
  | (QBase & { type: 'mcq'; options: string[]; correct: number })
  | (QBase & { type: 'fill'; answer: string; accept?: string[] })
  | (QBase & { type: 'trueFalse'; correct: boolean })
  | (QBase & { type: 'match'; pairs: { left: string; right: string }[] })
  | (QBase & { type: 'short'; answer: string; exam?: Exam });

export type ExamKey = 'primaryTeacher' | 'bcs' | 'bank' | 'govtJob' | 'admission';
export type Suggestions = {
  school: { text: string; speech?: string; marks?: string }[];
  beyond: { exam: ExamKey; chance: 'high' | 'medium'; why: string; topics: string[];
    questions: { text: string; answer: string; solution?: string[] }[] }[];
};

export type Chapter = {
  classId: string; bookId: string; chapterId: string; title: string;
  blocks: Block[]; questions: Question[]; suggestions?: Suggestions;
};
export type ChapterRef = { id: string; title: string };
export type ClassManifest = {
  classId: string; title: string;
  books: { id: string; title: string; coverColor?: string; chapters: ChapterRef[] }[];
};

export function classIds(): string[] {
  if (!existsSync(DATA)) return [];
  return readdirSync(DATA).filter((d) => /^class-\d$/.test(d)).sort();
}

export function getManifest(classId: string): ClassManifest | null {
  const f = join(DATA, classId, 'manifest.json');
  if (!/^class-\d$/.test(classId) || !existsSync(f)) return null;
  return JSON.parse(readFileSync(f, 'utf8')) as ClassManifest;
}

export function getBook(classId: string) {
  return getManifest(classId)?.books.find((b) => b.id === BOOK_ID) ?? null;
}

export function getChapter(classId: string, chapterId: string): Chapter | null {
  if (!/^ch\d{2}$/.test(chapterId)) return null;
  const f = join(DATA, classId, BOOK_ID, `${chapterId}.json`);
  if (!existsSync(f)) return null;
  return JSON.parse(readFileSync(f, 'utf8')) as Chapter;
}

export const bn = (s: string | number) =>
  String(s).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'.charAt(+d));

export const CLASS_LABEL: Record<string, string> = {
  'class-1': '১ম শ্রেণি', 'class-2': '২য় শ্রেণি', 'class-3': '৩য় শ্রেণি',
  'class-4': '৪র্থ শ্রেণি', 'class-5': '৫ম শ্রেণি',
};

export const chapterNo = (chapterId: string) => bn(parseInt(chapterId.slice(2), 10));

/** Path helpers. Pass the result through encodeURI only where a raw URL string is required. */
export const classPath = (classId: string) => `${BASE}/${classId}/${BOOK_ID}`;
export const chapterPath = (classId: string, chapterId: string) =>
  `${classPath(classId)}/${chapterId}`;

/** The paid print copy (whole book of a class, one PDF) on /shop. Price lives in src/data/products.json. */
export const printShopPath = (classId: string) => `/shop/sohoj-prathomik-${classId}-${BOOK_ID}`;
