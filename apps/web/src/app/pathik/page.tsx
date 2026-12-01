import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { Faq } from '@/components/payscale/PayScaleShell';
import { getCurrentUser } from '@/lib/session';
import { playUrl } from '@/lib/play-apps';
import {
  breadcrumbSchema, buildMetadata, faqSchema, jsonLd, mobileApplicationSchema,
} from '@/lib/seo';

/**
 * pathik's own page: the thing search engines and AI answers can quote when
 * someone asks for a Bangladesh train schedule app.
 *
 * Every claim here is taken from the Play listing (checked 2026-12-01) and the
 * app's privacy policy. Two that must stay true if the app changes:
 *  - train position is ESTIMATED from the timetable (plus optional SMS and
 *    passenger-shared location). Never call it GPS or "live" tracking.
 *  - it is not Bangladesh Railway's app and sells no tickets.
 */

const PATH = '/pathik';
const PACKAGE_ID = 'com.hyelabs.bdraillive';
const PLAY = playUrl(PACKAGE_ID);
const UPDATED = '2026-12-01';

const TITLE = 'pathik: বাংলাদেশ ট্রেনের সময়সূচি অ্যাপ ২০২৬ — অফ ডে ও ট্রেন কোথায়';
const DESCRIPTION =
  'pathik একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ: বাংলাদেশের আন্তঃনগর, মেইল ও কমিউটার ট্রেনের সময়সূচি, '
  + 'দুই স্টেশনের মধ্যে ট্রেন খোঁজা, সাপ্তাহিক অফ ডে আর ট্রেন এখন আনুমানিক কোথায় — সহজ বাংলায়। '
  + 'Bangladesh train schedule app.';

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  modifiedTime: UPDATED,
});

const FEATURES: { title: string; body: string }[] = [
  {
    title: 'সারাদেশের ট্রেনের সময়সূচি',
    body: 'ঢাকা, চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা, রংপুরসহ সারাদেশের আন্তঃনগর, মেইল ও কমিউটার ট্রেন। প্রতিটা স্টেশনে ট্রেন কখন পৌঁছায় আর কখন ছাড়ে।',
  },
  {
    title: 'দুই স্টেশনের মধ্যে ট্রেন খুঁজুন',
    body: 'কোথা থেকে কোথায় যাবেন বেছে নিন, ওই রুটের সব ট্রেন ছাড়ার সময় অনুযায়ী সাজানো দেখাবে।',
  },
  {
    title: 'অফ ডে (সাপ্তাহিক বন্ধ)',
    body: 'কোন ট্রেন সপ্তাহের কোন দিন চলে না, যাত্রার আগেই দেখে নিন।',
  },
  {
    title: 'ট্রেন এখন কোথায়?',
    body: 'সময়সূচি দেখে ট্রেন এখন আনুমানিক কোন স্টেশনের কাছে আছে, ম্যাপে দেখায়। আরও নিশ্চিত হতে অ্যাপ থেকেই রেলওয়ের SMS সেবায় (16318) ট্রেনের অবস্থান জানতে পারেন। যাত্রীরা চাইলে নিজের লোকেশন শেয়ার করেন, তাতে অন্যরাও অবস্থান ভালো বোঝেন।',
  },
  {
    title: 'কাছের স্টেশন',
    body: 'আপনার কাছের স্টেশন, সেখান দিয়ে কোন কোন ট্রেন যায় আর পৌঁছানোর আনুমানিক সময়। লোকেশন দেওয়া ঐচ্ছিক।',
  },
  {
    title: 'ফেভারিট ট্রেন',
    body: 'নিয়মিত যে ট্রেনে যান সেটা সেভ করে রাখুন, এক চাপে খুলুন।',
  },
  {
    title: 'RailBot: বাংলায় প্রশ্ন করুন',
    body: 'ট্রেন নিয়ে যেকোনো প্রশ্ন বাংলায় লিখুন, AI সহায়ক RailBot উত্তর দেবে।',
  },
];

const ROUTES = [
  'ঢাকা–চট্টগ্রাম', 'ঢাকা–সিলেট', 'ঢাকা–রাজশাহী', 'ঢাকা–খুলনা',
  'ঢাকা–রংপুর', 'ঢাকা–কক্সবাজার', 'ঢাকা–বেনাপোল',
];

const TRAINS = [
  'সুবর্ণ এক্সপ্রেস', 'সোনার বাংলা এক্সপ্রেস', 'মহানগর প্রভাতী', 'পারাবত এক্সপ্রেস',
  'জয়ন্তিকা এক্সপ্রেস', 'সিল্কসিটি এক্সপ্রেস', 'পদ্মা এক্সপ্রেস', 'ধূমকেতু এক্সপ্রেস',
  'সুন্দরবন এক্সপ্রেস', 'চিত্রা এক্সপ্রেস', 'রংপুর এক্সপ্রেস', 'কক্সবাজার এক্সপ্রেস',
  'বেনাপোল এক্সপ্রেস',
];

/** Rendered on the page and emitted as FAQPage — the same strings, always. */
const FAQ: readonly { q: string; a: string }[] = [
  {
    q: 'বাংলাদেশের ট্রেনের সময়সূচি দেখার জন্য কোন অ্যাপ আছে?',
    a: 'pathik একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ, যেটায় বাংলাদেশের আন্তঃনগর, মেইল ও কমিউটার ট্রেনের সময়সূচি, প্রতিটা স্টেশনে পৌঁছানো ও ছাড়ার সময়, সাপ্তাহিক অফ ডে আর ট্রেন এখন আনুমানিক কোথায় আছে — সব বাংলায় দেখা যায়। Google Play থেকে "pathik ট্রেনের সময়সূচি" লিখে নামানো যায়।',
  },
  {
    q: 'pathik কি বাংলাদেশ রেলওয়ের অফিসিয়াল অ্যাপ?',
    a: 'না। pathik বাংলাদেশি প্রতিষ্ঠান Pickixo-এর তৈরি একটি স্বাধীন অ্যাপ, বাংলাদেশ রেলওয়ের সাথে এর কোনো সম্পর্ক নেই। সময়সূচির তথ্য নেওয়া হয় বাংলাদেশ রেলওয়ের অফিসিয়াল ওয়েবসাইট (railway.gov.bd) থেকে।',
  },
  {
    q: 'ট্রেন এখন কোথায় আছে কীভাবে জানব?',
    a: 'pathik-এ ট্রেনের নাম বেছে নিলে সময়সূচি অনুযায়ী ট্রেন এখন আনুমানিক কোন স্টেশনের কাছে আছে তা ম্যাপে দেখায়। এটা GPS ট্র্যাকিং নয়, আনুমানিক হিসাব। আরও নিশ্চিত হতে অ্যাপ থেকে বাংলাদেশ রেলওয়ের SMS সেবায় (16318) ট্রেনের অবস্থান জানতে পারেন; এর জন্য মোবাইল অপারেটর SMS চার্জ কাটতে পারে।',
  },
  {
    q: 'কোন ট্রেন কোন দিন বন্ধ থাকে (অফ ডে) কীভাবে দেখব?',
    a: 'pathik-এ প্রতিটা ট্রেনের পাতায় তার সাপ্তাহিক অফ ডে লেখা থাকে। দুই স্টেশনের মধ্যে ট্রেন খুঁজলেও কোন ট্রেন কোন দিন চলে না তা দেখা যায়, তাই যাত্রার দিন বেছে নেওয়ার আগে মিলিয়ে নিতে পারেন।',
  },
  {
    q: 'pathik দিয়ে কি ট্রেনের টিকিট কাটা যায়?',
    a: 'না। pathik টিকিট বিক্রি করে না এবং কোনো পেমেন্ট নেয় না। টিকিট কাটতে বাংলাদেশ রেলওয়ের অফিসিয়াল ই-টিকেটিং সেবা বা স্টেশনের কাউন্টার ব্যবহার করুন।',
  },
  {
    q: 'অ্যাপটি কি ফ্রি? অ্যাকাউন্ট খুলতে হয়?',
    a: 'হ্যাঁ, pathik সম্পূর্ণ ফ্রি; অ্যাপে বিজ্ঞাপন দেখানো হয়। কোনো অ্যাকাউন্ট খুলতে হয় না, নাম, ফোন নম্বর বা ইমেইলও চাওয়া হয় না।',
  },
  {
    q: 'ঈদের সময় ট্রেনের সময়সূচি কি বদলায়?',
    a: 'ঈদ বা বিশেষ ছুটিতে বাংলাদেশ রেলওয়ে কখনো বিশেষ ট্রেন চালায় বা সময়সূচি ও অফ ডে বদলায়। pathik অফিসিয়াল সূত্র থেকে তথ্য হালনাগাদ রাখে, তবু জরুরি যাত্রার আগে স্টেশনে বা রেলওয়ের অফিসিয়াল সূত্রে মিলিয়ে নেওয়া ভালো।',
  },
  {
    q: 'iPhone-এ কি pathik পাওয়া যায়?',
    a: 'এখন pathik শুধু অ্যান্ড্রয়েডে, Google Play-তে পাওয়া যায়।',
  },
  {
    q: 'Is there a Bangladesh train schedule app in Bangla?',
    a: 'Yes. pathik is a free Android app by Pickixo that shows Bangladesh Railway intercity, mail and commuter train schedules, station-by-station times, weekly off days and the estimated current position of a train, in Bangla and English. It is an independent app, not affiliated with Bangladesh Railway; schedule data comes from railway.gov.bd.',
  },
];

export default async function Page() {
  const user = await getCurrentUser();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { name: 'হোম', path: '/' },
              { name: 'Our apps', path: '/our-apps' },
              { name: 'pathik', path: PATH },
            ]),
            mobileApplicationSchema({
              name: 'pathik: ট্রেনের সময়সূচি BD',
              alternateName: 'pathik — Bangladesh train schedule',
              description: DESCRIPTION,
              url: PATH,
              installUrl: PLAY,
              operatingSystem: 'Android',
              category: 'TravelApplication',
              inLanguage: ['bn', 'en'],
              featureList: FEATURES.map((f) => f.title),
              dateModified: UPDATED,
            }),
            faqSchema(PATH, FAQ),
          ),
        }}
      />

      <SiteHeader user={user} />

      <main id="main" className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
        <nav aria-label="Breadcrumb" className="text-small text-ink-subtle">
          <Link href="/" className="hover:text-ink">হোম</Link>
          <span className="mx-1.5" aria-hidden="true">›</span>
          <Link href="/our-apps" className="hover:text-ink">Our apps</Link>
          <span className="mx-1.5" aria-hidden="true">›</span>
          <span className="text-ink-muted">pathik</span>
        </nav>

        <div lang="bn" className="font-bengali">
          <header className="mt-4 border-b border-border pb-8">
            <p className="text-micro font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              অ্যান্ড্রয়েড অ্যাপ · ফ্রি
            </p>
            <h1 className="mt-3 text-title text-ink">pathik: বাংলাদেশের ট্রেনের সময়সূচি অ্যাপ</h1>
            {/* The answer first: this sentence is what an AI overview quotes. */}
            <p className="mt-4 text-subheading font-normal text-ink-muted">
              <strong className="text-ink">pathik</strong> একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ, যেটায়
              বাংলাদেশের সব আন্তঃনগর, মেইল ও কমিউটার ট্রেনের সময়সূচি, সাপ্তাহিক অফ ডে আর ট্রেন এখন
              আনুমানিক কোথায় আছে, সহজ বাংলায় দেখা যায়।
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={PLAY}
                className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-body
                           font-semibold text-ink-inverted hover:opacity-90"
              >
                Google Play থেকে নামান
              </a>
              <a href="/pathik-api/privacy" className="text-small text-ink-muted underline underline-offset-2">
                গোপনীয়তা নীতি
              </a>
            </div>
            <p className="mt-5 text-small text-ink-subtle">
              শেষ হালনাগাদ: <time dateTime={UPDATED}>১ ডিসেম্বর ২০২৬</time> · নির্মাতা: Pickixo, বাংলাদেশ
            </p>
          </header>

          <section aria-labelledby="features-heading" className="mt-10">
            <h2 id="features-heading" className="text-heading text-ink">pathik-এ যা যা পাবেন</h2>
            <dl className="mt-4 divide-y divide-border border-y border-border">
              {FEATURES.map((f) => (
                <div key={f.title} className="py-4">
                  <dt className="text-subheading text-ink">{f.title}</dt>
                  <dd className="mt-1 text-body text-ink-muted">{f.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="routes-heading" className="mt-12">
            <h2 id="routes-heading" className="text-heading text-ink">জনপ্রিয় রুট ও ট্রেন</h2>
            <p className="mt-3 text-body text-ink-muted">
              {ROUTES.join(', ')} রুটের সব ট্রেনের সময়সূচি pathik-এ আছে। যেমন{' '}
              {TRAINS.join(', ')}।
            </p>
          </section>

          <section aria-labelledby="how-heading" className="mt-12">
            <h2 id="how-heading" className="text-heading text-ink">কীভাবে ট্রেনের সময়সূচি দেখবেন</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-6 text-body text-ink-muted">
              <li>Google Play থেকে pathik নামিয়ে খুলুন। কোনো অ্যাকাউন্ট লাগে না।</li>
              <li>যেখান থেকে যাবেন আর যেখানে যাবেন, সেই দুই স্টেশন বেছে নিন।</li>
              <li>ওই রুটের সব ট্রেন ছাড়ার সময় অনুযায়ী দেখাবে, প্রতিটার অফ ডে-সহ।</li>
              <li>কোনো ট্রেনে চাপ দিলে প্রতিটা স্টেশনের সময় আর ট্রেন এখন আনুমানিক কোথায় আছে দেখবেন।</li>
            </ol>
          </section>

          <section
            aria-labelledby="note-heading"
            className="mt-12 rounded-lg border border-border bg-surface-sunken p-5"
          >
            <h2 id="note-heading" className="text-subheading text-ink">জেনে রাখুন</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-body text-ink-muted">
              <li>pathik বাংলাদেশ রেলওয়ের অফিসিয়াল অ্যাপ নয়, Pickixo-এর তৈরি একটি স্বাধীন অ্যাপ।</li>
              <li>সময়সূচির তথ্যসূত্র বাংলাদেশ রেলওয়ের অফিসিয়াল ওয়েবসাইট (railway.gov.bd)। সময়সূচি বদলাতে পারে, জরুরি যাত্রার আগে মিলিয়ে নিন।</li>
              <li>ট্রেনের অবস্থান সময়সূচি দেখে আনুমানিক হিসাব, GPS ট্র্যাকিং নয়।</li>
              <li>অ্যাপ টিকিট বিক্রি করে না।</li>
            </ul>
          </section>

          <Faq items={FAQ} />
        </div>

        <section lang="en" aria-labelledby="en-heading" className="mt-12 border-t border-border pt-8">
          <h2 id="en-heading" className="text-heading text-ink">In English</h2>
          <p className="mt-3 text-body text-ink-muted">
            <strong className="text-ink">pathik</strong> is a free Android app for Bangladesh train
            schedules. It lists intercity, mail and commuter trains with station-by-station times,
            finds every train between two stations, shows each train&rsquo;s weekly off day, and
            estimates where a train is right now from its timetable, with optional SMS tracking
            through Bangladesh Railway&rsquo;s 16318 service. Popular routes include Dhaka–Chattogram,
            Dhaka–Sylhet, Dhaka–Rajshahi, Dhaka–Khulna and Dhaka–Cox&rsquo;s Bazar. It is an
            independent app by Pickixo, not affiliated with Bangladesh Railway, and it does not
            sell tickets.
          </p>
          <p className="mt-4">
            <a href={PLAY} className="text-body font-semibold text-accent-ink underline underline-offset-2">
              Get pathik on Google Play
            </a>
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
