'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Holds an exam-copy ledger (Ledger.tsx). Its rows must stay on one line each,
 * or the "=" signs and the digits stop lining up, so on a narrow phone a wide
 * ledger is shrunk to fit, down to 66 %, rather than having its numbers cut
 * off at the edge. Anything still wider scrolls sideways.
 */
export function FitWidth({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const inner = el?.firstElementChild as HTMLElement | null | undefined;
    if (!el || !inner) return undefined;
    const fit = () => {
      inner.style.fontSize = '';
      // twice: padding does not shrink with the text, so one pass can fall a few pixels short
      for (let i = 0; i < 2; i += 1) {
        const need = inner.scrollWidth;
        const have = el.clientWidth;
        if (need <= have) return;
        const now = parseFloat(inner.style.fontSize) || 100;
        inner.style.fontSize = `${Math.max(66, Math.floor((now * have) / need))}%`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return <div ref={box} className="sp-lgw">{children}</div>;
}
