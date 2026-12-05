# সহজ প্রাথমিক (pickixo.com/সহজ-প্রাথমিক)

Class 1–5 primary math, explained the way a teacher would, with the exam-copy
answer first, 🔊 read-aloud (browser voice) and a quiz per chapter. Static
pages, part of this site's normal static build.

| URL | Page |
|---|---|
| `/সহজ-প্রাথমিক` | class picker |
| `/সহজ-প্রাথমিক/class-N/math` | chapter list |
| `/সহজ-প্রাথমিক/class-N/math/chNN` | chapter: reading + quiz |

## Where things live

- Pages: `apps/web/src/app/সহজ-প্রাথমিক/` (layout, CSS, three pages)
- Components: `apps/web/src/components/sohoj/` (reader, column/long-division drawing, quiz, read-aloud, copy/print guard)
- Loader: `apps/web/src/lib/sohoj/content.ts` (reads JSON from disk at build time; chapter text is never bundled into client JS)
- Content: `apps/web/src/data/sohoj/<class>/` and illustrations in `apps/web/public/sohoj-art/`

## Updating the content

The content is written in a separate project (Primary Preparation/content-work)
against its `schema.md`. Never edit the JSON here by hand. Re-export instead:

```bash
python3 tools/export_web.py ~/path/to/pickixo/apps/web
```

The exporter skips any chapter that fails the content validator, and strips
internal fields (reviewNotes, verify, noVerify, imagePrompt, sourcePages).

## Read-only

`Protect` blocks selection, copy/cut, right-click, drag and the copy / save /
print shortcuts; browser print shows only a notice. This raises the bar but
cannot stop screenshots.

## Paid print copy

Each class's whole math book is sold as one A4 PDF for ৳99 (a "Pickixo"
watermark on every page), through the normal shop and EPS checkout:

- Products: `sohoj-prathomik-class-N-math` in `apps/web/src/data/products.json`
  (price, page count, R2 file name `sohoj-prathomik/class-N-math.pdf`).
  Shop copy: the `SOHOJ_CLASSES` loop in `src/app/shop/[slug]/page.tsx`.
- Class and chapter pages show a "buy the print copy" box
  (`components/sohoj/PrintOffer.tsx`) while the product exists.
- The book itself is rendered by `src/app/sohoj-print/[classId]` (cover,
  contents, each chapter's reading, a worksheet and the answers). That route only
  works under `next dev` and is removed from every static build
  (`scripts/build-static.mjs`), so the book is never online for free.
- Making the PDFs, after re-exporting content (macOS, Chrome, Node 22):

```bash
npx next dev -p 3917            # in apps/web, keep it running
node scripts/sohoj-print-pdf.mjs --out ~/sohoj-pdf
npx wrangler r2 object put pickixo-products/sohoj-prathomik/class-3-math.pdf --file ~/sohoj-pdf/class-3-math.pdf --content-type application/pdf --remote
```

  The script also writes the cover and sample pages to `public/shop/<slug>/`
  and prints each PDF's page count for `products.json`. Never commit the PDFs.

## Known limitation

Next 14 client-side navigation fails on non-ASCII paths (it puts the path in
the ISO-8859-1-only `Next-Url` header) and falls back to a full page load. The
section's own pages therefore use plain `<a>` links. Links into the section
from elsewhere (header, other pages) still work, as a full load.
