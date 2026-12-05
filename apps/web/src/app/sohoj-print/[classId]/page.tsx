import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  CLASS_LABEL, bn, chapterNo, classIds, getBook, getChapter, type Question,
} from '@/lib/sohoj/content';
import { ChapterReader } from '@/components/sohoj/ChapterReader';
import { ColumnCalc } from '@/components/sohoj/ColumnCalc';

/**
 * The whole math book of one class as one printable page: cover, contents,
 * every chapter's reading, a worksheet of its questions and the answers.
 * Printed to PDF by scripts/sohoj-print-pdf.mjs; never published (see layout).
 */
export const dynamicParams = false;

export const metadata: Metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return classIds().filter((id) => (getBook(id)?.chapters.length ?? 0) > 0).map((classId) => ({ classId }));
}

const LETTERS = ['ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ'];

function Ask({ q, n }: { q: Question; n: number }) {
  let body: React.ReactNode = null;
  switch (q.type) {
    case 'mcq':
      body = (
        <div className="sp-opts">
          {q.options.map((o, i) => <span key={i}>({LETTERS[i]}) {o}</span>)}
        </div>
      );
      break;
    case 'fill':
      body = <div>উত্তর:<span className="sp-blank" /></div>;
      break;
    case 'trueFalse':
      body = <div className="sp-tf"><b>সত্য</b><b>মিথ্যা</b> (ঠিকটায় দাগ দাও)</div>;
      break;
    case 'match': {
      const rights = q.pairs.map((p) => p.right).slice().reverse();
      body = (
        <div className="sp-mt2">
          {q.pairs.map((p, i) => [
            <span key={`l${i}`}>{bn(i + 1)}. {p.left}</span>,
            <span key={`r${i}`}>({LETTERS[i]}) {rights[i]}</span>,
          ])}
        </div>
      );
      break;
    }
    case 'short':
      body = <div className="sp-lines" />;
      break;
    default:
      body = null;
  }
  return (
    <div className="sp-q">
      <span className="sp-qn">{bn(n)}</span>
      <div className="sp-qb">
        <p>{q.text}</p>
        {body}
      </div>
    </div>
  );
}

function answerOf(q: Question): string {
  switch (q.type) {
    case 'mcq': return `(${LETTERS[q.correct]}) ${q.options[q.correct]}`;
    case 'fill': return q.answer;
    case 'trueFalse': return q.correct ? 'সত্য' : 'মিথ্যা';
    case 'match': {
      const rights = q.pairs.map((p) => p.right).slice().reverse();
      return q.pairs.map((p, i) => `${bn(i + 1)} → (${LETTERS[rights.indexOf(p.right)]})`).join(', ');
    }
    case 'short': return q.answer;
    default: return '';
  }
}

export default function PrintBook({ params }: { params: { classId: string } }) {
  // Only on a desk (next dev): the static build drops this route, and any other
  // build must not serve the paid book for free either.
  if (process.env.NODE_ENV !== 'development') notFound();
  const book = getBook(params.classId);
  if (!book) notFound();
  const label = CLASS_LABEL[params.classId] ?? params.classId;
  const chapters = book.chapters
    .map((c) => getChapter(params.classId, c.id))
    .filter((c): c is NonNullable<typeof c> => !!c);
  const color = book.coverColor ?? '#16A34A';

  return (
    <div className="sp-wrap">
      <div className="sp-wmark" aria-hidden="true"><span>Pickixo</span></div>

      <section className="sp-cover" style={{ background: color }}>
        <div className="sp-brand">সহজ প্রাথমিক</div>
        <h1>{label}</h1>
        <h2>{book.title}</h2>
        <p>প্রতিটি অধ্যায় সহজ করে বোঝানো, পরীক্ষার খাতায় লেখার নমুনা, অনুশীলনী আর উত্তরমালা।</p>
        <div className="sp-site">pickixo.com</div>
      </section>

      <section className="sp-toc">
        <h2>সূচিপত্র</h2>
        <ol className="sp-list">
          {chapters.map((ch) => (
            <li key={ch.chapterId}>
              <span className="sp-num">{chapterNo(ch.chapterId)}</span>
              <span>{ch.title}</span>
            </li>
          ))}
        </ol>
        <p className="sp-howto">
          প্রতিটি অধ্যায়ে আগে পাঠ, তারপর অনুশীলনী। অনুশীলনী নিজে করে তারপর অধ্যায়ের শেষে উত্তরমালা মিলিয়ে দেখো।
          পুরো ব্যাখ্যা, শুনে শেখা আর কুইজ: pickixo.com/সহজ-প্রাথমিক
        </p>
        <p className="sp-howto">
          এই কপি কেনা গ্রাহকের নিজের ও পরিবারের ব্যবহারের জন্য। কপি করে বিক্রি বা বিতরণ করা যাবে না। © Pickixo
        </p>
      </section>

      {chapters.map((ch) => (
        <div key={ch.chapterId}>
          <article className="sp-chap">
            <header className="sp-hero" style={{ background: color }}>
              <small>📖 {label} · {book.title} · অধ্যায় {chapterNo(ch.chapterId)}</small>
              <h1>{ch.title}</h1>
            </header>
            <ChapterReader chapter={ch} print />
          </article>

          {ch.questions.length ? (
            <section className="sp-ws">
              <h2>✏️ অনুশীলনী: অধ্যায় {chapterNo(ch.chapterId)}</h2>
              <p>{ch.title}। নিজে করো, তারপর উত্তরমালা দেখে মিলিয়ে নাও।</p>
              {ch.questions.map((q, i) => <Ask key={q.id} q={q} n={i + 1} />)}
            </section>
          ) : null}

          {ch.questions.length ? (
            <section className="sp-key">
              <h2>✅ উত্তরমালা: অধ্যায় {chapterNo(ch.chapterId)}</h2>
              <ol>
                {ch.questions.map((q, i) => (
                  <li key={q.id}>
                    <span className="sp-qn">{bn(i + 1)}</span>
                    <div>
                      <b>{answerOf(q)}</b>
                      <div className="sp-why">{q.explanation}</div>
                    </div>
                    <ColumnCalc c={q.column} />
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
        </div>
      ))}
    </div>
  );
}
