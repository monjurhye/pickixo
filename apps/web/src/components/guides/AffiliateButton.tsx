import { STORES, getLink, type LinkId } from '@/lib/affiliate';

/**
 * The button that sends a reader to a store. It names the store, so nobody is
 * surprised where they land (Amazon also requires that), and it is
 * rel="sponsored", which is how Google asks paid links to be marked.
 *
 * A link not made yet only ever appears in a draft: a published guide with one
 * fails the build (src/lib/guides.ts).
 */
export function AffiliateButton({ id }: { id: LinkId }) {
  const link = getLink(id);
  const store = STORES[link.store];
  if (!link.url) {
    return (
      <span className="inline-flex items-center rounded-full border border-dashed border-border-strong
                       px-5 py-2.5 text-body font-semibold text-ink-subtle">
        {store.name} link coming soon
      </span>
    );
  }
  return (
    <a
      href={link.url}
      target="_blank"
      rel="sponsored noopener"
      className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-body font-semibold
                 text-ink-inverted hover:opacity-90"
    >
      {store.cta}
      <span aria-hidden="true" className="ml-1.5">↗</span>
    </a>
  );
}
