/**
 * The rules every post must pass. Used by build.mjs (a broken post fails the
 * deploy) and by check.mjs (run before every commit). docs/BLOG.md explains
 * them in words.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const ROOT = new URL('..', import.meta.url).pathname;
export const POSTS_DIR = join(ROOT, 'content', 'posts');

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BLOCKS = new Set(['p', 'h2', 'h3', 'list', 'steps', 'note']);
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
export const ALLOWED_LINK =
  /^(\/[a-z0-9-]*\/?$|https:\/\/(pickixo\.com|guides\.pickixo\.com|play\.google\.com|apps\.apple\.com)\/)/;

/** Today's date in Bangladesh, where posts are written and dated. */
export function todayBd() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());
}

/** The app facts: pickixo.com/apps.json, or the committed snapshot if offline. */
export async function loadApps() {
  try {
    const r = await fetch('https://pickixo.com/apps.json', { signal: AbortSignal.timeout(8000) });
    if (r.ok) {
      const j = await r.json();
      if (Array.isArray(j.apps) && j.apps.length) return j.apps;
    }
  } catch { /* fall through to the snapshot */ }
  return JSON.parse(readFileSync(join(ROOT, 'apps.snapshot.json'), 'utf8')).apps;
}

function words(text) {
  // Bangla and English both split on whitespace well enough for a minimum.
  return text.replace(LINK, '$1').split(/\s+/).filter(Boolean).length;
}

function blockText(b) {
  return b.type === 'list' || b.type === 'steps' ? b.items.join(' ') : b.text;
}

/**
 * Load and check every post. Returns { posts, errors }; posts are sorted
 * newest first and include future-dated ones (the caller decides).
 */
export function loadPosts(apps) {
  const errors = [];
  const posts = [];
  const seen = new Set();
  const appSlugs = new Set(apps.map((a) => a.slug));
  if (!existsSync(POSTS_DIR)) return { posts, errors };

  for (const file of readdirSync(POSTS_DIR).filter((f) => f.endsWith('.json')).sort()) {
    const bad = (why) => errors.push(`${file}: ${why}`);
    let p;
    try {
      p = JSON.parse(readFileSync(join(POSTS_DIR, file), 'utf8'));
    } catch (e) {
      bad(`not valid JSON (${e.message})`);
      continue;
    }
    for (const k of ['slug', 'app', 'lang', 'title', 'description', 'published', 'updated', 'lead']) {
      if (typeof p[k] !== 'string' || !p[k].trim()) bad(`missing ${k}`);
    }
    if (errors.length && errors[errors.length - 1].startsWith(`${file}: missing`)) continue;

    if (!SLUG.test(p.slug)) bad(`slug "${p.slug}": use lowercase a-z, 0-9 and hyphens`);
    if (seen.has(p.slug)) bad(`slug "${p.slug}" is already used`);
    seen.add(p.slug);
    if (file !== `${p.published}-${p.slug}.json`) bad(`file must be named ${p.published}-${p.slug}.json`);
    if (p.lang !== 'bn' && p.lang !== 'en') bad('lang must be "bn" or "en"');
    if (!appSlugs.has(p.app)) bad(`app "${p.app}" is not in pickixo.com/apps.json`);
    if (!DATE.test(p.published) || !DATE.test(p.updated)) bad('dates must be YYYY-MM-DD');
    if (p.updated < p.published) bad('updated is before published');
    if (p.title.length > 75) bad(`title is ${p.title.length} characters; keep it under 75`);
    if (p.description.length < 70 || p.description.length > 170) {
      bad(`description is ${p.description.length} characters; keep it 70–170`);
    }
    if (!Array.isArray(p.body) || !p.body.length) {
      bad('body is empty');
      continue;
    }
    let total = words(p.lead);
    let h2 = 0;
    for (const b of p.body) {
      if (!BLOCKS.has(b.type)) { bad(`unknown block type "${b.type}"`); continue; }
      if ((b.type === 'list' || b.type === 'steps') && (!Array.isArray(b.items) || !b.items.length)) {
        bad(`${b.type} block has no items`);
        continue;
      }
      if (b.type !== 'list' && b.type !== 'steps' && typeof b.text !== 'string') { bad(`${b.type} block has no text`); continue; }
      if (b.type === 'h2') h2 += 1;
      const text = blockText(b);
      total += words(text);
      for (const m of text.matchAll(LINK)) {
        if (!ALLOWED_LINK.test(m[2])) bad(`link "${m[2]}" is not allowed (pickixo.com, guides.pickixo.com and the app stores only)`);
      }
    }
    if (h2 < 2) bad('needs at least 2 h2 headings');
    if (!Array.isArray(p.faq) || p.faq.length < 3 || p.faq.length > 6) bad('needs 3–6 FAQ items');
    else for (const f of p.faq) if (!f.q || !f.a) bad('every FAQ item needs q and a');
    const min = p.lang === 'bn' ? 450 : 550;
    if (total < min) bad(`about ${total} words; a post needs at least ${min}`);
    posts.push(p);
  }
  posts.sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : a.slug < b.slug ? -1 : 1));
  return { posts, errors };
}
