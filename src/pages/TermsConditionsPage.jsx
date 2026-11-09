import { Link } from 'react-router-dom';
import {
  ADDRESS,
  BRAND_NAME,
  EMAIL,
  getWhatsAppUrl,
  LEGAL_NAME,
  PHONE,
  PORTS
} from '../data/site.config';

export default function TermsConditionsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="section-number">COMMERCIAL &amp; LEGAL</span>
          <h1>Terms and Conditions</h1>
          <p style={{ marginTop: '16px', maxWidth: '650px' }}>
            General commercial terms governing product enquiries, quotations, published data-sheet compliance, container dispatch via {PORTS.join(', ')} ports on request, and quality claims for {BRAND_NAME} ({LEGAL_NAME}).
          </p>
          <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '20px 0 0' }}>
            <Link to="/contact#rfq" className="btn btn-primary" title="Request commercial quote for attapulgite mineral grades">
              Request Quote <span>↗</span>
            </Link>
            <a
              href={getWhatsAppUrl(`Hello ${BRAND_NAME}, I have an inquiry regarding commercial terms and contracting.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              title="Direct WhatsApp chat regarding commercial terms"
            >
              WhatsApp <span>↗</span>
            </a>
          </div>
        </div>
      </section>
      
      <section className="legal-content" style={{ padding: '40px 0 90px' }}>
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto', lineHeight: '1.85' }}>
          
          <div style={{ background: '#fdfbf7', border: '1px solid #ebdccb', borderRadius: '12px', padding: '24px 28px', marginBottom: '40px' }}>
            <strong style={{ color: 'var(--green)', fontSize: '16px', display: 'block', marginBottom: '8px' }}>
              Company Profile &amp; Processing Works
            </strong>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)' }}>
              <strong>{BRAND_NAME} ({LEGAL_NAME})</strong> · {ADDRESS.full}.<br />
              Email: <strong>{EMAIL}</strong> · WhatsApp / Phone: <strong>{PHONE}</strong>
            </p>
          </div>

          <h3>1. Scope of Agreement</h3>
          <p style={{ marginBottom: '24px' }}>
            These General Terms and Conditions govern offers, proforma invoices, purchase orders, sales contracts, and shipments of Attapulgite (Palygorskite) powders, granules, and related mineral products entered into between {LEGAL_NAME} ({BRAND_NAME}) ("Manufacturer / Seller") and the purchasing entity ("Buyer / Client"). Differing buyer terms apply only when expressly agreed in writing by {BRAND_NAME}.
          </p>
          
          <h3 style={{ marginTop: '36px' }}>2. Product Specifications, Quality & Certificate of Analysis (COA)</h3>
          <p style={{ marginBottom: '16px' }}>
            All standard grades (Salt Gel, API-13A Section 12, Natural Powder, Flux Fine-200, Premium 325, and Natural Granules) are manufactured against published Product Data Sheets (PDS). Describing drilling clay as manufactured to meet API Specification 13A Section 12 requirements (tested per API RP 13B-1) does not imply an API Monogram license.
          </p>
          <ul style={{ paddingLeft: '20px', marginBottom: '24px', color: 'var(--muted)' }}>
            <li><strong>Batch COA:</strong> Lot-wise Certificate of Analysis reporting is prepared on production batches covering applicable physical parameters (Fann 35 viscosity, wet sieve residue, moisture or chemical assay per grade) on order confirmation.</li>
            <li><strong>Tolerance Margins:</strong> Natural mineral products may exhibit minor variations in trace mineralogy that do not impair functional specifications within published data-sheet tolerances.</li>
            <li><strong>Pre-Shipment Inspection:</strong> Buyers may appoint independent third-party inspection agencies at the works or load port prior to dispatch, with inspection fees borne by the Buyer unless otherwise agreed in writing.</li>
          </ul>

          <h3 style={{ marginTop: '36px' }}>3. Custom Formulations & Tailored Mineral Shades</h3>
          <p style={{ marginBottom: '24px' }}>
            Where material is supplied to custom particle sizing, moisture targets or colour shade requirements, manufacturing commences upon written buyer approval of the target specification and agreed lot tolerances.
          </p>

          <h3 style={{ marginTop: '36px' }}>4. Export Packaging, Palletization & Containerization</h3>
          <p style={{ marginBottom: '16px' }}>
            Standard packaging consists of 25 kg woven HDPE bags with inner polyethylene (PE) moisture-barrier liners, or 1 metric ton (MT) bulk bags as confirmed on quotation.
          </p>
          <ul style={{ paddingLeft: '20px', marginBottom: '24px', color: 'var(--muted)' }}>
            <li><strong>ISPM-15 Pallets:</strong> Heat-treated ISPM-15 palletization with stretch film and corner protection is arranged where specified in the sales contract.</li>
            <li><strong>Container Loading:</strong> Typical 20ft FCL container stuffing weights (~20 to 22 MT depending on bag format and destination road limits) are confirmed on the Proforma Invoice.</li>
          </ul>

          <h3 style={{ marginTop: '36px' }}>5. Shipping Terms & Incoterms</h3>
          <p style={{ marginBottom: '24px' }}>
            Shipments are executed under agreed Incoterms (EXW Bhavnagar, FOB Mundra / Pipavav / Nhava Sheva, CIF or CFR destination port) as stated on the Proforma Invoice. Risk of loss transfers per the agreed Incoterm, and dispatch schedules are confirmed against production and vessel availability.
          </p>

          <h3 style={{ marginTop: '36px' }}>6. Sample Evaluation Policy</h3>
          <p style={{ marginBottom: '24px' }}>
            Requests for laboratory evaluation samples may be submitted through the RFQ form. Sample availability, quantity, documentation and courier arrangements are confirmed against commercial enquiries.
          </p>

          <h3 style={{ marginTop: '36px' }}>7. Commercial Terms & Payment</h3>
          <p style={{ marginBottom: '24px' }}>
            Payment terms and minimum order quantities (MOQ) are stated on each Proforma Invoice and sales contract, typically agreed via Letter of Credit (L/C) or Telegraphic Transfer (T/T). Banking charges outside India are borne by the Buyer unless otherwise agreed.
          </p>

          <h3 style={{ marginTop: '36px' }}>8. Technical Advice Disclaimer & Limitation of Liability</h3>
          <p style={{ marginBottom: '24px' }}>
            Technical guidance and data sheets provided by {BRAND_NAME} are offered in good faith for industrial evaluation. Because mixing shear, water chemistry and formulation inputs vary by plant, Buyers must independently validate product suitability for their process. Seller liability for any proven batch claim shall not exceed the invoice value of the specific lot in dispute.
          </p>

          <h3 style={{ marginTop: '36px' }}>9. Governing Law & Jurisdiction</h3>
          <p style={{ marginBottom: '24px' }}>
            All commercial transactions and legal disputes shall be governed by and construed in accordance with the laws of India, and subject to the exclusive jurisdiction of the competent courts in Bhavnagar, Gujarat, India.
          </p>

          <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--line)', textAlign: 'center' }}>
            <p style={{ color: 'var(--muted)', marginBottom: '20px' }}>
              Have specific contract terms, tender requirements, or compliance questions?
            </p>
            <Link to="/contact#rfq" className="btn btn-primary">
              Contact Commercial Team <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Products & Quick Navigation */}
      <section className="related-links-strip" style={{ background: '#fdfbf7', borderTop: '1px solid #ebdccb', padding: '36px 0' }}>
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '18px' }}>
            <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>STANDARD ATTAPULGITE PRODUCT GRADES</span>
            <Link to="/products" className="text-link" style={{ fontSize: '14px', fontWeight: 700 }}>Browse Complete Catalog (6 Grades) ↗</Link>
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
    </main>
  );
}
