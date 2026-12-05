import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata, breadcrumbSchema, jsonLd } from '@/lib/seo';
import {
  BASE, CLASS_LABEL, chapterNo, chapterPath, classIds, classPath, getBook,
} from '@/lib/sohoj/content';
import { PrintOffer } from '@/components/sohoj/PrintOffer';

/* Plain <a> links: Next 14 client navigation fails on non-ASCII paths
   ("Next-Url" header must be ISO-8859-1) and falls back to a full load anyway. */
export const dynamicParams = false;

export function generateStaticParams() {
  return classIds().filter((id) => (getBook(id)?.chapters.length ?? 0) > 0).map((classId) => ({ classId }));
}

export function generateMetadata({ params }: { params: { classId: string } }): Metadata {
  const label = CLASS_LABEL[params.classId] ?? params.classId;
  return buildMetadata({
    title: `${label}র গণিত – সব অধ্যায় সহজ করে | সহজ প্রাথমিক`,
    description: `${label}র প্রাথমিক গণিত বইয়ের সব অধ্যায়: সহজ ব্যাখ্যা, পরীক্ষার খাতায় লেখার নমুনা, শুনে শেখা ও কুইজ।`,
    path: encodeURI(classPath(params.classId)),
  });
}

export default function ClassMathPage({ params }: { params: { classId: string } }) {
  const book = getBook(params.classId);
  if (!book) notFound();
  const label = CLASS_LABEL[params.classId] ?? params.classId;

  return (
    <div className="sp-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: jsonLd(breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'সহজ প্রাথমিক', path: encodeURI(BASE) },
          { name: `${label}র গণিত`, path: encodeURI(classPath(params.classId)) },
        ])),
      }} />
      <nav className="sp-crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a> › <a href={BASE}>সহজ প্রাথমিক</a> › <span>{label}</span>
      </nav>
      <header className="sp-hero" style={book.coverColor ? { background: book.coverColor } : undefined}>
        <small>{label}</small>
        <h1>{book.title}</h1>
        <p>অধ্যায় বেছে নাও। প্রতিটি অধ্যায়ে পড়া, শোনা আর শেষে কুইজ আছে।</p>
      </header>
      <PrintOffer classId={params.classId} />
      <ol className="sp-list">
        {book.chapters.map((ch) => (
          <li key={ch.id}>
            <a href={chapterPath(params.classId, ch.id)}>
              <span className="sp-num">{chapterNo(ch.id)}</span>
              <span>{ch.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
