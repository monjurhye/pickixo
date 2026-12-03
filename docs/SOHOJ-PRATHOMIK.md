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
cannot stop screenshots. A paid, watermarked ("Pickixo") printable copy is
planned through the existing EPS checkout (`functions/api/eps/`).

## Known limitation

Next 14 client-side navigation fails on non-ASCII paths (it puts the path in
the ISO-8859-1-only `Next-Url` header) and falls back to a full page load. The
section's own pages therefore use plain `<a>` links. Links into the section
from elsewhere (header, other pages) still work, as a full load.
