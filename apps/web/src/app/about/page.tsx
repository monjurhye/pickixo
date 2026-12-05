import Link from 'next/link';
import type { Metadata } from 'next';
import { TextPage } from '@/components/layout/TextPage';
import { buildMetadata } from '@/lib/seo';
import { BUSINESS, BUSINESS_NAME } from '@/lib/business';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description: 'Pickixo is a software studio in Bangladesh, founded by Md. Monjurul Hye, that makes iPhone, iPad, Mac and Android apps, free calculators and the সহজ প্রাথমিক learning site.',
  path: '/about',
});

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
      <h3>Who owns Pickixo?</h3>
      <p>Md. Monjurul Hye (মোঃ মনজুরুল হাই), from Mohanganj, Netrokona. <Link href="/experience">More about him</Link>.</p>
      <h3>Where can I download Pickixo apps?</h3>
      <p>On Google Play and the Apple App Store. Every app, with its store link, is on <Link href="/our-apps">our apps page</Link>.</p>
      <h3>Is সহজ প্রাথমিক free?</h3>
      <p>Yes. Reading the lessons online is free; a printed copy can be ordered for a fee.</p>

      <h2>Get in touch</h2>
      <p>
        Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>, or see the{' '}
        <Link href="/contact">contact page</Link> for our address and phone number.
      </p>
    </TextPage>
  );
}
