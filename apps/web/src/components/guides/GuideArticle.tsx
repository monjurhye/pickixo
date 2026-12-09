import Link from 'next/link';
import type { Block, Guide } from '@/lib/guides';
import { storesIn } from '@/lib/guides';
import { AffiliateButton } from './AffiliateButton';
import { Disclosure } from './Disclosure';

/**
 * The body of one guide. No header, footer or session here, so it renders on
 * its own; src/app/guides/[slug]/page.tsx puts the site around it.
 */

export function formatGuideDate(iso: string) {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(iso));
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return <p className="mt-3 text-body text-ink-muted">{block.text}</p>;
    case 'list':
      return (
        <ul className="mt-3 list-disc space-y-2 pl-5 text-body text-ink-muted">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case 'table':
      return (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[26rem] border-collapse text-left text-small">
            <caption className="mb-2 text-left text-small text-ink-subtle">{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="border-b border-border-strong py-2 pr-4 font-semibold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="border-b border-border py-2 pr-4 font-medium text-ink">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="border-b border-border py-2 pr-4 text-ink-muted">{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'pick':
      return (
        <div className="mt-5 rounded-lg border border-border p-5">
          <p className="text-subheading text-ink">{block.name}</p>
          {block.price ? <p className="mt-1 text-small text-ink-subtle">{block.price}</p> : null}
          <p className="mt-2 text-body text-ink-muted">{block.body}</p>
          <div className="mt-4">
            <AffiliateButton id={block.link} />
          </div>
        </div>
      );
  }
}

export function GuideArticle({ guide }: { guide: Guide }) {
  return (
    <article lang="en">
      <nav aria-label="Breadcrumb" className="text-small text-ink-subtle">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="mx-1.5" aria-hidden="true">›</span>
        <Link href="/guides" className="hover:text-ink">Guides</Link>
        <span className="mx-1.5" aria-hidden="true">›</span>
        <span className="text-ink-muted">{guide.name}</span>
      </nav>

      {!guide.published ? (
        <p className="mt-4 rounded-lg border border-dashed border-border-strong p-4 text-small text-ink-muted">
          Draft preview. This guide is not on pickixo.com yet, and search engines are told to skip it.
        </p>
      ) : null}

      <header className="mt-4 border-b border-border pb-8">
        <p className="text-micro font-semibold uppercase tracking-[0.14em] text-ink-subtle">Guide</p>
        <h1 className="mt-3 text-title text-ink">{guide.h1}</h1>
        <p className="mt-4 text-subheading font-normal text-ink-muted">{guide.lead}</p>
        <p className="mt-4 text-small text-ink-subtle">
          Updated <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time> · By Pickixo
        </p>
        <Disclosure stores={storesIn(guide)} />
      </header>

      {guide.sections.map((s, i) => (
        <section key={s.heading} aria-labelledby={`g${i}-heading`} className="mt-10">
          <h2 id={`g${i}-heading`} className="text-heading text-ink">{s.heading}</h2>
          {s.blocks.map((b, j) => <BlockView key={j} block={b} />)}
        </section>
      ))}

      {guide.faq.length > 0 ? (
        <section aria-labelledby="faq-heading" className="mt-12">
          <h2 id="faq-heading" className="text-heading text-ink">Questions</h2>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {guide.faq.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="cursor-pointer list-none text-subheading text-ink marker:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {item.q}
                    <span aria-hidden="true"
                          className="shrink-0 text-ink-subtle transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-2 text-body text-ink-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="sources-heading" className="mt-12">
        <h2 id="sources-heading" className="text-subheading text-ink">Sources</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-small text-ink-muted">
          {guide.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} rel="noopener" className="underline underline-offset-2">{s.label}</a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-small">
          <Link href="/guides" className="font-semibold text-accent-ink underline underline-offset-2">
            More guides
          </Link>
        </p>
      </section>
    </article>
  );
}
