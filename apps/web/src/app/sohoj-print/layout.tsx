import type { ReactNode } from 'react';
import '../সহজ-প্রাথমিক/sohoj.css';
import './print.css';

/**
 * সহজ প্রাথমিক — the paid print copy, one page per class, rendered only to
 * make the PDF (scripts/sohoj-print-pdf.mjs). It is never part of the public
 * site: scripts/build-static.mjs leaves this folder out of every static build.
 * No site header, no copy guard: this page exists to be printed.
 */
export default function SohojPrintLayout({ children }: { children: ReactNode }) {
  return <main className="sp-root sp-book" lang="bn">{children}</main>;
}
