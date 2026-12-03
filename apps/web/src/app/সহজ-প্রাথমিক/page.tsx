import type { Metadata } from 'next';
import { buildMetadata, breadcrumbSchema, jsonLd } from '@/lib/seo';
import { BASE, CLASS_LABEL, bn, classIds, classPath, getBook } from '@/lib/sohoj/content';

const TITLE = 'সহজ প্রাথমিক – ১ম থেকে ৫ম শ্রেণির গণিত, সহজ করে';
const DESCRIPTION =
  '১ম থেকে ৫ম শ্রেণির প্রাথমিক গণিত বইয়ের প্রতিটি অধ্যায় শিক্ষকের মতো সহজ ভাষায় বোঝানো, '
  + 'পরীক্ষার খাতায় কীভাবে লিখতে হয় তার নমুনা, শুনে শেখা আর কুইজ। বিনামূল্যে।';

/* Plain <a> links: Next 14 client navigation fails on non-ASCII paths
   ("Next-Url" header must be ISO-8859-1) and falls back to a full load anyway. */
export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: encodeURI(BASE) });

export default function SohojHome() {
  const classes = classIds()
    .map((id) => ({ id, book: getBook(id) }))
    .filter((c) => c.book && c.book.chapters.length > 0);

  return (
    <div className="sp-wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: jsonLd(breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'সহজ প্রাথমিক', path: encodeURI(BASE) },
        ])),
      }} />
      <nav className="sp-crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a> › <span>সহজ প্রাথমিক</span>
      </nav>
      <header className="sp-hero">
        <small>প্রাথমিক গণিত · জাতীয় শিক্ষাক্রম অনুসারে</small>
        <h1>সহজ প্রাথমিক</h1>
        <p>প্রতিটি অধ্যায় শিক্ষকের মতো সহজ করে বোঝানো। প্রথমে দেখো পরীক্ষার খাতায় কীভাবে লিখবে,
          তারপর বুঝে নাও কীভাবে হলো। 🔊 চাপলে শুনতেও পারবে, শেষে কুইজ।</p>
      </header>

      <h2 className="sp-h2">শ্রেণি বেছে নাও</h2>
      <div className="sp-grid">
        {classes.map(({ id, book }) => (
          <a key={id} href={classPath(id)} className="sp-tile">
            <b>{CLASS_LABEL[id] ?? id}</b>
            <span>{book!.title} · {bn(book!.chapters.length)}টি অধ্যায়</span>
          </a>
        ))}
      </div>

      <p className="sp-note">
        এটি পাঠ্যবইয়ের কপি নয়। বই অনুসরণ করে নিজেদের ভাষায় লেখা সহায়ক পাঠ। মূল পাঠ্যবই পাওয়া যাবে{' '}
        <a href="https://nctb.gov.bd" rel="noopener" target="_blank">জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ডের ওয়েবসাইটে</a>।
      </p>
    </div>
  );
}
