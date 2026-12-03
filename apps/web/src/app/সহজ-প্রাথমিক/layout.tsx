import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { Protect } from '@/components/sohoj/Protect';
import { getCurrentUser } from '@/lib/session';
import './sohoj.css';

/** সহজ প্রাথমিক: every page is read-only (see Protect). */
export default async function SohojLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  return (
    <>
      <SiteHeader user={user} />
      <main id="main" className="sp-root" lang="bn">
        <Protect>{children}</Protect>
      </main>
      <SiteFooter />
    </>
  );
}
