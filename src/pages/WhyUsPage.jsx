import { Link } from 'react-router-dom';
import FaqAccordion from '../components/FaqAccordion';
import useScrollReveal from '../hooks/useScrollReveal';
import AnimatedCounter from '../components/AnimatedCounter';
import { BRAND_NAME, getWhatsAppUrl } from '../data/site.config';

export default function WhyUsPage() {
  useScrollReveal();

  return (
    <main>
      <section className="page-hero split-hero visual-split">
        <div className="container">
          <div>
            <span className="section-number">WHY BENTO CLAY TECH</span>
            <h1>
              Why Buyers Choose<br />
              <em>Bento Clay Tech</em>
            </h1>
            <p>
              Processing consists of drying and grinding clay to particle-size distributions and grade specifications for the intended use. Bento Clay Tech manufactures attapulgite grades in Bhavnagar, Gujarat; review the product data sheets and contact us to confirm specifications and delivery options.
            </p>
            <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '20px 0 24px' }}>
              <Link to="/contact#rfq" className="btn btn-primary" title="Request commercial quote for attapulgite mineral grades">
                Request Quote <span>↗</span>
              </Link>
              <a
                href={getWhatsAppUrl(`Hello ${BRAND_NAME}, I would like to request technical specifications and an export quotation.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                title={`Direct WhatsApp chat with ${BRAND_NAME} technical team`}
              >
                WhatsApp <span>↗</span>
              </a>
            </div>
            <div className="inline-facts-grid">
              <Link to="/products" className="fact-badge-card" style={{ textDecoration: 'none', color: 'inherit' }} title="Explore all 6 attapulgite product grades">
                <div className="fact-num-val">
                  <AnimatedCounter target={6} />
                </div>
                <div className="fact-text-group">
                  <span className="fact-title">Standard Grades ↗</span>
                  <span className="fact-sub">Target-controlled attapulgite</span>
                </div>
              </Link>

              <div className="fact-badge-card">
                <div className="fact-num-val">
                  <AnimatedCounter target={25} suffix=" kg" />
                </div>
                <div className="fact-text-group">
                  <span className="fact-title">HDPE Packaging</span>
                  <span className="fact-sub">Moisture-barrier inner liner</span>
                </div>
              </div>
            </div>
          </div>
          <figure className="page-visual">
            <img
              src="/assets/why-quality-lab.webp"
              alt="Attapulgite powder beside processing conveyors and storage silos"
              width="1774"
              height="887"
              loading="eager"
              decoding="async"
              fetchpriority="high"
            />
          </figure>
        </div>
      </section>

      {/* 4 Pillars Section */}
      <section className="reason-section">
        <div className="container reason-grid">
          <article className="reveal-on-scroll stagger-1">
            <b>01</b>
            <h3>Parameter-controlled</h3>
            <p>
              Grades are controlled on the value your process depends on: <Link to="/products/api-13a-section-12-attapulgite-powder" className="seo-keyword-link">600 rpm dial viscosity</Link>, wet mesh, <Link to="/products/premium-325-attapulgite-powder" className="seo-keyword-link">BET surface area</Link>, swelling index or oil absorption.
            </p>
          </article>
          <article className="reveal-on-scroll stagger-2">
            <b>02</b>
            <h3>Published data sheets</h3>
            <p>
              Requirements and physical test limits — manufactured to meet API 13A Section 12 requirements where stated on the data sheet and tested per API RP 13B-1 — are measured on composite production samples. Download published PDS on any <Link to="/products" className="seo-keyword-link">product grade page</Link>.
            </p>
          </article>
          <article className="reveal-on-scroll stagger-3">
            <b>03</b>
            <h3>Powder & granules</h3>
            <p>
              From <Link to="/products/premium-325-attapulgite-powder" className="seo-keyword-link">325 mesh (44 μm) micronised powders</Link> through to <Link to="/products/attapulgite-natural-granules-1-5mm" className="seo-keyword-link">1–5 mm porous absorbent granules</Link> processed in our Bhavnagar works from regional attapulgite mineral.
            </p>
          </article>
          <article className="reveal-on-scroll stagger-4">
            <b>04</b>
            <h3>Export-ready packing</h3>
            <p>
              Packaging details are listed on the relevant product pages. Contact our team to confirm order quantities, packaging and destination-specific shipping options.
            </p>
          </article>
        </div>
      </section>

      {/* Quality Band */}
      <section className="quality-band">
        <div className="container quality-grid">
          <div>
            <span className="section-number">OUR LABORATORY STANDARDS</span>
            <h2>
              Measured parameters.<br />
              <span>Practical results.</span>
            </h2>
            <p className="quality-copy">
              Depending on grade, our published data sheets define moisture, pH, wet particle size, specific gravity, Fann suspension viscosity, Brookfield viscosity, swelling index, surface area (BET) and loss on ignition (LOI).
            </p>
          </div>
          <div className="quality-list">
            <p>
              <b>01</b>
              <span>Moisture and particle-size distribution control</span>
            </p>
            <p>
              <b>02</b>
              <span>Viscosity, shear thinning and suspension performance</span>
            </p>
            <p>
              <b>03</b>
              <span>Physical and chemical oxide test reporting</span>
            </p>
            <p>
              <b>04</b>
              <span>Protected 25 kg HDPE packaging with moisture barrier</span>
            </p>
          </div>
        </div>
      </section>

      {/* Related Products & Quick Navigation */}
      <section className="related-links-strip" style={{ background: '#fdfbf7', borderTop: '1px solid #ebdccb', borderBottom: '1px solid #ebdccb', padding: '36px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
            <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>RELATED ATTAPULGITE PRODUCTS</span>
            <Link to="/contact#rfq" className="text-link" style={{ fontSize: '14px', fontWeight: 700 }}>Contact Bento Clay Tech Export Desk ↗</Link>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/products/salt-gel-attapulgite-powder" className="grade-pill-link" title="Salt Gel Attapulgite Powder for Drilling Mud">Salt Gel Drilling Clay ↗</Link>
            <Link to="/products/api-13a-section-12-attapulgite-powder" className="grade-pill-link" title="API 13A Section 12 Attapulgite Powder">API 13A Section 12 Powder ↗</Link>
            <Link to="/products/premium-325-attapulgite-powder" className="grade-pill-link" title="325 Mesh Attapulgite Powder Supplier">325 Mesh Micronized Attapulgite ↗</Link>
            <Link to="/products/flux-fine-200-attapulgite-powder" className="grade-pill-link" title="Flux Fine 200 Attapulgite for Foundry">Flux Fine-200 Foundry Clay ↗</Link>
            <Link to="/products/attapulgite-natural-powder" className="grade-pill-link" title="Attapulgite for Animal Feed and Agriculture">Attapulgite Natural Powder ↗</Link>
            <Link to="/products/attapulgite-natural-granules-1-5mm" className="grade-pill-link" title="Attapulgite Granules Supplier for Cat Litter">1-5 mm Attapulgite Granules ↗</Link>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <div>
            <span>PUT OUR QUALITY TO WORK</span>
            <h2>Discuss your target specifications with our team.</h2>
          </div>
          <Link className="btn btn-white" to="/contact#rfq">
            Contact technical team <b>↗</b>
          </Link>
        </div>
      </section>
    </main>
  );
}
