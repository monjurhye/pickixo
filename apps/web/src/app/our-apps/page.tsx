import type { Metadata } from 'next';
import { TextPage } from '@/components/layout/TextPage';
import { buildMetadata } from '@/lib/seo';
import { PLAY_APPS, PLAY_DEVELOPER_URL, playUrl } from '@/lib/play-apps';
import { APP_STORE_APPS, appStoreUrl } from '@/lib/app-store-apps';

export const metadata: Metadata = buildMetadata({
  title: 'Our iPhone and Android apps',
  description: 'Pickixo apps on the App Store and Google Play — Polyscan, ArchiveX, Khamar Bondhu, ConstructionCalc, Ludo Tiger and more — with each Android app’s privacy policy.',
  path: '/our-apps',
});

export default function OurAppsPage() {
  return (
    <TextPage
      eyebrow="App Store and Google Play"
      title="Our apps"
      intro={
        <p>
          Every app we publish for iPhone and Android. You can also see our
          Android apps on{' '}
          <a href={PLAY_DEVELOPER_URL} className="text-accent-ink underline underline-offset-2">our Google Play developer page</a>.
        </p>
      }
    >
      <h2 id="iphone">On the App Store (iPhone)</h2>
      <ul className="!list-none !pl-0">
        {APP_STORE_APPS.map((app) => (
          <li key={app.id} className="border-b border-border py-4">
            <p className="text-subheading text-ink">
              {app.name}
              {app.nameBn ? <span lang="bn" className="ml-2 text-small font-normal text-ink-muted">{app.nameBn}</span> : null}
            </p>
            <p className="mt-1">{app.blurb}</p>
            <p className="mt-1 text-small">
              <a href={appStoreUrl(app.id)}>Download on the App Store</a>
            </p>
          </li>
        ))}
      </ul>

      <h2 id="android">On Google Play (Android)</h2>
      <ul className="!list-none !pl-0">
        {PLAY_APPS.map((app) => (
          <li key={app.id} className="border-b border-border py-4">
            <p className="text-subheading text-ink">
              {app.page ? <a href={app.page}>{app.name}</a> : app.name}
              {app.nameBn ? <span lang="bn" className="ml-2 text-small font-normal text-ink-muted">{app.nameBn}</span> : null}
            </p>
            <p className="mt-1">{app.blurb}</p>
            <p className="mt-1 text-small">
              {app.page ? <><a href={app.page}>About {app.name}</a> · </> : null}
              <a href={playUrl(app.id)}>Get it on Google Play</a>
              {app.privacy ? <> · <a href={app.privacy}>Privacy policy</a></> : null}
            </p>
          </li>
        ))}
      </ul>
    </TextPage>
  );
}
