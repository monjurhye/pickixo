/**
 * সহজ প্রাথমিক — make the paid print copies (one PDF per class) and the
 * sample pictures for their /shop pages.
 *
 *   1. npx next dev -p 3917            (in apps/web, Node 22)
 *   2. node scripts/sohoj-print-pdf.mjs [--base http://localhost:3917] [--out ~/sohoj-pdf]
 *   3. upload each PDF to the R2 bucket bound as PRODUCT_FILES, under the
 *      name in src/data/products.json ("file"):
 *        npx wrangler r2 object put pickixo-products/sohoj-prathomik/class-3-math.pdf \
 *          --file ~/sohoj-pdf/class-3-math.pdf --content-type application/pdf --remote
 *
 * The pages come from src/app/sohoj-print/[classId] (never published), printed
 * by headless Google Chrome. The PDFs are what buyers pay for: keep them out of
 * the repository and out of public/. Only the cover and three sample pages go
 * to public/shop/<slug>/. macOS only (Chrome path, and PDFKit for the samples).
 * Re-run it whenever the content is re-exported, and update "pages" in
 * products.json from what it prints.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const webRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, dflt) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : dflt;
};
const base = arg('base', 'http://localhost:3917');
const out = arg('out', join(homedir(), 'sohoj-pdf')).replace(/^~/, homedir());
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = join(out, '.chrome-profile');
mkdirSync(out, { recursive: true });

const classes = readdirSync(join(webRoot, 'src', 'data', 'sohoj')).filter((d) => /^class-\d$/.test(d)).sort();
for (const classId of classes) {
  const slug = `sohoj-prathomik-${classId}-math`;
  const pdf = join(out, `${classId}-math.pdf`);
  console.log(`[sohoj] ${classId}: printing…`);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=30000',
    `--user-data-dir=${profile}`, `--print-to-pdf=${pdf}`, `${base}/sohoj-print/${classId}`,
  ], { stdio: 'ignore', timeout: 600_000 });
  if (!existsSync(pdf)) throw new Error(`no PDF for ${classId}`);
  const pics = join(webRoot, 'public', 'shop', slug);
  mkdirSync(pics, { recursive: true });
  const info = execFileSync('swift', [join(webRoot, 'scripts', 'sohoj-pdf-pages.swift'), pdf, pics], { encoding: 'utf8' }).trim();
  console.log(`[sohoj] ${classId}: ${pdf} (${(statSync(pdf).size / 1e6).toFixed(1)} MB) ${info}`);
}
