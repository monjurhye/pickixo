import Link from 'next/link';
import type { Metadata } from 'next';
import { TextPage } from '@/components/layout/TextPage';
import { buildMetadata } from '@/lib/seo';
import { BUSINESS } from '@/lib/business';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing',
  description: 'What Pickixo software costs: free versions, and one-time Pro prices in US dollars.',
  path: '/pricing',
});

/** US App Store prices, checked on PRICES_CHECKED. Change them here when a store price changes. */
const PRICES_CHECKED = '2026-12-25';

type Plan = {
  name: string;
  what: string;
  href: string;
  platforms: string;
  free: string;
  paidName: string;
  price: string;
  paid: string[];
};

const PLANS: Plan[] = [
  {
    name: 'PlanTally',
    what: 'Measure construction drawings and turn them into a priced bid.',
    href: 'https://apps.apple.com/us/app/plantally-pdf-takeoff-measure/id6840292965',
    platforms: 'iPhone, iPad and Mac',
    free: '7-day trial with every feature. After it you can still open and view your projects.',
    paidName: 'Pro Lifetime',
    price: '$49.99',
    paid: ['New measurements, editing and exports after the trial', 'One purchase for iPhone, iPad and Mac'],
  },
  {
    name: 'ConstructionCalc',
    what: 'Feet, inch and fraction calculator for the job site.',
    href: 'https://apps.apple.com/us/app/constructioncalc-feet-inch/id6839244679',
    platforms: 'iPhone',
    free: 'Feet-inch calculator, concrete bags, right triangle and board feet, with a banner ad.',
    paidName: 'Pro',
    price: '$9.99',
    paid: ['Stair stringer and rafter calculators', 'Memory keys and unlimited history', 'No ads'],
  },
  {
    name: 'Keepreel',
    what: 'Turn photos and clips into a finished video.',
    href: 'https://apps.apple.com/us/app/keepreel-photo-video-maker/id6843243977',
    platforms: 'iPhone and iPad',
    free: 'Make videos with ads and a small “Made with Keepreel” tag.',
    paidName: 'Pro Lifetime',
    price: '$9.99',
    paid: ['Every template', 'No tag on any video', 'No ads'],
  },
  {
    name: 'Pickixo Music Player',
    what: 'Offline player with a 10-band equalizer.',
    href: 'https://apps.apple.com/us/app/pickixo-music-player/id6839740506',
    platforms: 'iPhone, iPad and Mac',
    free: '7-day trial with every feature.',
    paidName: 'Pro',
    price: '$9.99',
    paid: ['Playback after the trial, on all devices with the same Apple ID'],
  },
  {
    name: 'Polyscan',
    what: 'Offline document scanner with text recognition.',
    href: 'https://apps.apple.com/us/app/polyscan-offline-scanner-ocr/id6828965979',
    platforms: 'iPhone and Android',
    free: 'Every feature, with ads.',
    paidName: 'Remove ads',
    price: '$9.99',
    paid: ['No ads'],
  },
  {
    name: 'ArchiveX',
    what: 'File manager for zip and other archives.',
    href: 'https://apps.apple.com/us/app/archivex-file-manager/id6818710431',
    platforms: 'iPhone',
    free: 'Every feature, with ads.',
    paidName: 'Remove ads',
    price: '$4.99',
    paid: ['No ads'],
  },
];

export default function PricingPage() {
  return (
    <TextPage
      eyebrow="Software"
      title="Pricing"
      updated={PRICES_CHECKED}
      intro={<p>Start free. Pay once if you want more. None of these is a subscription.</p>}
    >
      <div className="not-prose mt-8 grid gap-5 sm:grid-cols-2">
        {PLANS.map((p) => (
          <section key={p.name} className="flex flex-col rounded-lg border border-border bg-surface p-6">
            <p className="text-heading font-semibold text-ink">{p.name}</p>
            <p className="mt-1 text-small text-ink-muted">{p.what}</p>
            <p className="mt-1 text-small text-ink-subtle">{p.platforms}</p>
            <p className="mt-5 text-ink">
              <span className="text-title font-semibold">{p.price}</span>{' '}
              <span className="text-small text-ink-muted">{p.paidName}, one-time</span>
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-small text-ink-muted">
              {p.paid.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mt-4 text-small text-ink-muted">
              <span className="font-semibold text-ink">Free:</span> {p.free}
            </p>
            <a
              href={p.href}
              className="mt-auto pt-5 text-small font-semibold text-accent-ink underline underline-offset-2"
            >
              Get {p.name} on the App Store
            </a>
          </section>
        ))}
      </div>

      <h2>About these prices</h2>
      <p>
        Prices are for the United States App Store, in US dollars. Your store
        shows the price in your own currency, with any tax, before you pay.
        These purchases are made inside the app and billed by the store.
      </p>
      <p>
        A Mac version of <Link href="/plantally">PlanTally</Link> sold directly on
        pickixo.com is in preparation, at a planned one-time price of $49.99. It
        is not on sale yet.
      </p>
      <p>
        Our other apps are free to download; see <Link href="/mobile-apps">our apps</Link>.
        Ebooks are sold separately in the <Link href="/shop">shop</Link>, priced in
        Bangladeshi taka.
      </p>

      <h2>Refunds and questions</h2>
      <p>
        See the <Link href="/refund-policy">refund policy</Link> and{' '}
        <Link href="/terms">terms of service</Link>, or email{' '}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
    </TextPage>
  );
}
