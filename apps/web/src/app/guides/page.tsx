import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { formatGuideDate } from '@/components/guides/GuideArticle';
import { getCurrentUser } from '@/lib/session';
import { PUBLISHED, VISIBLE, guidePath } from '@/lib/guides';
import { buildMetadata } from '@/lib/seo';

/**
 * /guides: the list of guides. Indexable once at least one guide is published;
 * an empty list is a thin page, so until then it says so and asks not to be
 * indexed, and the sitemap leaves it out too.
 */
export const metadata: Metadata = buildMetadata({
  title: 'Guides: software deals and gear, compared',
  description:
    'Plain comparisons of software deals and gear from Pickixo: what each one costs, what it ' +
    'leaves out, and who it suits.',
  path: '/guides',
  index: PUBLISHED.length > 0,
});

export default async function GuidesPage() {
  const user = await getCurrentUser();
  return (
    <>
      <SiteHeader user={user} />
      <main id="main" lang="en" className="mx-auto max-w-3xl px-4 pb-8 pt-14 sm:pt-20">
        <header className="border-b border-border pb-8">
          <p className="text-micro font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            Pickixo Guides
          </p>
          <h1 className="mt-3 text-display text-ink">Guides</h1>
          <p className="mt-5 text-subheading font-normal text-ink-muted">
            Plain comparisons of software deals and gear: what each one costs, what it leaves out,
            and who it suits. Some links earn us a commission, and each guide says so at the top.
          </p>
        </header>

        {VISIBLE.length === 0 ? (
          <p className="mt-8 text-body text-ink-muted">The first guides are being written.</p>
        ) : (
          <ul className="divide-y divide-border border-b border-border">
            {VISIBLE.map((g) => (
              <li key={g.slug} className="py-6">
                <Link href={guidePath(g)} className="text-subheading text-ink hover:underline">
                  {g.h1}
                </Link>
                <p className="mt-1 text-body text-ink-muted">{g.description}</p>
                <p className="mt-2 text-small text-ink-subtle">
                  Updated {formatGuideDate(g.updated)}
                  {!g.published ? ' · Draft, shown only in previews' : ''}
                </p>
              </li>
            ))}
          </ul>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
