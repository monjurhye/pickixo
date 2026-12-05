'use client';

import { useEffect, type ReactNode } from 'react';

/**
 * Read-only area: no text selection, copy, cut, drag, right-click menu, or the
 * copy / save / print / view-source shortcuts. Printing from the browser shows
 * only a notice (see `.sp-print-note` in sohoj.css); a printable copy, with a
 * Pickixo watermark on every page, is sold separately.
 *
 * This raises the bar; it cannot stop screenshots or someone determined.
 * Inputs and textareas (quiz answers) keep working normally.
 */
export function Protect({ children }: { children: ReactNode }) {
  useEffect(() => {
    const editable = (t: EventTarget | null) =>
      t instanceof HTMLElement && !!t.closest('input, textarea, select, [contenteditable="true"]');
    const block = (e: Event) => { if (!editable(e.target)) e.preventDefault(); };
    const keys = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      const k = e.key.toLowerCase();
      if (mod && ['p', 's', 'u'].includes(k)) { e.preventDefault(); return; }
      if (mod && ['c', 'x', 'a'].includes(k) && !editable(e.target)) e.preventDefault();
    };
    const evs = ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'] as const;
    evs.forEach((ev) => document.addEventListener(ev, block));
    document.addEventListener('keydown', keys);
    document.documentElement.classList.add('sp-protected');
    return () => {
      evs.forEach((ev) => document.removeEventListener(ev, block));
      document.removeEventListener('keydown', keys);
      document.documentElement.classList.remove('sp-protected');
    };
  }, []);

  return (
    <>
      <div className="sp-print-note" aria-hidden="true">
        এই পাতা প্রিন্ট করা যায় না। প্রিন্টযোগ্য কপি (Pickixo জলছাপসহ) পাওয়া যাবে pickixo.com/shop-এ।
      </div>
      <div className="sp-noprint">{children}</div>
    </>
  );
}
