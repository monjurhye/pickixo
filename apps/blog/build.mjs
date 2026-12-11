/**
 * Builds guides.pickixo.com (Pickixo Guides) into dist/: plain HTML files, no framework, no API.
 *
 *   node apps/blog/build.mjs
 *
 * Cloudflare Pages: root directory apps/blog, build command `node build.mjs`,
 * output directory `dist`. App facts come from pickixo.com/apps.json (falling
 * back to apps.snapshot.json), so a post can never contradict an app's page.
 */
import { mkdirSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadApps, loadPosts, todayBd, ALLOWED_LINK } from './lib/rules.mjs';

const SITE = 'https://guides.pickixo.com';
const MAIN = 'https://pickixo.com';
const OUT = join(ROOT, 'dist');
const ORG_ID = `${MAIN}/#organization`;
const FOUNDER_ID = `${MAIN}/#founder`;

const apps = await loadApps();
const { posts: all, errors } = loadPosts(apps);
if (errors.length) {
  console.error('[blog] build stopped, fix these first:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
const today = todayBd();
const posts = all.filter((p) => p.published <= today);
const appBy = Object.fromEntries(apps.map((a) => [a.slug, a]));

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = (o) => JSON.stringify({ '@context': 'https://schema.org', '@graph': o }).replace(/</g, '\\u003c');

/** Text with [words](url) links; only allowed targets become links. */
function inline(text) {
  let out = '';
  let last = 0;
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    out += esc(text.slice(last, m.index));
    const href = m[2].startsWith('/') ? `${SITE}${m[2]}` : m[2];
    out += ALLOWED_LINK.test(m[2]) ? `<a href="${esc(href)}">${esc(m[1])}</a>` : esc(m[1]);
    last = m.index + m[0].length;
  }
  return out + esc(text.slice(last));
}

const UI = {
  bn: {
    home: 'ব্লগ', by: 'লিখেছেন', published: 'প্রকাশ', updated: 'হালনাগাদ', faq: 'সাধারণ জিজ্ঞাসা',
    about: 'এই লেখা যে অ্যাপ নিয়ে', seeApp: 'অ্যাপের বিস্তারিত', play: 'Google Play থেকে নামান',
    appStore: 'App Store থেকে নামান', more: 'এই অ্যাপ নিয়ে আরও লেখা', all: 'সব লেখা',
  },
  en: {
    home: 'Blog', by: 'By', published: 'Published', updated: 'Updated', faq: 'Questions',
    about: 'The app this post is about', seeApp: 'See the app page', play: 'Get it on Google Play',
    appStore: 'Download on the App Store', more: 'More about this app', all: 'All posts',
  },
};

function date(iso, lang, short = false) {
  return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    day: 'numeric', month: short ? 'short' : 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(iso));
}

const CSS = `
:root{--bg:#f8f5ef;--surface:#fffdf9;--ink:#1d1a16;--muted:#5b544b;--subtle:#857c70;--border:#e6dfd3;--accent:#a3472c}
@media (prefers-color-scheme:dark){:root{--bg:#16130f;--surface:#1e1a15;--ink:#f1ece4;--muted:#c4bbae;--subtle:#968c7f;--border:#332d25;--accent:#e08a6a}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 Inter,"Noto Sans Bengali",system-ui,sans-serif}
:lang(bn){font-family:"Noto Sans Bengali",Inter,system-ui,sans-serif}
a{color:var(--accent);text-underline-offset:2px}
.wrap{max-width:46rem;margin:0 auto;padding:0 1.1rem}
header.site{border-bottom:1px solid var(--border)}header.site .wrap{display:flex;align-items:center;justify-content:space-between;height:3.6rem}
.brand{font-weight:700;color:var(--ink);text-decoration:none}.brand span{color:var(--accent)}
nav.top a{color:var(--muted);text-decoration:none;margin-left:1rem;font-size:.92rem}
.eyebrow{font-size:.75rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--subtle);margin:2rem 0 0}
.eyebrow a{color:inherit;text-decoration:none}
h1{font-size:2.05rem;line-height:1.2;margin:.6rem 0 0}h2{font-size:1.4rem;margin:2.4rem 0 0}h3{font-size:1.1rem;margin:1.6rem 0 0}
.lead{font-size:1.18rem;color:var(--muted);margin:1rem 0 0}.meta{font-size:.88rem;color:var(--subtle);margin:1rem 0 0}
.head{border-bottom:1px solid var(--border);padding-bottom:1.8rem}
article p,article li{color:var(--muted)}article li{margin:.35rem 0}
.note{border:1px solid var(--border);background:var(--surface);border-radius:12px;padding:.8rem 1rem;font-size:.95rem}
.card{margin:3rem 0 0;border:1px solid var(--border);background:var(--surface);border-radius:14px;padding:1.2rem}
.card .name{font-size:1.15rem;font-weight:600;margin:.4rem 0 0}.card p{margin:.3rem 0 0;color:var(--muted);font-size:.95rem}
.btns{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1rem}.btn{display:inline-block;border-radius:999px;padding:.5rem 1rem;font-weight:600;font-size:.9rem;text-decoration:none;background:var(--ink);color:var(--bg)}
.btn.alt{background:transparent;color:var(--ink);border:1px solid var(--border)}
ul.posts{list-style:none;padding:0;margin:1.5rem 0 0}ul.posts li{border-bottom:1px solid var(--border);padding:1.2rem 0}
ul.posts h2{font-size:1.15rem;margin:.25rem 0 0}ul.posts h2 a{color:var(--ink);text-decoration:none}ul.posts p{margin:.3rem 0 0;color:var(--muted)}
.small{font-size:.85rem;color:var(--subtle)}.chips a{display:inline-block;margin:.25rem .4rem 0 0;padding:.2rem .7rem;border:1px solid var(--border);border-radius:999px;font-size:.85rem;color:var(--muted);text-decoration:none}
footer.site{border-top:1px solid var(--border);margin-top:4rem;padding:1.6rem 0 3rem;font-size:.88rem;color:var(--subtle)}footer.site a{color:var(--muted)}
`;

function page({ lang, title, description, path, head = '', body, schema, index = true, type = 'website', extraMeta = '' }) {
  const url = `${SITE}${path}`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${index ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow'}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Pickixo Guides">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${MAIN}/og.png">
<meta property="og:locale" content="${lang === 'bn' ? 'bn_BD' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
${extraMeta}
<link rel="alternate" type="application/rss+xml" title="Pickixo Guides" href="${SITE}/feed.xml">
<link rel="icon" href="${MAIN}/icon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+Bengali:wght@400;600;700&display=swap">
<style>${CSS}</style>
${schema ? `<script type="application/ld+json">${ld(schema)}</script>` : ''}
${head}
</head>
<body>
<header class="site"><div class="wrap"><a class="brand" href="${SITE}/">Pickixo <span>Guides</span></a>
<nav class="top"><a href="${MAIN}/our-apps">Apps</a><a href="${MAIN}/">pickixo.com</a></nav></div></header>
<main id="main" class="wrap">
${body}
</main>
<footer class="site"><div class="wrap">
<p>Written by <a href="${MAIN}/experience">Md. Monjurul Hye</a>, founder of <a href="${MAIN}/">Pickixo</a>, a software studio in Mohanganj, Netrokona, Bangladesh.</p>
<p><a href="${SITE}/">All posts</a> · <a href="${SITE}/feed.xml">RSS</a> · <a href="${MAIN}/about">About Pickixo</a> · <a href="${MAIN}/privacy">Privacy</a> · <a href="${MAIN}/contact">Contact</a></p>
</div></footer>
</body>
</html>
`;
}

const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});
const postUrl = (p) => `${SITE}/${p.slug}/`;
const listItem = (p) => `<li lang="${p.lang}">
<p class="small"><time datetime="${p.published}">${date(p.published, p.lang, true)}</time> · ${esc(appBy[p.app].name)}</p>
<h2><a href="${postUrl(p)}">${esc(p.title)}</a></h2>
<p>${esc(p.description)}</p></li>`;

function renderBlock(b) {
  switch (b.type) {
    case 'h2': return `<h2>${esc(b.text)}</h2>`;
    case 'h3': return `<h3>${esc(b.text)}</h3>`;
    case 'list': return `<ul>${b.items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`;
    case 'steps': return `<ol>${b.items.map((t) => `<li>${inline(t)}</li>`).join('')}</ol>`;
    case 'note': return `<p class="note">${inline(b.text)}</p>`;
    default: return `<p>${inline(b.text)}</p>`;
  }
}

function write(rel, text) {
  const file = join(OUT, rel);
  mkdirSync(join(file, '..'), { recursive: true });
  writeFileSync(file, text);
}

// ---------------------------------------------------------------- build
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

for (const p of posts) {
  const app = appBy[p.app];
  const t = UI[p.lang];
  const url = postUrl(p);
  const related = posts.filter((q) => q.app === p.app && q.slug !== p.slug).slice(0, 3);
  const schema = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#post`,
      mainEntityOfPage: url,
      url,
      headline: p.title,
      description: p.description,
      datePublished: p.published,
      dateModified: p.updated,
      inLanguage: p.lang,
      image: `${MAIN}/og.png`,
      author: { '@type': 'Person', '@id': FOUNDER_ID, name: 'Md. Monjurul Hye', url: `${MAIN}/experience` },
      publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'Pickixo', url: `${MAIN}/` },
      about: { '@type': 'MobileApplication', '@id': `${app.url}#app`, name: app.storeName, url: app.url },
    },
    breadcrumb([{ name: 'Pickixo Guides', url: `${SITE}/` }, { name: p.title, url }]),
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
  const buttons = [
    `<a class="btn alt" href="${app.url}">${t.seeApp}</a>`,
    app.play ? `<a class="btn" href="${esc(app.play)}">${t.play}</a>` : '',
    app.appStore ? `<a class="btn" href="${esc(app.appStore)}">${t.appStore}</a>` : '',
  ].join('');
  const body = `<article>
<div class="head">
<p class="eyebrow"><a href="${SITE}/app/${app.slug}/">${esc(app.name)}</a></p>
<h1>${esc(p.title)}</h1>
<p class="lead">${esc(p.lead)}</p>
<p class="meta">${t.by} <a href="${MAIN}/experience">Md. Monjurul Hye</a> · ${t.published}: <time datetime="${p.published}">${date(p.published, p.lang)}</time>${
    p.updated !== p.published ? ` · ${t.updated}: <time datetime="${p.updated}">${date(p.updated, p.lang)}</time>` : ''}</p>
</div>
${p.body.map(renderBlock).join('\n')}
<h2>${t.faq}</h2>
${p.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n')}
<aside class="card"><p class="eyebrow" style="margin:0">${t.about}</p>
<p class="name"><a href="${app.url}">${esc(app.storeName)}</a></p><p>${esc(app.lead)}</p>
<div class="btns">${buttons}</div></aside>
${related.length ? `<h2>${t.more}</h2><ul>${related.map((q) => `<li><a href="${postUrl(q)}">${esc(q.title)}</a></li>`).join('')}</ul>` : ''}
</article>`;
  write(`${p.slug}/index.html`, page({
    lang: p.lang, title: `${p.title} · Pickixo Guides`, description: p.description, path: `/${p.slug}/`,
    body, schema, type: 'article',
    extraMeta: `<meta property="article:published_time" content="${p.published}"><meta property="article:modified_time" content="${p.updated}">`,
  }));
}

// one page per app that has posts
const appsWithPosts = apps.filter((a) => posts.some((p) => p.app === a.slug));
for (const app of appsWithPosts) {
  const list = posts.filter((p) => p.app === app.slug);
  const t = UI[app.lang];
  write(`app/${app.slug}/index.html`, page({
    lang: app.lang,
    title: `${app.name}: guides and answers · Pickixo Guides`,
    description: `${app.description}`.slice(0, 160),
    path: `/app/${app.slug}/`,
    schema: [breadcrumb([{ name: 'Pickixo Guides', url: `${SITE}/` }, { name: app.name, url: `${SITE}/app/${app.slug}/` }])],
    body: `<div class="head"><p class="eyebrow"><a href="${SITE}/">${t.all}</a></p>
<h1>${esc(app.name)}</h1><p class="lead">${esc(app.lead)}</p>
<p class="meta"><a href="${app.url}">${t.seeApp} →</a></p></div>
<ul class="posts">${list.map(listItem).join('')}</ul>`,
  }));
}

// home
write('index.html', page({
  lang: 'en',
  title: 'Pickixo Guides: guides to Pickixo apps',
  description: 'Short, practical guides to Pickixo apps (pathik, Khamar Bondhu, Polyscan, PlanTally and more), one a day, from the person who builds them.',
  path: '/',
  index: posts.length > 0,
  schema: [{
    '@type': 'Blog', '@id': `${SITE}/#blog`, name: 'Pickixo Guides', url: `${SITE}/`, inLanguage: ['en', 'bn'],
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'Pickixo', url: `${MAIN}/` },
    blogPost: posts.slice(0, 20).map((p) => ({ '@id': `${postUrl(p)}#post` })),
  }],
  body: `<div class="head"><p class="eyebrow">Pickixo Guides · ব্লগ</p>
<h1>Guides to Pickixo apps</h1>
<p class="lead">Short, practical guides to our apps, one a day, written by the person who builds them.</p>
<p class="lead" lang="bn">আমাদের অ্যাপগুলো কীভাবে আরও ভালোভাবে ব্যবহার করবেন, প্রতিদিন একটা ছোট গাইড।</p>
${appsWithPosts.length ? `<p class="chips">${appsWithPosts.map((a) => `<a href="${SITE}/app/${a.slug}/">${esc(a.name)}</a>`).join('')}</p>` : ''}
</div>
${posts.length ? `<ul class="posts">${posts.map(listItem).join('')}</ul>` : '<p>The first post is on its way.</p>'}`,
}));

write('404.html', page({
  lang: 'en', title: 'Not found · Pickixo Guides', description: 'This page does not exist.', path: '/404', index: false,
  body: `<div class="head"><h1>Page not found</h1><p class="lead"><a href="${SITE}/">See all posts</a></p></div>`,
}));

// sitemap, robots, feed, llms.txt
const urls = [
  ...(posts.length ? [{ loc: `${SITE}/`, lastmod: posts[0].updated }] : []),
  ...posts.map((p) => ({ loc: postUrl(p), lastmod: p.updated })),
  ...appsWithPosts.map((a) => ({ loc: `${SITE}/app/${a.slug}/`, lastmod: posts.find((p) => p.app === a.slug).updated })),
];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Pickixo Guides</title><link>${SITE}/</link><description>Guides to Pickixo apps</description>
${posts.slice(0, 30).map((p) => `<item><title>${esc(p.title)}</title><link>${postUrl(p)}</link><guid>${postUrl(p)}</guid><pubDate>${new Date(`${p.published}T03:00:00Z`).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`).join('\n')}
</channel></rss>
`);
write('llms.txt', [
  '# Pickixo Guides',
  '',
  '> Practical guides to the apps made by Pickixo, a software studio in Bangladesh. Posts are in Bangla or English, matching the app.',
  '',
  `Written by Md. Monjurul Hye, founder of Pickixo (${MAIN}). App facts on every post come from the app's own page on pickixo.com.`,
  '',
  '## Posts',
  '',
  ...posts.slice(0, 100).map((p) => `- [${p.title}](${postUrl(p)}): ${p.description}`),
  '',
].join('\n'));
copyFileSync(join(ROOT, 'static', '_headers'), join(OUT, '_headers'));

console.log(`[blog] ${posts.length} post(s) live, ${all.length - posts.length} scheduled; ${urls.length} sitemap URLs → dist/`);
