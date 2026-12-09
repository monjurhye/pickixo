/**
 * Every affiliate link the guides show, in one place.
 *
 * A guide never holds a store URL itself: it names an entry in LINKS. So a deal
 * that ends, or a link that has to be remade, is fixed here once and every page
 * that uses it follows. linkProblem() is what src/lib/guides.ts runs when the
 * site is built: a published guide with a missing link, a link to the wrong
 * store, or an Amazon link without our tracking ID fails the build instead of
 * going live.
 *
 * What each programme asks of us (checked December 2026):
 *
 * - Amazon Associates: a link must plainly go to Amazon. No pickixo.com/go/
 *   redirects and no third-party shorteners (amzn.to from SiteStripe is
 *   Amazon's own and is fine). No hand-written prices and no copies of Amazon's
 *   product photos on our pages: both may only come from Amazon's own API,
 *   which an account gets after it has sales. pickixo.com must be on the
 *   account's website list. Amazon links stay out of emails.
 * - AliExpress Portals: use links made in Portals (they carry the Tracking ID),
 *   and run each product through Portals' link checker first, because some
 *   stores pay no commission.
 * - AppSumo: tracking links from the AppSumo programme on impact.com.
 *
 * Every page that shows these links carries the disclosure in
 * src/components/guides/Disclosure.tsx, and every link is rel="sponsored".
 */

export type Store = 'amazon' | 'aliexpress' | 'appsumo';

/**
 * The Amazon tracking ID used for the guides (Associates Central → Manage
 * Tracking IDs), kept apart from other channels so their sales show separately.
 * null until it exists; until then no published guide can carry an Amazon link.
 */
export const AMAZON_TAG: string | null = null;

export const STORES: Record<Store, { name: string; cta: string; hosts: readonly string[] }> = {
  amazon: {
    name: 'Amazon',
    cta: 'Check price on Amazon',
    hosts: ['www.amazon.com', 'amazon.com', 'amzn.to'],
  },
  aliexpress: {
    name: 'AliExpress',
    cta: 'See it on AliExpress',
    hosts: ['s.click.aliexpress.com', 'www.aliexpress.com', 'aliexpress.com', 'www.aliexpress.us'],
  },
  appsumo: {
    name: 'AppSumo',
    cta: 'Get the deal on AppSumo',
    // impact.com serves AppSumo's tracking links from its own domain. Add the
    // exact host here when the first link is made, if it is not this one.
    hosts: ['appsumo.8odi.net', 'appsumo.com'],
  },
};

export type AffiliateLink = {
  store: Store;
  /** null until the link has been made in the store's affiliate dashboard. */
  url: string | null;
  /** What the link points at, for whoever edits this file. */
  what: string;
};

export const LINKS = {
  tidycal: {
    store: 'appsumo',
    url: null,
    what: 'TidyCal deal page on AppSumo (appsumo.com/products/tidycal), as an impact.com tracking link',
  },
} satisfies Record<string, AffiliateLink>;

export type LinkId = keyof typeof LINKS;

export function getLink(id: LinkId): AffiliateLink {
  return LINKS[id];
}

/** Why a link cannot go on a published page, or null when it can. */
export function linkProblem(id: LinkId): string | null {
  const link = getLink(id);
  if (!link) return `link "${id}" is not in LINKS`;
  if (!link.url) return `link "${id}" has no URL yet`;
  let url: URL;
  try {
    url = new URL(link.url);
  } catch {
    return `link "${id}" is not a valid URL`;
  }
  if (url.protocol !== 'https:') return `link "${id}" is not https`;
  const store = STORES[link.store];
  if (!store.hosts.includes(url.hostname)) {
    return `link "${id}" goes to ${url.hostname}, which is not a ${store.name} address`;
  }
  if (link.store === 'amazon' && url.hostname !== 'amzn.to') {
    if (!AMAZON_TAG) return `Amazon link "${id}": AMAZON_TAG is not set`;
    if (url.searchParams.get('tag') !== AMAZON_TAG) {
      return `Amazon link "${id}" does not carry the tracking ID ${AMAZON_TAG}`;
    }
  }
  return null;
}
