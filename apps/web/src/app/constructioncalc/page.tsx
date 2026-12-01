import { AppLandingPage, appMetadata } from '@/components/apps/AppLandingPage';
import { appPage } from '@/lib/app-pages';

/** Words live in src/lib/app-pages.ts. */
const APP = appPage('/constructioncalc');

export const metadata = appMetadata(APP);

export default function Page() {
  return <AppLandingPage app={APP} />;
}
