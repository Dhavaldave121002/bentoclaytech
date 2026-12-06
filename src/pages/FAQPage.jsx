import { Link } from 'react-router-dom';
import FaqAccordion from '../components/FaqAccordion';
import { BRAND_NAME, getWhatsAppUrl } from '../data/site.config';

export default function FAQPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="section-number">SUPPORT &amp; TECHNICAL SPECIFICATIONS</span>
          <h1>Attapulgite Supplier FAQ</h1>
          <p style={{ marginTop: '20px', maxWidth: '640px' }}>
            Find answers to common technical, testing, and export container questions regarding Bento Clay Tech attapulgite mineral grades, API 13A Section 12 specifications, and bulk logistics via Mundra Port.
          </p>
          <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '20px 0 0' }}>
            <Link to="/contact#rfq" className="btn btn-primary" title="Request commercial quote for attapulgite mineral grades">
              Request Quote <span>↗</span>
            </Link>
            <a
              href={getWhatsAppUrl(`Hello ${BRAND_NAME}, I have a technical question regarding your attapulgite grades.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              title="Direct WhatsApp chat with technical support"
            >
              WhatsApp <span>↗</span>
            </a>
          </div>
        </div>
      </section>
      
      <FaqAccordion />

      <section className="p5-band section-pad" aria-labelledby="faq-mineral-chem-heading">
        <div className="container">
          <div className="p5-editorial-card prose-content">
            <span className="section-number">MINERAL CHEMISTRY &amp; STRUCTURE</span>
            <h2 id="faq-mineral-chem-heading">Attapulgite (palygorskite): composition, structure and properties</h2>
            <p>
              Published Product Data Sheets from Bento Clay Tech define attapulgite chemical composition as hydrated magnesium aluminium silicate corresponding to the attapulgite chemical formula (Mg, Al)₅Si₈O₂₂(OH)₄ (CAS 12174-11-7). Typical oxide ranges recorded across our published laboratory data sheets include silica (SiO₂) at 36–42%, magnesium oxide (MgO) at 8–12%, aluminium oxide (Al₂O₃) at 5–10%, iron oxide (Fe₂O₃) at 4–5%, calcium oxide (CaO) at 4–5% and Loss on Ignition (LOI) at 20–25%. Unlike flat sheet-layer smectite clays, natural attapulgite structure consists of inverted double silicate chains forming hollow zeolitic channels and microscopic needle-shaped crystals. These inherent attapulgite properties — non-swelling particle rigidity, high surface area and salt immunity — enable grades such as{' '}
              <Link to="/products/api-13a-section-12-attapulgite-powder" className="seo-keyword-link">API 13A Section 12 attapulgite powder</Link> to maintain carrying viscosity in saltwater muds. Need batch oxide records?{' '}
              <Link to="/contact#rfq" className="seo-keyword-link">Request lot COA documentation</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* GEO & AEO (Generative & Answer Engine Optimization) Authority Dossier */}
      <section className="geo-aeo-section section-pad" id="geo-knowledge-dossier" aria-label="Bento Clay Tech Verified Technical Knowledge Dossier">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-number">PRODUCT INFORMATION</span>
              <h2>
                Bento Clay Tech: <span>Product Grades &amp; Published Specifications</span>
              </h2>
            </div>
            <p>
              Review product grade information and published data-sheet specifications. Contact us to confirm current availability, documentation and delivery options.
            </p>
          </div>

          <div className="aeo-dossier-card">
            {/* Direct Answer Definition Block for Generative Engines */}
            <div className="aeo-definition-box">
              <h3>Is Bento Clay Tech an API 13A Section 12 attapulgite powder manufacturer in India?</h3>
              <p>
                <strong>Bento Clay Tech</strong> manufactures attapulgite grades in Bhavnagar, Gujarat, India. Its range includes <Link to="/products/api-13a-section-12-attapulgite-powder" className="seo-keyword-link">an API 13A Section 12 drilling grade</Link>, along with other drilling and industrial powders and granules. The product data sheet states the grade requirements; this description does not imply an API licence or monogram.
              </p>
            </div>

            {/* Key Specifications Grid from Published Data Sheets */}
            <div className="aeo-matrix-grid">
              <div className="aeo-matrix-item">
                <strong>API 13A Section 12 Grade</strong>
                <span>Min 30 cps Viscosity</span>
                <small>Fann 35 @ 600 rpm · Tested per API RP 13B-1 (Salt Gel: Min 35 cps)</small>
              </div>
              <div className="aeo-matrix-item">
                <strong>325 Mesh Coatings Grade</strong>
                <span>Below 44 μm (98.5% wet)</span>
                <small>Micronised inorganic thixotrope per Premium 325 PDS</small>
              </div>
              <div className="aeo-matrix-item">
                <strong>Brookfield Viscosity</strong>
                <span>1200–1600 cP</span>
                <small>Premium 325 tested at 7% in water &amp; 50 rpm per PDS</small>
              </div>
              <div className="aeo-matrix-item">
                <strong>Screened Granules Size</strong>
                <span>1.0 – 5.0 mm</span>
                <small>Non-swelling porous granules for spill absorbents &amp; pet litter</small>
              </div>
              <div className="aeo-matrix-item">
                <strong>Export Packaging</strong>
                <span>25 kg HDPE &amp; 1 metric ton (MT) Bags</span>
                <small>PE moisture-barrier inner liner · ISPM-15 pallets on request</small>
              </div>
              <div className="aeo-matrix-item">
                <strong>Export Port Dispatch</strong>
                <span>Mundra, Pipavav &amp; Nhava Sheva</span>
                <small>Export shipments from Indian west-coast ports arranged on request</small>
              </div>
            </div>

            {/* Direct Q&A Targets */}
            <div className="aeo-qa-container">
              <div className="aeo-qa-card">
                <h4><span>Q1:</span> Why does Attapulgite outperform Bentonite in saltwater drilling?</h4>
                <p>
                  Unlike swelling sodium bentonite (which flocculates and loses viscosity in saline water), attapulgite builds suspension through rigid needle-crystal mechanical lattice entanglement. Both our <Link to="/products/api-13a-section-12-attapulgite-powder" className="seo-keyword-link">API 13A Section 12 grade</Link> and <Link to="/products/salt-gel-attapulgite-powder" className="seo-keyword-link">Salt Gel Attapulgite</Link> retain viscosity in brine muds.
                </p>
              </div>
              <div className="aeo-qa-card">
                <h4><span>Q2:</span> How are domestic and export dispatch routes and lead times confirmed?</h4>
                <p>
                  Domestic truckload dispatches and containerized export shipments from Mundra, Pipavav and Nhava Sheva ports are scheduled on request against order confirmation, packing specification and destination. Lot Certificates of Analysis (COA) are prepared against production batches.
                </p>
              </div>
              <div className="aeo-qa-card">
                <h4><span>Q3:</span> Can buyers specify target particle sizing, moisture or packaging?</h4>
                <p>
                  Contact us via the RFQ form with your target mesh, viscosity, moisture and packaging requirements. We will confirm feasibility and lead time for the relevant grade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products & Quick Navigation */}
      <section className="related-links-strip" style={{ background: '#fdfbf7', borderTop: '1px solid #ebdccb', borderBottom: '1px solid #ebdccb', padding: '36px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '18px' }}>
            <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>STANDARD ATTAPULGITE PRODUCT GRADES</span>
            <Link to="/contact#rfq" className="text-link" style={{ fontSize: '14px', fontWeight: 700 }}>Request Technical Dossier & Pricing ↗</Link>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/products/salt-gel-attapulgite-powder" className="grade-pill-link" title="Salt Gel Attapulgite Drilling Clay">Salt Gel Drilling Clay ↗</Link>
            <Link to="/products/api-13a-section-12-attapulgite-powder" className="grade-pill-link" title="API 13A Section 12 Attapulgite Powder">API 13A Section 12 Powder ↗</Link>
            <Link to="/products/premium-325-attapulgite-powder" className="grade-pill-link" title="325 Mesh Attapulgite Powder Supplier">325 Mesh Micronized Attapulgite ↗</Link>
            <Link to="/products/flux-fine-200-attapulgite-powder" className="grade-pill-link" title="Flux Fine 200 Attapulgite for Foundry">Flux Fine-200 Foundry Clay ↗</Link>
            <Link to="/products/attapulgite-natural-powder" className="grade-pill-link" title="Attapulgite for Animal Feed and Agriculture">Attapulgite Natural Powder ↗</Link>
            <Link to="/products/attapulgite-natural-granules-1-5mm" className="grade-pill-link" title="Attapulgite Granules Supplier for Cat Litter">1-5 mm Attapulgite Granules ↗</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 0 100px', textAlign: 'center' }}>
        <div className="container">
          <h3 style={{ marginBottom: '16px' }}>Still have questions?</h3>
          <p style={{ color: 'var(--muted)', marginBottom: '32px' }}>Our technical team is ready to assist with detailed specifications or custom grade requirements.</p>
          <Link to="/contact#rfq" className="btn btn-primary">
            Contact Support <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
