# Guides (/guides) and affiliate links

English comparison guides at pickixo.com/guides, earning through three
affiliate programmes: Amazon Associates (US), AliExpress Portals and AppSumo
(on impact.com).

## Where things live

| What | File |
|---|---|
| Every store link, and the rules a link must pass | `apps/web/src/lib/affiliate.ts` |
| The guides' words, drafts included | `apps/web/src/lib/guides.ts` |
| One guide's layout | `apps/web/src/components/guides/GuideArticle.tsx` |
| Store button, disclosure | `apps/web/src/components/guides/` |
| Pages | `apps/web/src/app/guides/` |

The sitemap and `/llms.txt` list published guides on their own.

## Adding a link

1. Make the link in the store's own dashboard:
   - Amazon: SiteStripe on amazon.com, with the guides tracking ID selected.
   - AliExpress: Portals → Link Generator, with the guides Tracking ID. Run the
     product through Portals' link checker first: some stores pay nothing.
   - AppSumo: impact.com → the AppSumo programme → create a link to the deal page.
2. Add it to `LINKS` in `affiliate.ts` under a short id, and use that id in a
   guide's `pick` block.

Amazon links go straight to Amazon (no redirects through pickixo.com, no
third-party shorteners), never sit next to a hand-written price, and stay out of
emails. Product photos from Amazon may only come from Amazon's API.

## Drafts and publishing

`published: false` builds only on Cloudflare Pages preview branches (and in
local dev), shows a draft notice and is noindex. Set `published: true` to put a
guide on pickixo.com. The build then refuses the guide if any of its links is
missing, goes to the wrong store, or (Amazon) lacks `AMAZON_TAG`; the message
names what to fix.

Every fact needs a source in `sources`, and every price says when it was
checked. Write what we compared, not that we tested something we did not use.
