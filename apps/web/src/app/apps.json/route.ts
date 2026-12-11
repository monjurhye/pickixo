import { APP_PAGES, appStoreLink, playLink } from '@/lib/app-pages';
import { SITE_URL } from '@/lib/seo';

/**
 * /apps.json: the app facts other Pickixo sites read, starting with
 * blog.pickixo.com. Built from src/lib/app-pages.ts, so the blog can never
 * describe an app differently from its own page here.
 */
export const dynamic = 'force-static';

export function GET() {
  const apps = APP_PAGES.map((a) => ({
    slug: a.path.replace(/^\//, ''),
    url: `${SITE_URL}${encodeURI(a.path)}`,
    name: a.name,
    storeName: a.storeName,
    lang: a.lang,
    lead: a.lead.replace(/\s+/g, ' ').trim(),
    description: a.description,
    category: a.category,
    free: a.free,
    pricing: a.pricing,
    play: playLink(a) ?? null,
    appStore: appStoreLink(a) ?? null,
    features: a.features,
    faq: a.faq,
    notes: a.notes,
    howTo: a.howTo ?? null,
    updated: a.updated,
  }));
  return new Response(JSON.stringify({ generated: 'from src/lib/app-pages.ts', apps }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
