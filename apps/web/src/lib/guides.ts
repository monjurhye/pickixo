import { STORES, getLink, linkProblem, type LinkId, type Store } from './affiliate';

/**
 * The guides at /guides: plain comparisons of software deals and gear, written
 * for readers in the US and anywhere else that buys in English.
 *
 * All the words live here; src/app/guides only lays them out. Written
 * answer-first, like the app pages: `lead` is the sentence a search snippet or
 * an AI answer lifts, so it has to answer the title's question on its own.
 *
 * Rules for the words:
 * - Only facts with a source, listed in `sources`, and dated with `updated`.
 *   Prices move, so every price says when it was checked.
 * - Say what we compared, never that we tested something we did not use.
 * - No price next to an Amazon link (Amazon allows prices only from its API).
 *
 * A guide with `published: false` is a draft. Drafts are built only on
 * Cloudflare Pages preview branches and in local development, marked as drafts
 * and noindex there, and never reach pickixo.com, the sitemap or llms.txt.
 */

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; caption: string; head: string[]; rows: string[][] }
  | {
      kind: 'pick';
      name: string;
      link: LinkId;
      body: string;
      /** A dated price, e.g. "$29 once (December 2026)". Never on an Amazon pick. */
      price?: string;
    };

export type Guide = {
  slug: string;
  /** Short name for breadcrumbs and lists. */
  name: string;
  /** <title> and og:title, without the site suffix. */
  title: string;
  h1: string;
  description: string;
  lead: string;
  published: boolean;
  /** ISO date the facts were last checked. */
  updated: string;
  sections: { heading: string; blocks: Block[] }[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

const LIVE_BRANCH = 'static-site';

/** Preview builds (any Pages branch but the live one) and local dev show drafts. */
export const SHOW_DRAFTS =
  process.env.NODE_ENV === 'development' ||
  (!!process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== LIVE_BRANCH);

export const GUIDES: Guide[] = [
  {
    slug: 'tidycal-vs-calendly',
    name: 'TidyCal vs Calendly',
    title: 'TidyCal vs Calendly (2026): is the $29 lifetime deal worth it?',
    h1: 'TidyCal vs Calendly: is the $29 lifetime deal worth it?',
    description:
      'TidyCal costs $29 once; Calendly Standard is $120 a year per seat. What each plan ' +
      'includes, what the cheaper one leaves out, and who should pick which.',
    lead:
      "For one person who needs a booking page, calendar sync, video-call links and paid " +
      "bookings, TidyCal's $29 Individual Lifetime plan does the job Calendly Standard charges " +
      '$120 a year for. If you need round-robin booking for a team, your own domain or a page ' +
      "with no TidyCal branding, the $29 plan is not enough: look at TidyCal Pro or Calendly.",
    published: false,
    updated: '2026-12-09',
    sections: [
      {
        heading: 'The short answer',
        blocks: [
          {
            kind: 'list',
            items: [
              'Pick TidyCal Individual Lifetime ($29 once) if you work alone and want unlimited ' +
                'booking types, up to 10 connected calendars, automatic Zoom, Google Meet or ' +
                'Microsoft Teams links, and Stripe or PayPal payments.',
              'Pick TidyCal Agency Lifetime ($79 once) if up to four people share bookings and ' +
                'you need round-robin or collective scheduling.',
              'Pick TidyCal Pro ($12 a month or $99 a year) if you want no TidyCal branding, ' +
                'your own domain and unlimited calendars. Paid yearly, it costs less than Calendly ' +
                'Standard ($99 against $120).',
              'Pick Calendly if a larger team needs round-robin booking and routing forms, or ' +
                'your company already runs on it.',
            ],
          },
        ],
      },
      {
        heading: 'What it costs over three years',
        blocks: [
          {
            kind: 'p',
            text:
              'For one person. Calendly charges per seat, and the prices below are its yearly ' +
              'billing; paying month by month costs more ($12 for Standard, $20 for Teams).',
          },
          {
            kind: 'table',
            caption: 'Cost for one person, in US dollars, as listed in late 2026',
            head: ['Plan', 'Price', 'Three years'],
            rows: [
              ['TidyCal Individual Lifetime', '$29 once', '$29'],
              ['TidyCal Agency Lifetime', '$79 once', '$79'],
              ['TidyCal Pro', '$99 a year', '$297'],
              ['Calendly Standard', '$10 a month, billed yearly', '$360'],
              ['Calendly Teams', '$16 a month, billed yearly', '$576'],
            ],
          },
          {
            kind: 'p',
            text:
              'Calendly also sells Plus versions of both plans, which add its note-taker and AI ' +
              'assistant, at $18 and $24 a seat a month billed yearly.',
          },
          {
            kind: 'p',
            text:
              'One cost the table leaves out: on every plan except Pro, TidyCal takes 1% of ' +
              'payments made through Stripe. On $1,000 of paid bookings, that is $10.',
          },
        ],
      },
      {
        heading: 'What the $29 plan includes',
        blocks: [
          {
            kind: 'list',
            items: [
              'Unlimited booking types, including group bookings.',
              'Up to 10 connected calendars.',
              'Automatic Zoom, Google Meet and Microsoft Teams links.',
              "Payments through Stripe or PayPal, with TidyCal's 1% fee on Stripe payments.",
              'Less TidyCal branding than the free plan, though not none.',
            ],
          },
          {
            kind: 'p',
            text:
              'AppSumo, which sells the lifetime plans, refunds within 60 days, long enough ' +
              'to take real bookings through it before you decide.',
          },
          {
            kind: 'pick',
            name: 'TidyCal Individual Lifetime',
            link: 'tidycal',
            price: '$29 once on AppSumo (December 2026)',
            body:
              'A booking page with unlimited booking types, 10 calendars, video-call links and ' +
              'payments, for a single payment.',
          },
        ],
      },
      {
        heading: 'What you give up',
        blocks: [
          {
            kind: 'list',
            items: [
              'Your own domain. Individual Lifetime plans bought after TidyCal launched Pro in ' +
                'April 2026 do not include custom domains; Pro does.',
              'A page with no branding. Lifetime plans reduce the TidyCal branding and only Pro ' +
                'removes it. Calendly Standard removes Calendly branding.',
              'Team scheduling. Round-robin and collective bookings need Agency Lifetime or Pro ' +
                'on TidyCal, or Teams on Calendly.',
              'The old limits. Lifetime plans bought on or after September 1, 2026 come with ' +
                'lower limits than earlier ones: Agency Lifetime now connects 10 calendars and ' +
                'up to 4 team members. Read the deal terms before you buy.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Is TidyCal really a one-time payment?',
        a:
          'The Individual ($29) and Agency ($79) Lifetime plans are, when bought on AppSumo. ' +
          'TidyCal Pro is a subscription at $12 a month or $99 a year.',
      },
      {
        q: 'Does TidyCal take a cut of my payments?',
        a: 'On Stripe payments it takes 1% on every plan except Pro. On $1,000 of paid bookings that is $10.',
      },
      {
        q: 'Can I use my own domain on the $29 plan?',
        a:
          'Not if you buy it now. Custom domains come with TidyCal Pro, or with lifetime plans ' +
          'bought before the 2026 changes.',
      },
      {
        q: 'Is the free plan of either one enough?',
        a:
          'Calendly Free gives you one event type and one connected calendar. TidyCal Free gives ' +
          'you unlimited booking types but one calendar, full TidyCal branding and no automatic ' +
          'video-call links.',
      },
    ],
    sources: [
      {
        label: 'TidyCal vs Calendly, TidyCal Help Center (updated November 26, 2026)',
        url: 'https://help.tidycal.com/article/714-tidycal-vs-calendly',
      },
      {
        label: "Calendly's pricing page (prices as listed in October 2026)",
        url: 'https://calendly.com/pricing',
      },
    ],
  },
];

/** Guides that are live on pickixo.com. */
export const PUBLISHED = GUIDES.filter((g) => g.published);

/** Guides this build renders: the published ones, plus drafts on preview builds. */
export const VISIBLE = SHOW_DRAFTS ? GUIDES : PUBLISHED;

export const guidePath = (g: Pick<Guide, 'slug'>) => `/guides/${g.slug}`;

export function findGuide(slug: string): Guide | undefined {
  return VISIBLE.find((g) => g.slug === slug);
}

const picks = (g: Guide) =>
  g.sections.flatMap((s) => s.blocks).filter((b): b is Extract<Block, { kind: 'pick' }> => b.kind === 'pick');

/** The stores a guide links to, so its disclosure names exactly those. */
export function storesIn(g: Guide): Store[] {
  return [...new Set(picks(g).map((p) => getLink(p.link).store))];
}

/** Every reason a guide cannot be published. Empty when it can. */
export function guideProblems(g: Guide): string[] {
  const problems: string[] = [];
  for (const p of picks(g)) {
    const problem = linkProblem(p.link);
    if (problem) problems.push(problem);
    if (p.price && getLink(p.link).store === 'amazon') {
      problems.push(`pick "${p.name}" shows a price next to an ${STORES.amazon.name} link`);
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(g.updated)) problems.push(`updated "${g.updated}" is not YYYY-MM-DD`);
  if (g.sources.length === 0) problems.push('no sources');
  return problems;
}

// Checked when the site is built, so a broken guide fails the build instead of
// going live.
{
  const seen = new Set<string>();
  for (const g of GUIDES) {
    if (seen.has(g.slug)) throw new Error(`[guides] duplicate slug "${g.slug}"`);
    seen.add(g.slug);
  }
  for (const g of PUBLISHED) {
    const problems = guideProblems(g);
    if (problems.length > 0) {
      throw new Error(`[guides] "${g.slug}" cannot be published:\n  - ${problems.join('\n  - ')}`);
    }
  }
}
