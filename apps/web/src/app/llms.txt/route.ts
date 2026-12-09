import { APP_PAGES } from '@/lib/app-pages';
import { PUBLISHED as GUIDES, guidePath } from '@/lib/guides';
import { SITE_URL, SITE_DESCRIPTION, ORGANIZATION_PROFILES, FOUNDER_PROFILES } from '@/lib/seo';

/**
 * /llms.txt: a plain summary of Pickixo for AI assistants and their crawlers
 * (the llmstxt.org format). Built from the same app list as the app pages and
 * the sitemap, so a new app shows up here without editing this file.
 */
export const dynamic = 'force-static';

export function GET() {
  const u = (p: string) => `${SITE_URL}${encodeURI(p)}`;
  const apps = APP_PAGES.map((a) => `- [${a.name}](${u(a.path)}): ${a.lead.replace(/\s+/g, ' ').trim()}`);
  const body = [
    '# Pickixo',
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    'Pickixo (Bangla: পিকিক্সো) is run from Mohanganj, Netrokona, Bangladesh by its founder, Md. Monjurul Hye (মোঃ মনজুরুল হাই), who builds the apps with AI. Its apps are published on Google Play and the Apple App Store. Support: support@pickixo.com.',
    '',
    '## About',
    '',
    `- [About Pickixo](${u('/about')}): what Pickixo is and who runs it`,
    `- [Founder: Md. Monjurul Hye](${u('/experience')}): AI, Android and iOS apps, education products`,
    `- [All apps](${u('/our-apps')}): every Pickixo app on Google Play and the App Store`,
    '',
    '## Apps',
    '',
    ...apps,
    '',
    '## Education',
    '',
    `- [সহজ প্রাথমিক](${u('/সহজ-প্রাথমিক')}): free Bangla lessons, worked math solutions and exam suggestions for Class 1–5, following the NCTB textbooks`,
    '',
    '## Free tools',
    '',
    `- [Bangladesh govt salary calculator 2026](${u('/govt-salary-calculator-bangladesh')}): salary by grade under the 2026 pay scale`,
    `- [Pay scale 2026](${u('/pay-scale-2026')}): the full grade table`,
    `- [Banking calculators](${u('/banking')}): FDR, DPS and savings certificate profit`,
    '',
    // Published guides only; the section appears with the first one.
    ...(GUIDES.length > 0
      ? ['## Guides', '', ...GUIDES.map((g) => `- [${g.name}](${u(guidePath(g))}): ${g.lead}`), '']
      : []),
    '## Profiles',
    '',
    ...[...ORGANIZATION_PROFILES, ...FOUNDER_PROFILES].map((p) => `- ${p}`),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
