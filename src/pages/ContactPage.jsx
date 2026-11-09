import { useSearchParams, Link } from 'react-router-dom';
import RfqForm from '../components/RfqForm';
import { mapSlugOrIdToRfqProduct } from '../utils/rfqHelpers';
import {
  ADDRESS,
  BRAND_NAME,
  EMAIL,
  getWhatsAppUrl,
  PHONE,
  PRODUCTS,
  SECONDARY_EMAIL,
  TEL_URI
} from '../data/site.config';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('grade') || searchParams.get('product') || searchParams.get('id') || '';
  const initialRfqProduct = mapSlugOrIdToRfqProduct(queryParam);

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <div>
            <span className="section-number">CONTACT {BRAND_NAME.toUpperCase()}</span>
            <h1>
              Request a<br />
              <em>Quote</em>
            </h1>
            <p>
              Tell us your attapulgite grade, required quantity and destination city or port. Our Bhavnagar technical and export sales team replies with pricing, 25 kg or 1 metric ton (MT) jumbo bag packing options, lot-wise COA details and dispatch schedules.
            </p>

            <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '16px 0 20px' }}>
              <a href="#rfq" className="btn btn-primary" title={`Jump to ${BRAND_NAME} quote form`}>
                Request Quote <span>↓</span>
              </a>
              <a
                href={getWhatsAppUrl(`Hello ${BRAND_NAME}, please send an attapulgite quote and data sheet.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                title={`Direct WhatsApp chat with ${BRAND_NAME} commercial desk`}
              >
                WhatsApp <span>↗</span>
              </a>
              <a href={TEL_URI} className="btn btn-secondary" title={`Call ${BRAND_NAME} Bhavnagar Office`}>
                Call: {PHONE} <span>↗</span>
              </a>
            </div>

            <div className="contact-image-card">
              <img
                src="/assets/contect.webp"
                alt={`${BRAND_NAME} attapulgite sack, mineral samples and product notes`}
                className="contact-hero-img"
                loading="eager"
                decoding="async"
                fetchpriority="high"
                width="1672"
                height="941"
              />
            </div>

            <div className="direct-details">
              <a href={`mailto:${EMAIL}`}>
                <small>DIRECT SALES</small>{EMAIL}
              </a>
              <a href={`mailto:${SECONDARY_EMAIL}?subject=Attapulgite%20Enquiry%20-%20${encodeURIComponent(BRAND_NAME)}`}>
                <small>GENERAL EMAIL</small>{SECONDARY_EMAIL}
              </a>
              <a href={TEL_URI}>
                <small>PHONE / WHATSAPP</small>{PHONE}
              </a>
            </div>
          </div>

          <div className="contact-rfq-slot">
            <RfqForm
              id="rfq"
              defaultProduct={initialRfqProduct}
              heading="Request Instant Quote"
              subheading="Complete the commercial enquiry below for direct factory pricing, samples and published data sheets."
              sourceLabel="/contact"
            />
          </div>
        </div>
      </section>

      <section className="related-links-strip" style={{ background: '#fdfbf7', borderTop: '1px solid #ebdccb', borderBottom: '1px solid #ebdccb', padding: '36px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
            <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>ATTAPULGITE PRODUCT GRADES</span>
            <Link to="/products" className="text-link" style={{ fontSize: '14px', fontWeight: 700 }}>Browse Complete Catalog ({PRODUCTS.length} Grades) ↗</Link>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {PRODUCTS.map((p) => (
              <Link key={p.id} to={`/products/${p.slug}`} className="grade-pill-link">
                {p.shortName} ↗
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-location">
        <div className="container">
          <span>MANUFACTURING WORKS</span>
          <address>{ADDRESS.full}</address>
          <a
            href={ADDRESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View {ADDRESS.locality}, {ADDRESS.city} ↗
          </a>
        </div>
      </section>
    </main>
  );
}
