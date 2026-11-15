import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import RfqForm from '../components/RfqForm';
import { BRAND_NAME, PHONE, TEL_URI, EMAIL, ADDRESS, getWhatsAppUrl } from '../data/site.config';

export default function NotFoundPage() {
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${BRAND_NAME}, I was browsing bentoclayclaytech.com and need assistance with attapulgite clay grades and quotations.`
  );

  return (
    <main className="not-found-page">
      {/* Reassuring Recovery Hero */}
      <section className="page-hero">
        <div className="container" style={{ maxWidth: '960px', paddingTop: '48px', paddingBottom: '48px' }}>
          <span className="section-number">HTTP 404 • PAGE MOVED OR UPDATED</span>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 42px)', lineHeight: '1.2', marginTop: '12px' }}>
            Looking for Attapulgite Clay Specifications or Quotations?
          </h1>
          <p style={{ marginTop: '16px', fontSize: '17px', lineHeight: '1.7', color: 'var(--muted)', maxWidth: '820px' }}>
            The specific link you followed may have changed or been relocated during our technical platform update.
            However, our complete industrial Attapulgite mineral catalog, technical specifications, and Bhavnagar commercial sales desk
            are fully active right here. Browse all six manufactured grades below or send a quick quotation enquiry directly.
          </p>
          <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '28px' }}>
            <a href="#products-catalog" className="btn btn-primary">
              Browse All 6 Grades ↓
            </a>
            <a href="#404-rfq" className="btn btn-secondary">
              Request Quick Quote ↓
            </a>
            <Link to="/" className="btn btn-outline">
              Return to Home ↗
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              aria-label={`WhatsApp (${PHONE})`}
            >
              WhatsApp Sales Desk ↗
            </a>
          </div>
        </div>
      </section>

      {/* Complete Product Catalog Grid */}
      <section className="products page-products" id="products-catalog" style={{ paddingTop: '24px', paddingBottom: '48px' }}>
        <div className="container">
          <div className="section-head" style={{ marginBottom: '32px' }}>
            <span className="section-number">MANUFACTURED PRODUCT RANGE / 06 GRADES</span>
            <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 34px)', marginTop: '8px' }}>
              Explore Bento Clay Tech Attapulgite Portfolio
            </h2>
            <p style={{ marginTop: '10px', color: 'var(--muted)', maxWidth: '780px', fontSize: '16px', lineHeight: '1.6' }}>
              High-purity Fuller&apos;s Earth / Attapulgite (Palygorskite) clay manufactured in Bhavnagar, Gujarat.
              Select any grade to inspect technical parameters, sieve mesh sizes, and export packaging options:
            </p>
          </div>

          <div className="product-grid" id="productGrid">
            {products.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Embedded RFQ Enquiry Form */}
      <section className="section-pad" style={{ paddingTop: '16px', paddingBottom: '48px' }}>
        <div className="container">
          <RfqForm
            id="404-rfq"
            sourceLabel="/404-page-recovery"
            heading="Request an Instant Commercial Quotation or Technical Sample"
            subheading="Looking for a specific Attapulgite grade, custom mesh size, or port quotation (FOB Mundra / Pipavav or CIF worldwide)? Submit your enquiry below and our commercial desk will respond promptly."
          />
        </div>
      </section>

      {/* Fast Contact & Plant Desk */}
      <section className="contact-quick-strip" style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', padding: '40px 0' }}>
        <div className="container" style={{ maxWidth: '960px', textAlign: 'center' }}>
          <span className="section-number">DIRECT TECHNICAL SALES ASSISTANCE</span>
          <h3 style={{ fontSize: '22px', marginTop: '8px', marginBottom: '12px' }}>Need Immediate Commercial or Dispatch Support?</h3>
          <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: '1.6', maxWidth: '680px', margin: '0 auto 24px' }}>
            Speak directly with our technical team in Bhavnagar, Gujarat for urgent container dispatch schedules, custom test certificates, or bulk pricing.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={TEL_URI} className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span>📞</span> Call: {PHONE}
            </a>
            <a href={`mailto:${EMAIL}`} className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span>✉️</span> Email: {EMAIL}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <span>💬</span> WhatsApp Direct ↗
            </a>
          </div>
          <p style={{ marginTop: '20px', fontSize: '13px', color: '#64748b' }}>
            Works Plant: {ADDRESS.street}, {ADDRESS.city}, {ADDRESS.state} {ADDRESS.postalCode}, {ADDRESS.country}
          </p>
        </div>
      </section>
    </main>
  );
}
