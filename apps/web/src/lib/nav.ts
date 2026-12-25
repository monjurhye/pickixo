import { IS_STATIC_SITE } from './static-site';
import { SUBMENUS, submenuHref } from './verticals';

/**
 * The header menu, desktop and mobile. Kept apart from SUBMENUS so that a
 * menu-only choice (what shows in the dropdowns) does not change the section
 * pages or the sitemap, which also read SUBMENUS.
 */
export interface NavLink {
  name: string;
  nameBn?: string;
  href: string;
}

export interface NavItem extends NavLink {
  sub?: NavLink[];
}

/** Next 14 cannot client-navigate a non-ASCII path (e.g. /সহজ-প্রাথমিক), so
 *  those need a plain <a>. */
export const needsPlainAnchor = (href: string) => /[^\x00-\x7f]/.test(href) || href.startsWith('http');

const jobs: NavLink[] = (SUBMENUS.jobs ?? [])
  .filter((s) => s.slug !== 'pay-scale-2026')
  .map((s) => ({ name: s.name, nameBn: s.nameBn, href: submenuHref('jobs', s) }));

export const HEADER_NAV: NavItem[] = [
  { name: 'Home', nameBn: 'হোম', href: '/' },
  ...(IS_STATIC_SITE ? [] : [{ name: 'Jobs', nameBn: 'চাকরি', href: '/jobs', sub: jobs }]),
  {
    name: 'Education',
    nameBn: 'শিক্ষা',
    href: '/education',
    sub: [{ name: 'Primary', nameBn: 'সহজ প্রাথমিক', href: '/সহজ-প্রাথমিক' }],
  },
  {
    name: 'Shop',
    nameBn: 'শপ',
    href: '/shop',
    sub: [
      { name: 'iOS App Without a Mac', nameBn: 'ই-বুক (PDF)', href: '/shop/ios-app-without-mac-bangla' },
      { name: 'Class 1 Math PDF', nameBn: '১ম শ্রেণির গণিত', href: '/shop/sohoj-prathomik-class-1-math' },
      { name: 'Class 2 Math PDF', nameBn: '২য় শ্রেণির গণিত', href: '/shop/sohoj-prathomik-class-2-math' },
      { name: 'Class 3 Math PDF', nameBn: '৩য় শ্রেণির গণিত', href: '/shop/sohoj-prathomik-class-3-math' },
      { name: 'Class 4 Math PDF', nameBn: '৪র্থ শ্রেণির গণিত', href: '/shop/sohoj-prathomik-class-4-math' },
      { name: 'Class 5 Math PDF', nameBn: '৫ম শ্রেণির গণিত', href: '/shop/sohoj-prathomik-class-5-math' },
      { name: 'Amazon finds', nameBn: 'অ্যামাজন পণ্য', href: 'https://shop.pickixo.com' },
    ],
  },
  { name: 'App Guides', nameBn: 'অ্যাপ গাইড', href: 'https://guides.pickixo.com' },
  { name: 'My Experience', nameBn: 'আমার অভিজ্ঞতা', href: '/experience' },
];
