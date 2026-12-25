import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { getCurrentUser } from '@/lib/session';
import {
  appStoreLink, playLink, storeUrls, type AppPage, type Lang,
} from '@/lib/app-pages';
import {
  breadcrumbSchema, buildMetadata, faqSchema, jsonLd, mobileApplicationSchema,
} from '@/lib/seo';

/**
 * One page per store app: the page a search engine or an AI answer quotes
 * when someone asks for an app that does what ours does.
 *
 * Built answer-first: the lead sentence under the title says what the app is
 * in one breath, because that is the sentence an AI overview lifts. All the
 * words live in src/lib/app-pages.ts; this file only lays them out.
 */

const UI: Record<Lang, {
  features: string; notes: string; faq: string; get: string;
  play: string; appStore: string; privacy: string; support: string;
  updated: string; maker: string; home: string; apps: string;
}> = {
  bn: {
    features: 'যা যা পাবেন', notes: 'জেনে রাখুন', faq: 'সাধারণ জিজ্ঞাসা',
    get: 'নামান', play: 'Google Play থেকে নামান', appStore: 'App Store থেকে নামান',
    privacy: 'গোপনীয়তা নীতি', support: 'সহায়তা', updated: 'শেষ হালনাগাদ',
    maker: 'নির্মাতা: Pickixo, বাংলাদেশ', home: 'হোম', apps: 'আমাদের অ্যাপ',
  },
  en: {
    features: 'What it does', notes: 'Good to know', faq: 'Questions',
    get: 'Get it', play: 'Get it on Google Play', appStore: 'Download on the App Store',
    privacy: 'Privacy policy', support: 'Support', updated: 'Last updated',
    maker: 'Made by Pickixo, Bangladesh', home: 'Home', apps: 'Our apps',
  },
};

function formatDate(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(iso));
}

export function appMetadata(app: AppPage): Metadata {
  return buildMetadata({
    title: app.title,
    description: app.description,
    path: app.path,
    modifiedTime: app.updated,
  });
}

export async function AppLandingPage({ app }: { app: AppPage }) {
  const user = await getCurrentUser();
  const t = UI[app.lang];
  const other = UI[app.other.lang];
  const play = playLink(app);
  const ios = appStoreLink(app);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { name: t.home, path: '/' },
              { name: t.apps, path: '/mobile-apps' },
              { name: app.name, path: app.path },
            ]),
            mobileApplicationSchema({
              name: app.storeName,
              ...(app.storeName !== app.name ? { alternateName: app.name } : {}),
              description: app.description,
              url: app.path,
              storeUrls: storeUrls(app),
              operatingSystem: [play && 'Android', ios && 'iOS'].filter(Boolean).join(', '),
              category: app.category,
              free: app.free,
              inLanguage: app.languages,
              featureList: app.features.map((f) => f.title),
              dateModified: app.updated,
            }),
            faqSchema(app.path, app.faq),
          ),
        }}
      />

      <SiteHeader user={user} />

      <main id="main" className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
        <nav aria-label="Breadcrumb" className="text-small text-ink-subtle">
          <Link href="/" className="hover:text-ink">{t.home}</Link>
          <span className="mx-1.5" aria-hidden="true">›</span>
          <Link href="/mobile-apps" className="hover:text-ink">{t.apps}</Link>
          <span className="mx-1.5" aria-hidden="true">›</span>
          <span className="text-ink-muted">{app.name}</span>
        </nav>

        <div lang={app.lang} className={app.lang === 'bn' ? 'font-bengali' : undefined}>
          <header className="mt-4 border-b border-border pb-8">
            <p className="text-micro font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              {app.eyebrow}
            </p>
            <h1 className="mt-3 text-title text-ink">{app.h1}</h1>
            <p className="mt-4 text-subheading font-normal text-ink-muted">{app.lead}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {play ? (
                <a href={play} className="inline-flex items-center rounded-full bg-ink px-5 py-2.5
                                          text-body font-semibold text-ink-inverted hover:opacity-90">
                  {t.play}
                </a>
              ) : null}
              {ios ? (
                <a href={ios} className={play
                  ? 'inline-flex items-center rounded-full border border-border-strong px-5 py-2.5 text-body font-semibold text-ink hover:bg-surface-sunken'
                  : 'inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-body font-semibold text-ink-inverted hover:opacity-90'}>
                  {t.appStore}
                </a>
              ) : null}
            </div>

            <p className="mt-4 text-small text-ink-muted">{app.pricing}</p>
            <p className="mt-2 text-small text-ink-subtle">
              {t.updated}: <time dateTime={app.updated}>{formatDate(app.updated, app.lang)}</time>
              {' · '}{t.maker}
              {app.privacy ? <> · <a href={app.privacy} className="underline underline-offset-2">{t.privacy}</a></> : null}
              {app.support ? <> · <a href={app.support} className="underline underline-offset-2">{t.support}</a></> : null}
            </p>
          </header>

          <section aria-labelledby="features-heading" className="mt-10">
            <h2 id="features-heading" className="text-heading text-ink">{t.features}</h2>
            <dl className="mt-4 divide-y divide-border border-y border-border">
              {app.features.map((f) => (
                <div key={f.title} className="py-4">
                  <dt className="text-subheading text-ink">{f.title}</dt>
                  <dd className="mt-1 text-body text-ink-muted">{f.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          {app.sections?.map((s, i) => (
            <section key={s.heading} aria-labelledby={`s${i}-heading`} className="mt-12">
              <h2 id={`s${i}-heading`} className="text-heading text-ink">{s.heading}</h2>
              <p className="mt-3 text-body text-ink-muted">{s.body}</p>
            </section>
          ))}

          {app.howTo ? (
            <section aria-labelledby="how-heading" className="mt-12">
              <h2 id="how-heading" className="text-heading text-ink">{app.howTo.heading}</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-6 text-body text-ink-muted">
                {app.howTo.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </section>
          ) : null}

          {app.notes.length > 0 ? (
            <section aria-labelledby="notes-heading"
                     className="mt-12 rounded-lg border border-border bg-surface-sunken p-5">
              <h2 id="notes-heading" className="text-subheading text-ink">{t.notes}</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-body text-ink-muted">
                {app.notes.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </section>
          ) : null}

          {/* Rendered open-able but present in the HTML, and emitted as
              FAQPage from the very same strings. */}
          <section aria-labelledby="faq-heading" className="mt-12">
            <h2 id="faq-heading" className="text-heading text-ink">{t.faq}</h2>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {app.faq.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="cursor-pointer list-none text-subheading text-ink marker:hidden">
                    <span className="flex items-start justify-between gap-4">
                      {item.q}
                      <span aria-hidden="true"
                            className="shrink-0 text-ink-subtle transition-transform group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-2 whitespace-pre-line text-body text-ink-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <section lang={app.other.lang} aria-labelledby="other-heading"
                 className={`mt-12 border-t border-border pt-8 ${app.other.lang === 'bn' ? 'font-bengali' : ''}`}>
          <h2 id="other-heading" className="text-heading text-ink">{app.other.heading}</h2>
          <p className="mt-3 text-body text-ink-muted">{app.other.body}</p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {play ? <a href={play} className="text-body font-semibold text-accent-ink underline underline-offset-2">{other.play}</a> : null}
            {ios ? <a href={ios} className="text-body font-semibold text-accent-ink underline underline-offset-2">{other.appStore}</a> : null}
          </p>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
