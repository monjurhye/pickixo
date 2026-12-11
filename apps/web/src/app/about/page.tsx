import Link from 'next/link';
import type { Metadata } from 'next';
import { TextPage } from '@/components/layout/TextPage';
import {
  buildMetadata, jsonLd, absoluteUrl, organizationSchema, founderSchema, breadcrumbSchema,
  faqSchema, ORGANIZATION_ID, WEBSITE_ID,
} from '@/lib/seo';
import { BUSINESS, BUSINESS_NAME } from '@/lib/business';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description: 'Pickixo is a software studio in Bangladesh, founded by Md. Monjurul Hye, that makes iPhone, iPad, Mac and Android apps, free calculators and the সহজ প্রাথমিক learning site.',
  path: '/about',
});

/**
 * The quick answers, in one list: the page renders them and the FAQPage markup
 * is built from the same items, so the markup never says more than a visitor
 * can read. Plain-text answers here; the rendered version adds the links.
 */
const QUICK_ANSWERS = [
  {
    q: 'Who owns Pickixo?',
    a: 'Md. Monjurul Hye (মোঃ মনজুরুল হাই), from Mohanganj, Netrokona, Bangladesh.',
    link: { href: '/experience', label: 'More about him' },
  },
  {
    q: 'Where is Pickixo based?',
    a: 'In Tengaora, Mohanganj, Netrokona 2446, Bangladesh.',
  },
  {
    q: 'Is Pickixo a registered business?',
    a: `Yes. Pickixo is registered in Bangladesh under trade licence no. ${BUSINESS.tradeLicenceNo}.`,
  },
  {
    q: 'Where can I download Pickixo apps?',
    a: 'On Google Play and the Apple App Store. Every app, with its store link, is on the Pickixo apps page.',
    link: { href: '/our-apps', label: 'Our apps page' },
  },
  {
    q: 'Is সহজ প্রাথমিক free?',
    a: 'Yes. Reading the lessons online is free; a printable PDF of each class can be bought for a fee.',
  },
  {
    q: 'How do I contact Pickixo?',
    a: `Email ${BUSINESS.email}${BUSINESS.phone ? ` or call ${BUSINESS.phone}` : ''}.`,
    link: { href: '/contact', label: 'Contact page' },
  },
] as const;

export default function AboutPage() {
  return (
    <TextPage
      eyebrow="About"
      title="What is Pickixo?"
      intro={
        <p>
          Pickixo (পিকিক্সো) is a small software studio in Bangladesh that makes iPhone, iPad, Mac and
          Android apps, free calculators, and সহজ প্রাথমিক, a Bangla learning site for Class 1–5. It was
          founded by <Link href="/experience">Md. Monjurul Hye</Link>, who builds the apps with AI.
        </p>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            {
              '@type': 'AboutPage',
              '@id': absoluteUrl('/about'),
              url: absoluteUrl('/about'),
              name: 'About Pickixo',
              isPartOf: { '@id': WEBSITE_ID },
              about: { '@id': ORGANIZATION_ID },
              mainEntity: { '@id': ORGANIZATION_ID },
              inLanguage: 'en',
            },
            organizationSchema(),
            founderSchema(),
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
            ]),
            faqSchema('/about', QUICK_ANSWERS),
          ),
        }}
      />

      <h2>What we make</h2>
      <ul>
        <li><strong>iOS apps</strong> on the App Store — <Link href="/plantally">PlanTally</Link>, <Link href="/polyscan">Polyscan</Link>, <Link href="/archivex">ArchiveX</Link>, <Link href="/constructioncalc">ConstructionCalc</Link>, <Link href="/khamar-bondhu">Khamar Bondhu</Link> and <Link href="/music-player">Music Player</Link>.</li>
        <li><strong>Android apps and games</strong> on Google Play — <Link href="/our-apps">see the list</Link>.</li>
        <li><strong>সহজ প্রাথমিক</strong> — free Bangla lessons, worked math solutions and exam suggestions for Class 1–5, at <Link href="/সহজ-প্রাথমিক">pickixo.com/সহজ-প্রাথমিক</Link>.</li>
        <li><strong>Free tools in the browser</strong> — the 2026 pay-scale and salary calculators, banking calculators, and learning games for young children and Class 2.</li>
        <li><strong>Digital products</strong> — listed with their prices in the <Link href="/shop">shop</Link>.</li>
        <li><strong>Pickixo Shop</strong> — hand-picked products at <a href="https://shop.pickixo.com">shop.pickixo.com</a>, bought on Amazon.</li>
      </ul>

      <h2>Who we are</h2>
      <p>
        {BUSINESS.legalName ? <><strong>{BUSINESS_NAME}</strong> is </> : <>Pickixo is </>}
        a business registered in Bangladesh
        {BUSINESS.tradeLicenceNo ? <> (trade licence no. {BUSINESS.tradeLicenceNo})</> : null}
        {BUSINESS.proprietor ? <>, run by {BUSINESS.proprietor}</> : null}.
      </p>

      <h2>Quick answers</h2>
      {QUICK_ANSWERS.map((item) => (
        <div key={item.q}>
          <h3>{item.q}</h3>
          <p>
            {item.a}
            {'link' in item ? <> <Link href={item.link.href}>{item.link.label}</Link>.</> : null}
          </p>
        </div>
      ))}

      <h2>Get in touch</h2>
      <p>
        Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>, or see the{' '}
        <Link href="/contact">contact page</Link> for our address and phone number.
      </p>
    </TextPage>
  );
}
