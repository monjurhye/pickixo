'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchBox } from '@/components/layout/SearchBox';
import { Button } from '@/components/ui/Button';
import { HEADER_NAV, needsPlainAnchor, type NavLink } from '@/lib/nav';
import type { User } from '@/lib/api';
import { cn } from '@/lib/utils';
import { IS_STATIC_SITE } from '@/lib/static-site';

/** A menu link: next/link where it can, a plain <a> for non-ASCII or other-site paths. */
function NavAnchor({ item, className, onClick, children, ...rest }: {
  item: NavLink; className: string; onClick?: () => void; children: React.ReactNode;
  'aria-current'?: 'page';
}) {
  return needsPlainAnchor(item.href) ? (
    <a href={item.href} className={className} onClick={onClick} {...rest}>{children}</a>
  ) : (
    <Link href={item.href} className={className} onClick={onClick} {...rest}>{children}</Link>
  );
}

/**
 * The one header, on every page (§6): the user should always know where they
 * are, how to search, and how to get back.
 *
 * Kept to six sections plus search and account. Putting all eight verticals up
 * here would leave no room for the search field, which is the thing people
 * actually arrive wanting.
 */
export function SiteHeader({ user }: { user: User | null }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/85 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3
                   focus:z-50 focus:rounded-control focus:bg-surface focus:px-3
                   focus:py-2 focus:text-small focus:shadow-raised"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
        <Logo />

        <nav aria-label="Sections" className="hidden md:flex md:items-center md:gap-1">
          {HEADER_NAV.map((v) => {
            const active = v.href === '/' ? pathname === '/' : pathname.startsWith(v.href);
            const sub = v.sub;
            const link = (
              <NavAnchor
                item={v}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-1 whitespace-nowrap rounded-control px-2 py-1.5 text-small font-medium transition-colors lg:px-3',
                  active
                    ? 'bg-surface-sunken text-ink'
                    : 'text-ink-muted hover:bg-surface-sunken hover:text-ink',
                )}
              >
                {v.name}
                {sub ? (
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
                    <path
                      d="M5 8l5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                ) : null}
              </NavAnchor>
            );

            if (!sub) return <span key={v.href}>{link}</span>;

            // CSS-only dropdown: opens on hover and on keyboard focus, and the
            // parent link still goes to the section page — the route for
            // touch devices with no hover.
            return (
              <div key={v.href} className="group relative">
                {link}
                <div
                  className="invisible absolute left-0 top-full z-50 w-72 pt-1 opacity-0
                             transition-opacity group-focus-within:visible
                             group-focus-within:opacity-100 group-hover:visible
                             group-hover:opacity-100"
                >
                  <ul className="rounded-card border border-border bg-surface p-1 shadow-raised">
                    {sub.map((s) => (
                      <li key={s.href}>
                        <NavAnchor
                          item={s}
                          className="block rounded-control px-3 py-2 text-small text-ink-muted
                                     hover:bg-surface-sunken hover:text-ink"
                        >
                          <span className="font-medium text-ink">{s.name}</span>
                          {s.nameBn ? <span lang="bn" className="ml-2 text-ink-subtle">{s.nameBn}</span> : null}
                        </NavAnchor>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* Search and accounts both need the API, which the static site does
              not have; there they are left out rather than shown broken. */}
          {IS_STATIC_SITE ? null : (
            <div className="hidden sm:block sm:w-56 md:w-28 lg:w-52 xl:w-72">
              <SearchBox />
            </div>
          )}
          <ThemeToggle />

          {IS_STATIC_SITE ? null : user ? (
            <>
              <Link
                href="/my-apps"
                className="hidden rounded-control px-3 py-1.5 text-small font-medium
                           text-ink-muted transition-colors hover:bg-surface-sunken
                           hover:text-ink md:inline-block"
              >
                My Apps
              </Link>
              <Link
                href="/dashboard"
                className="hidden md:inline-flex"
                aria-label="Your dashboard"
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full
                             bg-accent-soft text-small font-semibold text-accent-ink"
                >
                  {(user.display_name || user.email).charAt(0).toUpperCase()}
                </span>
              </Link>
            </>
          ) : (
            <div className="hidden items-center gap-2 whitespace-nowrap md:flex">
              <Link href="/sign-in">
                <Button variant="ghost" size="sm">Sign in</Button>
              </Link>
              <Link href="/sign-up" className="hidden xl:block">
                <Button size="sm">Create account</Button>
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-control
                       text-ink-muted hover:bg-surface-sunken md:hidden"
          >
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
              {mobileOpen ? (
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                />
              ) : (
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id="mobile-menu" className="border-t border-border bg-surface md:hidden">
          <div className="space-y-3 px-4 py-4">
            {IS_STATIC_SITE ? null : <SearchBox onNavigate={() => setMobileOpen(false)} />}
            <nav aria-label="Sections" className="grid grid-cols-2 gap-1">
              {HEADER_NAV.map((v) => (
                <div key={v.href} className={v.sub ? 'col-span-2' : undefined}>
                  <NavAnchor
                    item={v}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-control px-3 py-2 text-body text-ink-muted
                               hover:bg-surface-sunken hover:text-ink"
                  >
                    {v.name}
                    {v.nameBn ? <span lang="bn" className="ml-2 text-small text-ink-subtle">{v.nameBn}</span> : null}
                  </NavAnchor>
                  {v.sub ? (
                    <ul className="ml-3 grid grid-cols-2 gap-1 border-l border-border pl-2">
                      {v.sub.map((s) => (
                        <li key={s.href}>
                          <NavAnchor
                            item={s}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-control px-3 py-1.5 text-small text-ink-muted
                                       hover:bg-surface-sunken hover:text-ink"
                          >
                            {s.name}
                          </NavAnchor>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </nav>
            <div className={cn('flex gap-2 border-t border-border pt-3', IS_STATIC_SITE && 'hidden')}>
              {user ? (
                <>
                  <Link href="/dashboard" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <Button variant="secondary" fullWidth size="sm">Dashboard</Button>
                  </Link>
                  <Link href="/my-apps" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <Button fullWidth size="sm">My Apps</Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/sign-in" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <Button variant="secondary" fullWidth size="sm">Sign in</Button>
                  </Link>
                  <Link href="/sign-up" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <Button fullWidth size="sm">Create account</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
