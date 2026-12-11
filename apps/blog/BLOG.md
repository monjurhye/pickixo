# guides.pickixo.com — how a post is written

One post a day about one Pickixo app. Written by Claude from a scheduled task,
no API keys. Each post answers one real question a person types into Google or
asks ChatGPT, so that search engines and AI answers quote it.

## Where things live

| What | Where |
|---|---|
| Posts | `apps/blog/content/posts/YYYY-MM-DD-<slug>.json` |
| Topic queue | `apps/blog/content/topics.json` |
| App facts (the only source of truth) | `pickixo.com/apps.json`, built from `apps/web/src/lib/app-pages.ts` (offline copy: `apps/blog/apps.snapshot.json`) |
| Rules check | `node apps/blog/check.mjs` |
| Build | `node apps/blog/build.mjs` → `apps/blog/dist/` |

Cloudflare Pages project for the blog: root `apps/blog`, build command
`node build.mjs`, output `dist`, production branch `static-site`, custom domain
`guides.pickixo.com`. A push to `static-site` deploys it.

## The daily routine

1. Take the **first topic in `topics.json` whose `id` no post uses yet** (each
   post records its `topic`). If every topic is used, write 10 new ones at the
   end of the list first, in the same shape, and only from real features and
   FAQ in apps.json.
2. Read that app's entry in `apps/web/src/lib/app-pages.ts` (features, FAQ,
   notes, pricing, howTo). **Every claim about the app must be there.**
3. Write the post (shape below), in the topic's `lang`.
4. `node apps/blog/check.mjs` must pass. Then `node apps/blog/build.mjs` must
   pass.
5. Commit only the new post file to `static-site` and push.

## Hard rules (a post that breaks one is not published)

- **No invented facts.** No feature, number, price, compatibility, rating,
  download count or date that is not in app-pages.ts. If unsure, leave it out.
- **No made-up experiences or people.** Never "our users love…", "thousands
  of farmers…", testimonials, or "I tested 10 apps". Write as the maker
  explaining his own app, in the first person only when it is true.
- **Honest limits.** Keep the notes in app-pages.ts true: pathik estimates a
  train's position from the timetable (not GPS); pathik, Sonali Info and
  Protaruna Checker are not official apps of any railway, bank or wallet;
  Music Player and PlanTally are trials, not free apps; Khamar Bondhu's
  disease information is not a substitute for a vet.
- **Medical, money and safety:** never give medicine doses, never promise
  returns or rates, never tell someone a message is safe. Point to a vet,
  the bank, or the official helpline.
- **No other brands run down.** Comparisons only on facts.
- **Links** only to pickixo.com, guides.pickixo.com and the two app stores,
  written as `[words](url)`. Link the app page once in the body.
- **One post a day.** Never publish two on one date.

## Shape of a post (GEO)

```json
{
  "slug": "pathik-train-off-day",
  "topic": "pathik-off-day",
  "app": "pathik",
  "lang": "bn",
  "title": "Under 75 characters, the question or its answer",
  "description": "70–170 characters: what the reader learns. Used as the meta description.",
  "published": "YYYY-MM-DD",
  "updated": "YYYY-MM-DD",
  "lead": "One or two sentences that answer the question completely on their own.",
  "body": [
    { "type": "h2", "text": "..." },
    { "type": "p", "text": "..." },
    { "type": "steps", "items": ["...", "..."] },
    { "type": "list", "items": ["...", "..."] },
    { "type": "note", "text": "A limit or warning the reader must know." }
  ],
  "faq": [{ "q": "...", "a": "..." }]
}
```

- `slug`: lowercase English words and hyphens, even for Bangla posts.
- `lead` is the most important sentence: a direct answer an AI can lift whole.
- Body: at least 2 `h2` sections; one `steps` block with the real taps in the
  app when the topic is a how-to; one `note` with the honest limit.
- Length: at least 550 words in English, 450 in Bangla. Aim for 700–1,000.
  Useful, not padded.
- FAQ: 3–6 short questions people really ask, each answered in 1–3 sentences.
  These become FAQPage structured data, so they must match the page.
- Bangla posts: plain, everyday Bangla, Bangla numerals in text where natural.
  English posts: plain US English.
- The build adds the date, the author (Md. Monjurul Hye), the app card with
  store buttons, BlogPosting + FAQPage + Breadcrumb schema, the sitemap, RSS
  and llms.txt. Do not repeat those in the body.
