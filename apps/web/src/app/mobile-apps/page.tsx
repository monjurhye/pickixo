import type { Metadata } from 'next';
import { TextPage } from '@/components/layout/TextPage';
import { buildMetadata } from '@/lib/seo';
import { PLAY_APPS, PLAY_DEVELOPER_URL, playUrl } from '@/lib/play-apps';
import { APP_STORE_APPS, appStoreUrl } from '@/lib/app-store-apps';
import { pageForAppStoreId, pageForPlayId } from '@/lib/app-pages';

export const metadata: Metadata = buildMetadata({
  title: 'Our iPhone and Android apps',
  description: 'Pickixo apps on the App Store and Google Play — Polyscan, ArchiveX, Khamar Bondhu, ConstructionCalc, PlanTally, Ludo Tiger and more — with each Android app’s privacy policy.',
  path: '/mobile-apps',
});

/** The app's name, linked to its own page on this site when it has one. */
function AppName({ name, page }: { name: string; page?: string }) {
  return page ? <a href={page}>{name}</a> : <>{name}</>;
}

export default function MobileAppsPage() {
  return (
    <TextPage
      eyebrow="App Store and Google Play"
      title="iPhone and Android apps"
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
        {APP_STORE_APPS.map((app) => {
          const page = pageForAppStoreId(app.id);
          return (
            <li key={app.id} className="border-b border-border py-4">
              <p className="text-subheading text-ink">
                <AppName name={app.name} page={page} />
                {app.nameBn ? <span lang="bn" className="ml-2 text-small font-normal text-ink-muted">{app.nameBn}</span> : null}
              </p>
              <p className="mt-1">{app.blurb}</p>
              <p className="mt-1 text-small">
                {page ? <><a href={page}>About the app</a> · </> : null}
                <a href={appStoreUrl(app.id)}>Download on the App Store</a>
              </p>
            </li>
          );
        })}
      </ul>

      <h2 id="android">On Google Play (Android)</h2>
      <ul className="!list-none !pl-0">
        {PLAY_APPS.map((app) => {
          const page = pageForPlayId(app.id);
          return (
            <li key={app.id} className="border-b border-border py-4">
              <p className="text-subheading text-ink">
                <AppName name={app.name} page={page} />
                {app.nameBn ? <span lang="bn" className="ml-2 text-small font-normal text-ink-muted">{app.nameBn}</span> : null}
              </p>
              <p className="mt-1">{app.blurb}</p>
              <p className="mt-1 text-small">
                {page ? <><a href={page}>About the app</a> · </> : null}
                <a href={playUrl(app.id)}>Get it on Google Play</a>
                {app.privacy ? <> · <a href={app.privacy}>Privacy policy</a></> : null}
              </p>
            </li>
          );
        })}
      </ul>
    </TextPage>
  );
}
