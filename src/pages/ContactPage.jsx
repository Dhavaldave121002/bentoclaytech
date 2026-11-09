import { useSearchParams, Link } from 'react-router-dom';
import RfqForm from '../components/RfqForm';
import { mapSlugOrIdToRfqProduct } from '../utils/rfqHelpers';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('grade') || searchParams.get('product') || searchParams.get('id') || '';
  const initialRfqProduct = mapSlugOrIdToRfqProduct(queryParam);

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <div>
            <span className="section-number">CONTACT BENTOCLAY TECH</span>
            <h1>
              Request a<br />
              <em>Quote</em>
            </h1>
            <p>
              Tell us your attapulgite grade, required quantity and destination city or port. Our Bhavnagar technical and export sales team replies with pricing, 25 kg or 1 MT jumbo bag packing options, lot-wise COA details and dispatch schedules.
            </p>

            <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '16px 0 20px' }}>
              <a
                href="https://wa.me/917435818628?text=Hello%20Bentoclay%20Tech,%20please%20send%20an%20attapulgite%20quote%20and%20data%20sheet."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                title="Direct WhatsApp chat with Bentoclay Tech commercial desk"
              >
                Instant WhatsApp Quote ↗
              </a>
              <a href="tel:+917435818628" className="btn btn-primary" title="Call Bentoclay Tech Bhavnagar Office">
                Direct Call: +91 74358 18628 ↗
              </a>
            </div>

            <div className="contact-image-card">
              <img
                src="/assets/contect.webp"
                alt="Bentoclay Tech attapulgite sack, mineral samples and product notes"
                className="contact-hero-img"
                loading="eager"
                decoding="async"
                width="1672"
                height="941"
              />
            </div>

            <div className="direct-details">
              <a href="mailto:dipak@bentoclay.com">
                <small>DIRECT SALES</small>dipak@bentoclay.com
              </a>
              <a href="mailto:bentoclayclaytech@gmail.com?subject=Attapulgite%20Enquiry%20-%20Bentoclay%20Tech">
                <small>GENERAL EMAIL</small>bentoclayclaytech@gmail.com
              </a>
              <a href="tel:+917435818628">
                <small>PHONE / WHATSAPP</small>+91 74358 18628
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
            <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>POPULAR ATTAPULGITE MINERAL GRADES</span>
            <Link to="/products" className="text-link" style={{ fontSize: '14px', fontWeight: 700 }}>Browse Complete Catalog (6 Grades) ↗</Link>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/products/salt-gel-attapulgite-powder" className="grade-pill-link">Salt Gel Drilling Clay ↗</Link>
            <Link to="/products/api-13a-section-12-attapulgite-powder" className="grade-pill-link">API 13A Section 12 Powder ↗</Link>
            <Link to="/products/premium-325-attapulgite-powder" className="grade-pill-link">325 Mesh Paint Thixotrope ↗</Link>
            <Link to="/products/flux-fine-200-attapulgite-powder" className="grade-pill-link">Flux Fine-200 Foundry Clay ↗</Link>
            <Link to="/products/attapulgite-natural-powder" className="grade-pill-link">Natural Powder 200 Mesh ↗</Link>
            <Link to="/products/attapulgite-natural-granules-1-5mm" className="grade-pill-link">1-5 mm Absorbent Granules ↗</Link>
          </div>
        </div>
      </section>

      <section className="contact-location">
        <div className="container">
          <span>MANUFACTURING WORKS</span>
          <address>
            Kardej, Bhavnagar, Gujarat, India
          </address>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Kardej+Bhavnagar+Gujarat+India"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Kardej, Bhavnagar ↗
          </a>
        </div>
      </section>
    </main>
  );
}
