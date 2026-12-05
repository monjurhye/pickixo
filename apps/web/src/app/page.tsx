import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { getCurrentUser } from '@/lib/session';
import { SHOWN_VERTICALS } from '@/lib/verticals';
import {
  buildMetadata, jsonLd, organizationSchema, websiteSchema,
  SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: '/',
});

/** Things on this site that work today, in the browser, with no sign-up. */
const ON_THE_WEB = [
  {
    href: '/pay-scale-2026',
    name: 'Pay scale 2026',
    nameBn: 'বেতন স্কেল ২০২৬',
    note: 'Salary, pay fixation and increment calculators for every grade, from the gazette.',
  },
  {
    href: '/kids',
    name: 'Pickixo Kids',
    nameBn: 'শিশুদের শেখা',
    note: 'The Bangla alphabet and numbers for 4- and 5-year-olds, as games.',
  },
  {
    href: '/education/class-2/math',
    name: 'Class 2 Maths',
    nameBn: 'দ্বিতীয় শ্রেণির গণিত',
    note: 'Learn, play and practise, chapter by chapter.',
  },
  {
    href: '/education/class-2/bangla',
    name: 'Class 2 Bangla',
    nameBn: 'দ্বিতীয় শ্রেণির বাংলা',
    note: 'Reading and word games from the textbook.',
  },
  {
    href: '/education/class-2/english',
    name: 'Class 2 English',
    nameBn: 'দ্বিতীয় শ্রেণির ইংরেজি',
    note: 'English lessons with Bangla meanings.',
  },
  {
    href: '/banking/calculators',
    name: 'Banking calculators',
    nameBn: 'ব্যাংকিং ক্যালকুলেটর',
    note: 'Loan, savings and deposit sums, worked out in the open.',
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth="1.6"
            strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="flex items-baseline gap-3 text-micro font-semibold uppercase tracking-[0.14em] text-ink-subtle">
      <span className="font-display text-small normal-case tracking-normal text-accent-ink">{n}</span>
      {children}
    </p>
  );
}

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(organizationSchema(), websiteSchema()),
        }}
      />

      <SiteHeader user={user} />

      <main id="main">
        {/* --- hero ------------------------------------------------------- */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:pt-20
                            lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="text-small text-ink-muted">Pickixo · Bangladesh</p>
            <h1 className="mt-5 text-display text-ink">
              Small, useful software, made in Bangladesh.
            </h1>
            <p className="mt-6 max-w-xl text-subheading font-normal text-ink-muted">
              Free calculators and learning games that run in the browser, and
              a shop of our own ebooks and tools.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#web"
                className="inline-flex h-12 items-center gap-2 rounded-control bg-accent px-6
                           text-subheading font-medium text-white hover:bg-accent-hover"
              >
                Try it free <Arrow />
              </a>
              <Link
                href="/pay-scale-2026"
                className="inline-flex items-center gap-2 text-subheading font-medium text-ink
                           underline decoration-border-strong underline-offset-4 hover:decoration-accent"
              >
                Pay scale 2026 calculator
              </Link>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
            {/* offset accent frame behind the portrait */}
            <div aria-hidden="true"
                 className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.75rem] bg-accent/15
                            ring-1 ring-accent/30 sm:translate-x-5 sm:translate-y-5" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-surface
                            shadow-[0_24px_60px_-24px_rgba(60,30,15,0.35)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/about/founder.jpg"
                alt="Pickixo's founder"
                width={900}
                height={900}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-[50%_30%]"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/85 px-4 py-3
                                     backdrop-blur-md dark:bg-black/60">
                <p className="text-subheading font-medium text-ink">Founder, Pickixo</p>
                <p lang="bn" className="text-small text-ink-muted">নিজের হাতে বানানো, বাংলাদেশ থেকে</p>
                <p className="text-micro text-ink-subtle">Made by hand, in Bangladesh</p>
              </figcaption>
            </div>
          </figure>
        </section>

        {/* --- in the browser --------------------------------------------- */}
        <section id="web" aria-labelledby="web-heading" className="scroll-mt-20 border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <SectionLabel n="01">In your browser</SectionLabel>
            <h2 id="web-heading" className="mt-4 max-w-2xl text-title text-ink">
              Free to use, no account needed
            </h2>

            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {ON_THE_WEB.map((item) => (
                <Link key={item.href} href={item.href} className="group block border-t-2 border-ink pt-4">
                  <p className="flex items-center justify-between gap-2 text-subheading text-ink
                                group-hover:text-accent-ink">
                    {item.name} <Arrow />
                  </p>
                  <p lang="bn" className="text-small text-ink-subtle">{item.nameBn}</p>
                  <p className="mt-2 text-small text-ink-muted">{item.note}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* --- shop -------------------------------------------------------- */}
        <section aria-labelledby="shop-heading" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 py-16 md:grid-cols-[2fr_1fr]">
            <div>
              <SectionLabel n="02">Shop</SectionLabel>
              <h2 id="shop-heading" className="mt-4 text-title text-ink">Pickixo Shop</h2>
              <p className="mt-3 max-w-xl text-body text-ink-muted">
                Our own ebooks and tools, written and built by us, priced in taka
                and paid with bKash, Nagad, Rocket or card. Looking for things for
                the home? See our <a href="https://shop.pickixo.com">Amazon finds</a>.
              </p>
            </div>
            <a
              href="/shop"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-control border
                         border-ink px-6 text-subheading font-medium text-ink hover:bg-ink
                         hover:text-ink-inverted md:justify-self-end"
            >
              Open the shop <Arrow />
            </a>
          </div>
        </section>

        {/* --- everything else -------------------------------------------- */}
        <section aria-labelledby="sections-heading" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <SectionLabel n="03">Everything on Pickixo</SectionLabel>
            <h2 id="sections-heading" className="sr-only">Sections</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {SHOWN_VERTICALS.map((v) => (
                <li key={v.slug} className="border-b border-border">
                  <Link href={`/${v.slug}`}
                        className="flex items-baseline justify-between gap-4 py-3 hover:text-accent-ink">
                    <span className="text-subheading text-ink">
                      {v.name} <span lang="bn" className="ml-1 text-small font-normal text-ink-subtle">{v.nameBn}</span>
                    </span>
                    <span className="text-right text-small text-ink-subtle">{v.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* --- contact ------------------------------------------------------ */}
        <section className="mx-auto max-w-6xl px-4 pt-4">
          <p className="max-w-2xl font-display text-heading font-normal text-ink">
            Questions, a bug, or something you wish we made?{' '}
            <Link href="/contact" className="text-accent-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              Write to us
            </Link>.
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
