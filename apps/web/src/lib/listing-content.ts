import { apiFetchOrNull, type AppSummary, type Vertical } from '@/lib/api';
import { SUBMENUS } from '@/lib/verticals';

/**
 * Whether a section or submenu page has anything on it.
 *
 * A page that only says "Nothing here yet" is thin content: indexed, it tells
 * search engines and AI crawlers the site is padded with empty pages, which
 * costs the real ones trust. So an empty listing is `noindex` and stays out of
 * the sitemap, and the moment a product lands in it, it becomes indexable
 * again with no one having to remember to flip a switch.
 *
 * `null` from the API means "could not ask", not "empty". That case counts as
 * having content, so a brief API outage on the server build never de-indexes
 * a page that is actually full.
 */

export async function subMenuApps(vertical: string, slug: string): Promise<AppSummary[] | null> {
  return apiFetchOrNull<AppSummary[]>(
    `/apps?vertical=${vertical}&category=${slug}&limit=100`,
    { revalidate: 300 },
  );
}

export async function verticalApps(vertical: string): Promise<AppSummary[] | null> {
  return apiFetchOrNull<AppSummary[]>(`/apps?vertical=${vertical}&limit=100`, { revalidate: 300 });
}

export async function subMenuHasContent(vertical: string, slug: string): Promise<boolean> {
  const apps = await subMenuApps(vertical, slug);
  return apps === null || apps.length > 0;
}

/**
 * A section page has content if it lists products of its own, or if any of
 * its submenu entries leads somewhere real: an entry with its own `href` is a
 * built page, and an entry without one counts only if it has products.
 */
export async function verticalHasContent(vertical: string): Promise<boolean> {
  const apps = await verticalApps(vertical);
  if (apps === null || apps.length > 0) return true;
  const submenu = SUBMENUS[vertical as Vertical] ?? [];
  if (submenu.some((s) => s.href)) return true;
  const checks = await Promise.all(submenu.map((s) => subMenuHasContent(vertical, s.slug)));
  return checks.some(Boolean);
}
