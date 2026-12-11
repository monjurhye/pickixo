'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Keeps <html lang> right after client-side navigation.
 *
 * Built pages already carry the right lang (scripts/set-page-lang.mjs), but
 * moving between pages in the browser keeps the same <html> element, so going
 * from the English homepage to a Bangla pay-scale page would leave it at "en".
 * Same rule as the build step: Bangla letters in <main> outnumber Latin ones.
 */
export function LangSync() {
  const pathname = usePathname();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const text = document.getElementById('main')?.innerText ?? '';
      const bn = (text.match(/[ঀ-৿]/g) || []).length;
      const en = (text.match(/[A-Za-z]/g) || []).length;
      document.documentElement.lang = bn > en ? 'bn' : 'en';
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
}
