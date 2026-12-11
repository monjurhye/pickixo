/**
 * Give each built page the language it is actually written in.
 *
 * The root layout renders <html lang="en"> for every page, because a static
 * build has no request to look at and Next allows one root layout per tree.
 * Most of the site is not English, though: the pay-scale and salary pages,
 * সহজ প্রাথমিক and the kids' games are Bangla. Telling search engines and AI
 * crawlers they are English makes them misjudge which queries those pages
 * answer, and screen readers then read Bangla with an English voice.
 *
 * So after the build, each HTML file's <main> text is counted: if Bangla
 * letters outnumber Latin ones, the page is marked lang="bn" and its og:locale
 * becomes bn_BD. Deciding from the text rather than from a list of paths means
 * a new Bangla page is labelled correctly without anyone remembering to add it.
 *
 * Client-side navigation does not re-render <html>; LangSync
 * (src/components/LangSync.tsx) applies the same rule in the browser for that.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BANGLA = /[ঀ-৿]/g;
const LATIN = /[A-Za-z]/g;

/** The language a page's HTML is written in: 'bn' or 'en'. */
export function detectLang(html) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const text = (mainMatch ? mainMatch[1] : html)
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ');
  const bn = (text.match(BANGLA) || []).length;
  const en = (text.match(LATIN) || []).length;
  return bn > en ? 'bn' : 'en';
}

/** Rewrite one page's HTML for its language. Returns the HTML unchanged for English. */
export function applyLang(html) {
  if (detectLang(html) !== 'bn') return html;
  return html
    .replace(/<html([^>]*?)\slang="en"/i, '<html$1 lang="bn"')
    .replace(/(<meta[^>]+property="og:locale"[^>]+content=")en_US(")/i, '$1bn_BD$2');
}

/** Walk out/ and relabel every Bangla page. Returns how many were changed. */
export function setPageLangs(outDir) {
  let changed = 0;
  (function walk(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) { walk(full); continue; }
      if (!entry.name.endsWith('.html')) continue;
      const html = readFileSync(full, 'utf8');
      const next = applyLang(html);
      if (next !== html) {
        writeFileSync(full, next);
        changed += 1;
      }
    }
  })(outDir);
  return changed;
}
