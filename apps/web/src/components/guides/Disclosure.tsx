import { STORES, type Store } from '@/lib/affiliate';

function joinNames(names: string[]) {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/**
 * The affiliate disclosure at the top of a guide, before any link: the FTC asks
 * for it where readers see it before they click, not in a footer.
 *
 * It names exactly the stores the page links to. Where the page has Amazon
 * links it also carries the sentence the Amazon Associates agreement requires,
 * word for word.
 */
export function Disclosure({ stores }: { stores: Store[] }) {
  if (stores.length === 0) return null;
  const names = joinNames(stores.map((s) => STORES[s].name));
  return (
    <p className="mt-6 rounded-lg border border-border bg-surface-sunken p-4 text-small text-ink-muted">
      Pickixo earns a commission when you buy through the {names} links on this page. It costs you
      nothing extra, and it does not decide what we recommend.
      {stores.includes('amazon') ? ' As an Amazon Associate I earn from qualifying purchases.' : null}
    </p>
  );
}
