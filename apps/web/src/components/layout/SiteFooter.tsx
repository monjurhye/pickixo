import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { SHOWN_VERTICALS } from '@/lib/verticals';
import { BUSINESS, BUSINESS_NAME } from '@/lib/business';

const COMPANY = [
  { href: '/about', label: 'About' },
  { href: '/our-apps', label: 'Digital products' },
  { href: '/mobile-apps', label: 'iPhone and Android apps' },
  { href: '/experience', label: 'My experience' },
  { href: 'https://guides.pickixo.com', label: 'App guides', external: true },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
  { href: '/shop', label: 'Shop: ebooks & tools' },
  { href: 'https://shop.pickixo.com', label: 'Amazon finds', external: true },
];

const LEGAL = [
  { href: '/terms', label: 'Terms of service' },
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/refund-policy', label: 'Refund & return policy' },
];

/** The founder's social profiles, as simple-icons paths (24x24). */
const SOCIAL = [
  {
    label: 'Facebook',
    href: 'https://web.facebook.com/mdmonjurulhye',
    d: 'M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/monjurhye/',
    d: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/md-monjurul-hye-monjurhye-8a25b2454/',
    d: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  },
  {
    label: 'Reddit',
    href: 'https://www.reddit.com/user/Pickixo/',
    d: 'M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm6.67 13.6c.03.18.04.36.04.54 0 2.74-3.19 4.97-7.13 4.97s-7.13-2.23-7.13-4.97c0-.18.01-.37.04-.55a1.73 1.73 0 1 1 1.9-2.83 8.7 8.7 0 0 1 4.77-1.51l.9-4.23a.37.37 0 0 1 .44-.29l2.98.63a1.22 1.22 0 1 1-.13.62l-2.65-.56-.8 3.8a8.67 8.67 0 0 1 4.7 1.51 1.73 1.73 0 1 1 2.11 2.87zM8.68 13.3a1.22 1.22 0 1 0 2.44 0 1.22 1.22 0 0 0-2.44 0zm6.8 3.25a.32.32 0 0 0-.45-.45c-.63.63-1.84.85-3.03.85s-2.4-.22-3.03-.85a.32.32 0 0 0-.45.45c.8.8 2.3 1.04 3.48 1.04s2.68-.24 3.48-1.04zm-.16-2.03a1.22 1.22 0 1 0 0-2.44 1.22 1.22 0 0 0 0 2.44z',
  },
];

function FooterList({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string; external?: boolean }[];
}) {
  return (
    <div>
      <p className="text-micro font-semibold uppercase tracking-[0.12em] text-ink-subtle">
        {title}
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            {item.external ? (
              <a href={item.href} className="text-small text-ink-muted hover:text-ink">
                {item.label}
              </a>
            ) : (
              <Link href={item.href} className="text-small text-ink-muted hover:text-ink">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The footer carries every section, the company pages and the policies, so all
 * of them are one click from any page — which is also what a payment gateway's
 * reviewer looks for first.
 */
export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border-strong bg-surface-sunken">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <LogoMark className="h-6 w-6" />
              <span className="font-display text-[1.25rem] font-medium text-ink">Pickixo</span>
            </div>
            <p className="mt-3 max-w-xs text-small text-ink-muted">
              Apps, games and useful tools, made in Bangladesh.
            </p>
            <p className="mt-4 text-small text-ink-muted">
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-ink">
                {BUSINESS.email}
              </a>
              {BUSINESS.phone ? (
                <>
                  <br />
                  <a href={`tel:${BUSINESS.phone.replace(/[^+\d]/g, '')}`} className="hover:text-ink">
                    {BUSINESS.phone}
                  </a>
                </>
              ) : null}
            </p>
            <ul aria-label="Social profiles" className="mt-5 flex items-center gap-2">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="me noopener noreferrer" aria-label={s.label}
                     title={s.label}
                     className="flex h-9 w-9 items-center justify-center rounded-full border border-border
                                bg-surface text-ink-muted transition-colors hover:border-accent hover:text-accent-ink">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
                      <path d={s.d} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterList
            title="Sections"
            items={SHOWN_VERTICALS.filter((v) => v.slug !== 'banking').map((v) => ({ href: `/${v.slug}`, label: v.name }))}
          />
          <FooterList title="Company" items={COMPANY} />
          <FooterList title="Policies" items={LEGAL} />
        </div>

        {/* EPS's own "Pay with … Verified by EPS" banner, as EPS asks merchants to show it. */}
        <div className="mt-12">
          {/* eslint-disable @next/next/no-img-element */}
          <picture className="block dark:hidden">
            <source media="(min-width: 768px)" srcSet="/eps/footer-desktop-light.png" />
            <img src="/eps/footer-mobile-light.png" loading="lazy" decoding="async" className="h-auto w-full"
                 alt="Pay with Visa, Mastercard, American Express, DBBL Nexus, Rocket, Cellfin, mobile banking and more. Verified by EPS (Easy Payment System)." />
          </picture>
          <picture className="hidden dark:block">
            <source media="(min-width: 768px)" srcSet="/eps/footer-desktop-dark.png" />
            <img src="/eps/footer-mobile-dark.png" loading="lazy" decoding="async" className="h-auto w-full"
                 alt="Pay with Visa, Mastercard, American Express, DBBL Nexus, Rocket, Cellfin, mobile banking and more. Verified by EPS (Easy Payment System)." />
          </picture>
          {/* eslint-enable @next/next/no-img-element */}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6
                        text-micro text-ink-subtle sm:flex-row sm:items-center
                        sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS_NAME}</p>
          {BUSINESS.tradeLicenceNo ? <p>Trade licence {BUSINESS.tradeLicenceNo}</p> : null}
        </div>
      </div>
    </footer>
  );
}
