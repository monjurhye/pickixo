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

## Exam-copy answers in the teacher's format (class 3)

A teacher marked up two printed pages (December 2026) with how the answer
under "📝 পরীক্ষার খাতায় যেভাবে লিখবে" must be written, for every word problem:

```
উত্তর:
    বাগানে আম ছিল   = ৮৬৫টি
(−) আম বিক্রি হলো   = ৪৩২ "
    ───────────────────────
    বাগানে আম থাকল  = ৪৩৩টি
উত্তর: ৪৩৩টি আম।
```

"label = value" lines, the "=" signs and the digits lined up, the sign in front
of the last row, a rule, the result; a word or unit repeated from the row above
is a ditto mark; and **no যাচাই**. Multiplication and division keep the
`১টি খাতার দাম = ২০ টাকা` / `∴ ৬টি খাতার দাম = (২০ × ৬) টাকা` / `= ১২০ টাকা`
layout with the "=" signs lined up, plus the column or long-division drawing.

These answers are **not** in the export. They live in
`apps/web/src/data/sohoj-exam/class-3.json`, which `getChapter()` applies on
top of the exported chapter:

- `exams` — the rewritten answers (93 for class 3), keyed `chNN/bNN` or
  `chNN/qNN`. Each keeps the problem it was written for and `was`, a
  fingerprint of the exported answer it replaces; if content-work changes
  either, the exported answer is shown again instead of a stale one.
- `rules` — for every other answer of the class: open with `উত্তর:` instead of
  `সমাধান:`, and leave out `যাচাই` lines.
- `texts` — the "পরীক্ষায় ১০ এ ১০ পেতে" tips, rewritten to teach this format.

Format and read-aloud text: `src/lib/sohoj/examFormat.ts`; drawing:
`components/sohoj/Ledger.tsx` (shrinks to fit a phone, `FitWidth.tsx`).
After any change, and after every re-export of class 3:

```bash
npm run test:sohoj-exam    # in apps/web
```

It recomputes every sum, difference, continuation (`(২০ × ৬) টাকা` → `১২০ টাকা`),
quotient and remainder, middle step and column from the written lines, and
fails on an entry whose problem or exported answer has changed since it was
written. Long term this format belongs in content-work's schema; until then,
a re-export does not touch this file.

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
- Page count (print.css): the worksheet follows the chapter without a page
  break and runs in two columns, as does the answer key (which still starts on
  its own page, away from the questions); an example may run on to the next
  page, but its problem stays with its exam box and the box stays whole;
  pictures are at most 44 mm tall. Type sizes are unchanged. Together that cut
  the class 3 book by about a fifth (roughly 350 → 270 pages) in a local test
  render, and the other classes by 15–24 %.

## Known limitation

Next 14 client-side navigation fails on non-ASCII paths (it puts the path in
the ISO-8859-1-only `Next-Url` header) and falls back to a full page load. The
section's own pages therefore use plain `<a>` links. Links into the section
from elsewhere (header, other pages) still work, as a full load.
