import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { getCurrentUser } from '@/lib/session';
import {
  buildMetadata, jsonLd, founderSchema, organizationSchema, absoluteUrl, FOUNDER_ID,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'My Experience',
  description:
    'AI expert: building and publishing Android apps on Google Play Console, iOS apps, education products, and online income.',
  path: '/experience',
});

const AREAS = [
  {
    n: '01',
    title: 'Artificial Intelligence',
    titleBn: 'আর্টিফিশিয়াল ইন্টেলিজেন্স',
    body: 'AI is at the centre of my work: I use it to design, build and ship real products quickly.',
    bodyBn: 'আমার সব কাজের কেন্দ্রে এআই। এআই দিয়ে দ্রুত বাস্তব প্রোডাক্ট ডিজাইন, তৈরি ও প্রকাশ করি।',
  },
  {
    n: '02',
    title: 'Android apps · Google Play Console',
    titleBn: 'অ্যান্ড্রয়েড অ্যাপ · প্লে কনসোল',
    body: 'Building Android apps and games with AI and publishing them through Google Play Console.',
    bodyBn: 'এআই দিয়ে অ্যান্ড্রয়েড অ্যাপ ও গেম তৈরি এবং প্লে কনসোলে প্রকাশ।',
    link: { href: '/our-apps', label: 'See the apps' },
  },
  {
    n: '03',
    title: 'iOS apps · App Store',
    titleBn: 'আইওএস অ্যাপ · অ্যাপ স্টোর',
    body: 'Building iOS apps and taking them through to the App Store.',
    bodyBn: 'আইওএস অ্যাপ তৈরি করে অ্যাপ স্টোর পর্যন্ত নিয়ে যাওয়া।',
    link: { href: '/shop/ios-app-without-mac-bangla', label: 'My iOS ebook' },
  },
  {
    n: '04',
    title: 'Education',
    titleBn: 'শিক্ষা',
    body: 'Learning products for children and students, in Bangla, built around the school textbooks.',
    bodyBn: 'শিশু ও শিক্ষার্থীদের জন্য বাংলায় পাঠ্যবইভিত্তিক শেখার প্রোডাক্ট।',
    link: { href: '/সহজ-প্রাথমিক', label: 'সহজ প্রাথমিক', plain: true },
  },
  {
    n: '05',
    title: 'Online income',
    titleBn: 'অনলাইন ইনকাম',
    body: 'Practical experience of earning online: apps, digital products and online sales.',
    bodyBn: 'অনলাইনে আয়ের বাস্তব অভিজ্ঞতা: অ্যাপ, ডিজিটাল প্রোডাক্ট ও অনলাইন বিক্রি।',
    link: { href: '/shop', label: 'Digital products' },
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

export default async function ExperiencePage() {
  const user = await getCurrentUser();
  return (
    <>
      <SiteHeader user={user} />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(
              {
                '@type': 'ProfilePage',
                '@id': absoluteUrl('/experience'),
                url: absoluteUrl('/experience'),
                name: 'Md. Monjurul Hye: founder of Pickixo',
                mainEntity: { '@id': FOUNDER_ID },
              },
              founderSchema(),
              organizationSchema(),
            ),
          }}
        />
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:pt-20
                            md:grid-cols-[1fr_1.6fr] md:gap-16">
          <figure className="relative mx-auto w-full max-w-xs md:max-w-none">
            <div aria-hidden="true"
                 className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.75rem] bg-accent/15 ring-1 ring-accent/30" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/founder.jpg" alt="Pickixo's founder" width={900} height={900}
                 className="relative aspect-square w-full rounded-[1.75rem] border border-border object-cover
                            object-[50%_30%] shadow-[0_24px_60px_-24px_rgba(60,30,15,0.35)]" />
          </figure>
          <div>
            <p className="text-micro font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              My Experience · <span lang="bn" className="normal-case tracking-normal">আমার অভিজ্ঞতা</span>
            </p>
            <h1 className="mt-4 text-display text-ink">AI Expert</h1>
            <p lang="bn" className="mt-2 text-heading font-normal text-accent-ink">এআই এক্সপার্ট</p>
            <p className="mt-6 max-w-xl text-subheading font-normal text-ink-muted">
              I use AI to build Android apps for Google Play, iOS apps, and education
              products, and I have hands-on experience of earning online.
            </p>
            <p lang="bn" className="mt-3 max-w-xl text-body text-ink-muted">
              এআই দিয়ে প্লে কনসোলের অ্যান্ড্রয়েড অ্যাপ, আইওএস অ্যাপ ও শিক্ষা বিষয়ক প্রোডাক্ট তৈরি করি,
              এবং অনলাইন ইনকাম বিষয়ে আমার বাস্তব অভিজ্ঞতা আছে।
            </p>
          </div>
        </section>

        <section aria-labelledby="areas-heading" className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 id="areas-heading" className="text-title text-ink">
              Areas of expertise <span lang="bn" className="ml-2 text-subheading font-normal text-ink-subtle">দক্ষতার ক্ষেত্র</span>
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {AREAS.map((a) => (
                <div key={a.n} className="border-t-2 border-ink pt-4">
                  <p className="font-display text-small text-accent-ink">{a.n}</p>
                  <h3 className="mt-1 text-subheading font-medium text-ink">{a.title}</h3>
                  <p lang="bn" className="text-small text-ink-subtle">{a.titleBn}</p>
                  <p className="mt-3 text-small text-ink-muted">{a.body}</p>
                  <p lang="bn" className="mt-1 text-small text-ink-muted">{a.bodyBn}</p>
                  {a.link ? (
                    a.link.plain ? (
                      <a href={a.link.href} className="mt-3 inline-flex items-center gap-1.5 text-small font-medium text-accent-ink hover:underline">
                        {a.link.label} <Arrow />
                      </a>
                    ) : (
                      <Link href={a.link.href} className="mt-3 inline-flex items-center gap-1.5 text-small font-medium text-accent-ink hover:underline">
                        {a.link.label} <Arrow />
                      </Link>
                    )
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pt-12">
          <p className="max-w-2xl font-display text-heading font-normal text-ink">
            Want to work together, or learn from my experience?{' '}
            <Link href="/contact" className="text-accent-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              Get in touch
            </Link>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
