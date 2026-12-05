import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { getCurrentUser } from '@/lib/session';
import { BUSINESS, PRODUCTS, formatBdt } from '@/lib/business';
import {
  buildMetadata, jsonLd, organizationSchema, websiteSchema,
  SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: '/',
});

/** What Pickixo does, in four cards. `plain` = non-ASCII path, needs <a>. */
const SERVICES = [
  {
    icon: 'M10 2.5l1.8 4.2 4.2 1.8-4.2 1.8L10 14.5l-1.8-4.2L4 8.5l4.2-1.8zM15.5 13l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z',
    title: 'AI-built software',
    titleBn: 'এআই দিয়ে সফটওয়্যার',
    body: 'We use AI to design, build and ship real products, fast and to a high standard.',
    href: '/experience',
    cta: 'Our experience',
  },
  {
    icon: 'M6 2.5h8a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 16V4A1.5 1.5 0 0 1 6 2.5zM8.5 15h3',
    title: 'Android apps',
    titleBn: 'অ্যান্ড্রয়েড অ্যাপ',
    body: 'Apps and games built for Bangladesh and published on Google Play.',
    href: '/our-apps',
    cta: 'See the apps',
  },
  {
    icon: 'M6 2.5h8a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 16V4A1.5 1.5 0 0 1 6 2.5zM8.5 4.8h3',
    title: 'iOS apps',
    titleBn: 'আইওএস অ্যাপ',
    body: 'iPhone apps taken all the way to the App Store, even without a Mac.',
    href: '/shop/ios-app-without-mac-bangla',
    cta: 'Read the guide',
  },
  {
    icon: 'M2 7l8-4 8 4-8 4zM5 8.5v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4M18 7v5',
    title: 'Education',
    titleBn: 'শিক্ষা',
    body: 'Bangla learning products for primary school children, built on the textbooks.',
    href: '/সহজ-প্রাথমিক',
    cta: 'সহজ প্রাথমিক',
    plain: true,
  },
];

/** Free in the browser, no account needed. */
const FREE_TOOLS = [
  { href: '/kids', name: 'Pickixo Kids', nameBn: 'শিশুদের শেখা', note: 'Bangla letters and numbers for ages 4–5, as games.' },
  { href: '/education/class-2/math', name: 'Class 2 Maths', nameBn: 'দ্বিতীয় শ্রেণির গণিত', note: 'Learn, play and practise, chapter by chapter.' },
  { href: '/education/class-2/bangla', name: 'Class 2 Bangla', nameBn: 'দ্বিতীয় শ্রেণির বাংলা', note: 'Reading and word games from the textbook.' },
  { href: '/education/class-2/english', name: 'Class 2 English', nameBn: 'দ্বিতীয় শ্রেণির ইংরেজি', note: 'English lessons with Bangla meanings.' },
  { href: '/salary-calculator', name: 'Salary calculator', nameBn: 'বেতন ক্যালকুলেটর', note: 'Government salary under the 2026 scale.' },
  { href: '/bhumi-seba', name: 'Land services', nameBn: 'ভূমি সেবা', note: 'Official links, a land-unit converter and checklists.' },
];

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth="1.6"
            strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-ink ring-1 ring-accent/20">
      <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
        <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="flex items-baseline gap-3 text-micro font-semibold uppercase tracking-[0.14em] text-ink-subtle">
      <span className="font-display text-small normal-case tracking-normal text-accent-ink">{n}</span>
      {children}
    </p>
  );
}

const ebook = PRODUCTS.find((p) => p.slug === 'ios-app-without-mac-bangla');
const sohojPrice = PRODUCTS.find((p) => p.slug === 'sohoj-prathomik-class-1-math')?.priceBdt;

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema(), websiteSchema()) }}
      />

      <SiteHeader user={user} />

      <main id="main">
        {/* --- hero ------------------------------------------------------- */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true"
               className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-12 sm:pt-20
                          lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1
                            text-micro font-medium text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Software studio · Bangladesh
              </p>
              <h1 className="mt-6 text-display text-ink">
                Useful software for Bangladesh, built with AI.
              </h1>
              <p className="mt-6 max-w-xl text-subheading font-normal text-ink-muted">
                Android and iOS apps, Bangla learning products for school children,
                and free online tools — designed and built by Pickixo.
              </p>
              <p lang="bn" className="mt-2 max-w-xl text-body text-ink-subtle">
                বাংলাদেশের মানুষের জন্য কাজের সফটওয়্যার, এআই দিয়ে তৈরি।
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#work"
                   className="inline-flex h-12 items-center gap-2 rounded-control bg-accent px-6
                              text-subheading font-medium text-white hover:bg-accent-hover">
                  See our work <Arrow />
                </a>
                <Link href="/contact"
                      className="inline-flex h-12 items-center gap-2 rounded-control border border-border-strong
                                 bg-surface px-6 text-subheading font-medium text-ink hover:border-ink">
                  Get in touch
                </Link>
              </div>
            </div>

            <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div aria-hidden="true"
                   className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.75rem] bg-accent/15
                              ring-1 ring-accent/30 sm:translate-x-5 sm:translate-y-5" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-surface
                              shadow-[0_24px_60px_-24px_rgba(60,30,15,0.35)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/about/founder.jpg" alt="Pickixo's founder" width={900} height={900}
                     fetchPriority="high"
                     className="aspect-[4/5] w-full object-cover object-[50%_30%]" />
                <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/85 px-4 py-3
                                       backdrop-blur-md dark:bg-black/60">
                  <p className="text-subheading font-medium text-ink">Founder &amp; Developer, Pickixo</p>
                  <p lang="bn" className="text-small text-ink-muted">প্রতিষ্ঠাতা ও ডেভেলপার, Pickixo</p>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* trust strip: only facts that are true and checkable */}
          <div className="relative border-y border-border bg-surface">
            <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-5 text-small text-ink-muted sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <span className="text-accent-ink" aria-hidden="true">✓</span>
                Registered business{BUSINESS.tradeLicenceNo ? ` · Trade licence ${BUSINESS.tradeLicenceNo}` : ''}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent-ink" aria-hidden="true">✓</span>
                Secure payment: bKash, Nagad, Rocket or card
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent-ink" aria-hidden="true">✓</span>
                Bangla first, made in Bangladesh
              </li>
            </ul>
          </div>
        </section>

        {/* --- what we do ------------------------------------------------- */}
        <section id="work" aria-labelledby="work-heading" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <Eyebrow n="01">What we do</Eyebrow>
            <h2 id="work-heading" className="mt-4 max-w-2xl text-title text-ink">
              From idea to app store, with AI at the centre
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s) => {
                const cls = 'group flex h-full flex-col rounded-card border border-border bg-surface p-6 transition-shadow hover:border-accent/40 hover:shadow-raised';
                const inner = (
                  <>
                    <Icon d={s.icon} />
                    <h3 className="mt-5 text-subheading font-medium text-ink">{s.title}</h3>
                    <p lang="bn" className="text-small text-ink-subtle">{s.titleBn}</p>
                    <p className="mt-3 flex-1 text-small text-ink-muted">{s.body}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-small font-medium text-accent-ink">
                      {s.cta} <Arrow />
                    </span>
                  </>
                );
                return s.plain
                  ? <a key={s.title} href={s.href} className={cls}>{inner}</a>
                  : <Link key={s.title} href={s.href} className={cls}>{inner}</Link>;
              })}
            </div>
          </div>
        </section>

        {/* --- featured: সহজ প্রাথমিক ---------------------------------------- */}
        <section aria-labelledby="featured-heading" className="px-4">
          <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[1.75rem]
                          bg-ink px-6 py-12 text-ink-inverted sm:px-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-micro font-semibold uppercase tracking-[0.14em] opacity-70">02 · Featured</p>
              <h2 id="featured-heading" lang="bn" className="mt-4 font-display text-title">সহজ প্রাথমিক</h2>
              <p className="mt-4 max-w-lg text-body opacity-85">
                Class 1–5 maths, explained the way a good teacher would, in Bangla.
                Read it free online, chapter by chapter.
                {sohojPrice ? <> A printable PDF of each class costs {formatBdt(sohojPrice)}.</> : null}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/সহজ-প্রাথমিক"
                   className="inline-flex h-12 items-center gap-2 rounded-control bg-accent px-6
                              text-subheading font-medium text-white hover:bg-accent-hover">
                  Start reading <Arrow />
                </a>
                <Link href="/shop"
                      className="inline-flex h-12 items-center gap-2 rounded-control border border-white/30
                                 px-6 text-subheading font-medium hover:border-white">
                  Printable PDFs
                </Link>
              </div>
            </div>
            <ul lang="bn" className="grid grid-cols-5 gap-2 md:grid-cols-1 md:gap-3">
              {['১ম', '২য়', '৩য়', '৪র্থ', '৫ম'].map((c, i) => (
                <li key={c}>
                  <a href={`/সহজ-প্রাথমিক/class-${i + 1}/math`}
                     className="flex items-center justify-center rounded-xl border border-white/15 bg-white/5
                                px-3 py-3 text-small hover:bg-white/10 md:justify-between md:px-5">
                    <span><span className="font-medium">{c}</span><span className="hidden md:inline"> শ্রেণি · গণিত</span></span>
                    <span className="hidden md:inline"><Arrow /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* --- free tools --------------------------------------------------- */}
        <section aria-labelledby="web-heading">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <Eyebrow n="03">Free in your browser</Eyebrow>
            <h2 id="web-heading" className="mt-4 max-w-2xl text-title text-ink">
              Free to use, no account needed
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {FREE_TOOLS.map((item) => (
                <Link key={item.href} href={item.href} className="group block border-t-2 border-ink pt-4">
                  <p className="flex items-center justify-between gap-2 text-subheading text-ink group-hover:text-accent-ink">
                    {item.name} <Arrow />
                  </p>
                  <p lang="bn" className="text-small text-ink-subtle">{item.nameBn}</p>
                  <p className="mt-2 text-small text-ink-muted">{item.note}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* --- shop --------------------------------------------------------- */}
        <section aria-labelledby="shop-heading" className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow n="04">Shop</Eyebrow>
                <h2 id="shop-heading" className="mt-4 text-title text-ink">Our own ebooks and printables</h2>
                <p className="mt-3 max-w-xl text-body text-ink-muted">
                  Priced in taka, paid with bKash, Nagad, Rocket or card, and delivered instantly.
                </p>
              </div>
              <a href="/shop"
                 className="inline-flex h-12 items-center gap-2 rounded-control border border-ink px-6
                            text-subheading font-medium text-ink hover:bg-ink hover:text-ink-inverted">
                Open the shop <Arrow />
              </a>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {ebook ? (
                <Link href={`/shop/${ebook.slug}`}
                      className="flex flex-col rounded-card border border-border bg-canvas p-6 hover:shadow-raised">
                  <p className="text-micro font-semibold uppercase tracking-[0.12em] text-ink-subtle">Ebook · PDF</p>
                  <h3 className="mt-3 text-subheading font-medium text-ink">Publish an iOS App Without a Mac</h3>
                  <p lang="bn" className="text-small text-ink-subtle">বাংলা সংস্করণ</p>
                  <p className="mt-auto pt-6 font-display text-heading text-ink">{formatBdt(ebook.priceBdt)}</p>
                </Link>
              ) : null}
              <a href="/shop"
                 className="flex flex-col rounded-card border border-border bg-canvas p-6 hover:shadow-raised">
                <p className="text-micro font-semibold uppercase tracking-[0.12em] text-ink-subtle">Printable · PDF</p>
                <h3 lang="bn" className="mt-3 text-subheading font-medium text-ink">সহজ প্রাথমিক — গণিত</h3>
                <p className="text-small text-ink-subtle">Class 1 to Class 5, one PDF per class</p>
                {sohojPrice ? (
                  <p className="mt-auto pt-6 font-display text-heading text-ink">
                    {formatBdt(sohojPrice)} <span className="text-small text-ink-subtle">/ class</span>
                  </p>
                ) : null}
              </a>
              <a href="https://shop.pickixo.com"
                 className="flex flex-col rounded-card border border-border bg-canvas p-6 hover:shadow-raised">
                <p className="text-micro font-semibold uppercase tracking-[0.12em] text-ink-subtle">Hand-picked</p>
                <h3 className="mt-3 text-subheading font-medium text-ink">Amazon finds</h3>
                <p className="text-small text-ink-subtle">Useful things for the home, chosen by us</p>
                <p className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-medium text-accent-ink">
                  shop.pickixo.com <Arrow />
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* --- founder ------------------------------------------------------ */}
        <section aria-labelledby="founder-heading" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-20 sm:grid-cols-[auto_1fr]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/founder.jpg" alt="" width={900} height={900} loading="lazy"
                 className="h-28 w-28 rounded-full object-cover object-[50%_30%] ring-4 ring-accent/15" />
            <div>
              <Eyebrow n="05">The founder</Eyebrow>
              <h2 id="founder-heading" className="mt-3 text-title text-ink">AI expert, app developer</h2>
              <p className="mt-3 max-w-2xl text-body text-ink-muted">
                Experienced in building apps with AI for Google Play and the App Store,
                in education products, and in earning online.
              </p>
              <Link href="/experience"
                    className="mt-4 inline-flex items-center gap-1.5 text-small font-medium text-accent-ink hover:underline">
                My experience · আমার অভিজ্ঞতা <Arrow />
              </Link>
            </div>
          </div>
        </section>

        {/* --- contact ------------------------------------------------------ */}
        <section className="px-4">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 rounded-[1.75rem]
                          border border-accent/25 bg-accent/10 px-6 py-10 sm:px-12">
            <div>
              <h2 className="font-display text-heading font-normal text-ink">
                Have a project, a question, or found a bug?
              </h2>
              <p lang="bn" className="mt-1 text-body text-ink-muted">যেকোনো প্রয়োজনে যোগাযোগ করুন।</p>
            </div>
            <Link href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-control bg-accent px-6
                             text-subheading font-medium text-white hover:bg-accent-hover">
              Contact us <Arrow />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
