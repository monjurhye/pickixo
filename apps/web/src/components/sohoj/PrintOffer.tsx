import { PRODUCTS, formatBdt } from '@/lib/business';
import { CLASS_LABEL, bn, printShopPath } from '@/lib/sohoj/content';

/** "Buy the print copy" box, shown only while that class's product is on sale. */
export function PrintOffer({ classId }: { classId: string }) {
  const href = printShopPath(classId);
  const p = PRODUCTS.find((x) => x.href === href);
  if (!p) return null;
  return (
    <a className="sp-buy" href={href}>
      <span className="sp-buy-ic" aria-hidden="true">🖨️</span>
      <span>
        <b>পুরো বই প্রিন্ট করতে চাও?</b>
        <small>{CLASS_LABEL[classId] ?? ''}র সব অধ্যায়, অনুশীলনী আর উত্তরমালা, এক PDF-এ{p.pages ? ` (${bn(p.pages)} পাতা)` : ''}</small>
      </span>
      <span className="sp-buy-price">{formatBdt(p.priceBdt)}</span>
    </a>
  );
}
