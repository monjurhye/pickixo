import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata, breadcrumbSchema, jsonLd } from '@/lib/seo';
import {
  BASE, CLASS_LABEL, chapterNo, chapterPath, classIds, classPath, getBook, getChapter,
} from '@/lib/sohoj/content';
import { ChapterReader } from '@/components/sohoj/ChapterReader';
import { Quiz } from '@/components/sohoj/Quiz';
import { PrintOffer } from '@/components/sohoj/PrintOffer';
import { ExamSuggestions } from '@/components/sohoj/ExamSuggestions';

/* Plain <a> links: Next 14 client navigation fails on non-ASCII paths
   ("Next-Url" header must be ISO-8859-1) and falls back to a full load anyway. */
export const dynamicParams = false;

type P = { params: { classId: string; chapterId: string } };

export function generateStaticParams() {
  return classIds().flatMap((classId) =>
    (getBook(classId)?.chapters ?? []).map((ch) => ({ classId, chapterId: ch.id })));
}

export function generateMetadata({ params }: P): Metadata {
  const ch = getChapter(params.classId, params.chapterId);
  const label = CLASS_LABEL[params.classId] ?? params.classId;
  const title = ch?.title ?? '';
  return buildMetadata({
    title: `${title} – ${label}র গণিত, অধ্যায় ${chapterNo(params.chapterId)} | সহজ প্রাথমিক`,
    description: `${label}র গণিত, অধ্যায় ${chapterNo(params.chapterId)}: ${title}। সহজ ব্যাখ্যা, `
      + 'পরীক্ষার খাতায় লেখার নমুনা, ধাপে ধাপে সমাধান ও কুইজ।',
    path: encodeURI(chapterPath(params.classId, params.chapterId)),
  });
}

export default function ChapterPage({ params }: P) {
  const chapter = getChapter(params.classId, params.chapterId);
  const book = getBook(params.classId);
  if (!chapter || !book) notFound();
  const label = CLASS_LABEL[params.classId] ?? params.classId;
  const idx = book.chapters.findIndex((c) => c.id === params.chapterId);
  const prev = idx > 0 ? book.chapters[idx - 1] : null;
  const next = idx >= 0 && idx < book.chapters.length - 1 ? book.chapters[idx + 1] : null;

  return (
    <div className="sp-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: jsonLd(breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'সহজ প্রাথমিক', path: encodeURI(BASE) },
          { name: `${label}র গণিত`, path: encodeURI(classPath(params.classId)) },
          { name: chapter.title, path: encodeURI(chapterPath(params.classId, params.chapterId)) },
        ])),
      }} />
      <nav className="sp-crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a> › <a href={BASE}>সহজ প্রাথমিক</a> ›{' '}
        <a href={classPath(params.classId)}>{label}</a> › <span>অধ্যায় {chapterNo(params.chapterId)}</span>
      </nav>
      <header className="sp-hero" style={book.coverColor ? { background: book.coverColor } : undefined}>
        <small>{label} · {book.title} · অধ্যায় {chapterNo(params.chapterId)}</small>
        <h1>{chapter.title}</h1>
        <nav className="sp-tabs" aria-label="অধ্যায়ের অংশ">
          <a href="#porhi" className="on">📖 পড়ি</a>
          <a href="#quiz">✏️ কুইজ</a>
          {chapter.suggestions ? <a href="#suggestion">📌 সাজেশন</a> : null}
        </nav>
      </header>

      <section id="porhi" aria-label="পাঠ">
        <ChapterReader chapter={chapter} />
      </section>

      <section id="quiz" aria-label="কুইজ">
        <h2 className="sp-h2">✏️ কুইজ: নিজে যাচাই করো</h2>
        <Quiz questions={chapter.questions} title={chapter.title} />
      </section>

      {chapter.suggestions ? <ExamSuggestions s={chapter.suggestions} /> : null}

      <PrintOffer classId={params.classId} />

      <nav className="sp-pager" aria-label="অন্য অধ্যায়">
        {prev ? <a href={chapterPath(params.classId, prev.id)}>← {prev.title}</a> : <span />}
        {next ? <a className="sp-next" href={chapterPath(params.classId, next.id)}>{next.title} →</a> : <span />}
      </nav>
    </div>
  );
}
