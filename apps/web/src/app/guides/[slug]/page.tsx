import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { GuideArticle } from '@/components/guides/GuideArticle';
import { getCurrentUser } from '@/lib/session';
import { VISIBLE, findGuide, guidePath } from '@/lib/guides';
import { articleSchema, breadcrumbSchema, buildMetadata, faqSchema, jsonLd } from '@/lib/seo';

/**
 * One page per guide, at /guides/<slug>. The words are in src/lib/guides.ts.
 *
 * With no guide to build (none published, on the live branch), a static export
 * still needs one path for this route, so it builds a single "none" path that
 * renders the 404 page.
 */
const NONE = 'none';

export function generateStaticParams() {
  return VISIBLE.length > 0 ? VISIBLE.map((g) => ({ slug: g.slug })) : [{ slug: NONE }];
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = findGuide(params.slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.title,
    description: guide.description,
    path: guidePath(guide),
    type: 'article',
    modifiedTime: guide.updated,
    // Drafts only ever build on preview branches; keep them out of any index.
    index: guide.published,
  });
}

export default async function GuidePage({ params }: { params: { slug: string } }) {
  const guide = findGuide(params.slug);
  if (!guide) notFound();
  const user = await getCurrentUser();
  const path = guidePath(guide);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Guides', path: '/guides' },
              { name: guide.name, path },
            ]),
            articleSchema({
              headline: guide.h1,
              description: guide.description,
              path,
              dateModified: guide.updated,
            }),
            ...(guide.faq.length > 0 ? [faqSchema(path, guide.faq)] : []),
          ),
        }}
      />
      <SiteHeader user={user} />
      <main id="main" className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
        <GuideArticle guide={guide} />
      </main>
      <SiteFooter />
    </>
  );
}
