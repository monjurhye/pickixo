import Link from 'next/link';
import type { Metadata } from 'next';
import { TextPage } from '@/components/layout/TextPage';
import { buildMetadata } from '@/lib/seo';
import { BUSINESS } from '@/lib/business';

export const metadata: Metadata = buildMetadata({
  title: 'Digital products',
  description: 'Software and ebooks made and sold by Pickixo: what each one is, what it costs and how it is delivered.',
  path: '/our-apps',
});

/** The product page given to payment providers. Keep it true: say what is on sale now and what is not yet. */
export default function DigitalProductsPage() {
  return (
    <TextPage
      eyebrow="Pickixo"
      title="Digital products"
      intro={
        <p>
          We make and sell our own digital products: software and ebooks.
          Everything is delivered online. We do not sell physical goods, and we
          do not take on work for clients.
        </p>
      }
    >
      <h2 id="software">Software for Mac</h2>
      <p><strong>In preparation, not on sale yet.</strong></p>
      <p>
        A construction takeoff and estimating app for contractors and
        estimators, sold directly from this website.
      </p>
      <ul>
        <li>Open PDF plans and set the drawing scale</li>
        <li>Measure lengths, areas and counts</li>
        <li>Turn the measurements into a priced bid</li>
        <li>Export the bid as PDF, Excel or CSV</li>
      </ul>
      <p>
        <strong>Planned price:</strong> $49.99, paid once, with no subscription.
        <br />
        <strong>Delivery:</strong> download the app from this website and receive
        a licence key by email after payment.
      </p>

      <h2 id="ebooks">Ebooks and printable PDFs</h2>
      <p><strong>On sale now.</strong> Written and published by us, in Bangla.</p>
      <ul>
        <li>Publish an iOS App Without a Mac: a step-by-step guide, ৳299</li>
        <li>Primary school maths, Class 1 to Class 5: one printable PDF per class, ৳99 each</li>
      </ul>
      <p>
        <strong>Delivery:</strong> a download link right after payment, also sent
        by email. See them in the <Link href="/shop">shop</Link>.
      </p>

      <h2 id="buying">Before you buy</h2>
      <p>
        Read the <Link href="/pricing">prices</Link>,{' '}
        <Link href="/refund-policy">refund policy</Link>,{' '}
        <Link href="/terms">terms of service</Link> and{' '}
        <Link href="/privacy">privacy policy</Link>. Questions? Email{' '}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
    </TextPage>
  );
}
