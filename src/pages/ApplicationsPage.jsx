import { useState } from 'react';
import { Link } from 'react-router-dom';
import { industries } from '../data/industries';
import { products } from '../data/products';
import ProductModal from '../components/ProductModal';
import FaqAccordion from '../components/FaqAccordion';
import { BRAND_NAME, getWhatsAppUrl } from '../data/site.config';

export default function ApplicationsPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const getProductObj = (gradeId) => {
    return products.find((p) => p.id === gradeId);
  };

  return (
    <main>
      <section className="page-hero applications-hero">
        <div className="container">
          <div>
            <span className="section-number">INDUSTRIAL APPLICATIONS</span>
            <h1>
              Attapulgite Applications<br />
              <em>by Industry</em>
            </h1>
            <p>
              From saline drilling mud to architectural coatings, attapulgite brings rheology control, absorption, binding and suspension stability to demanding industrial processes. Specialized drilling grades maintain viscosity in saturated brine formations, while micronised 325 mesh powder serves as a thixotrope in paints, Flux Fine-200 suspends foundry core washes, and screened 1–5 mm granules serve absorbents and pet care.
            </p>
            <div className="hero-cta-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '20px 0 24px' }}>
              <Link to="/contact#rfq" className="btn btn-primary" title="Request commercial quote for industrial attapulgite applications">
                Request Quote <span>↗</span>
              </Link>
              <a
                href={getWhatsAppUrl(`Hello ${BRAND_NAME}, I would like to discuss attapulgite grades for our industrial application.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                title={`Direct WhatsApp chat with ${BRAND_NAME} applications engineer`}
              >
                WhatsApp <span>↗</span>
              </a>
            </div>
          </div>
          <figure className="page-visual">
            <img
              src="/assets/applications-industries.webp"
              alt="Attapulgite shown for drilling, foundry, coatings and agricultural applications"
              width="1536"
              height="1024"
              loading="eager"
              decoding="async"
              fetchpriority="high"
            />
          </figure>
        </div>
      </section>

      <section className="function-strip">
        <div className="container">
          <span>VISCOSITY</span>
          <span>SUSPENSION</span>
          <span>ABSORPTION</span>
          <span>BINDING</span>
          <span>STABILITY</span>
        </div>
      </section>

      <section className="p5-band section-pad" aria-labelledby="what-is-attapulgite-heading">
        <div className="container">
          <div className="p5-editorial-card prose-content">
            <span className="section-number">MINERAL OVERVIEW &amp; SECTOR ROLES</span>
            <h2 id="what-is-attapulgite-heading">What is attapulgite clay and where is it used</h2>
            <p>
              Buyers researching what is attapulgite clay find a naturally occurring hydrated magnesium aluminium silicate mineral — classified mineralogically as palygorskite — whose rod-shaped needle crystals function differently from flat swelling bentonites. Core attapulgite uses span saline oilfield drilling muds, architectural coatings rheology, high-temperature foundry mould washes, agrochemical carriers, fertilizer anti-caking, livestock feed pellet binders, and industrial spill absorbents. Across established industrial applications for attapulgite, sheared crystal bundles interlock into a mechanical gel lattice that resists dissolved salts, elevated heat and microbial attack. Meanwhile, new applications for attapulgite continue growing across specialized construction sealants, elastomeric roof mastics, catalyst carriers and low-dust active granulations. Review our{' '}
              <Link to="/products/api-13a-section-12-attapulgite-powder" className="seo-keyword-link">API 13A Section 12 attapulgite powder</Link>, inspect all{' '}
              <Link to="/products" className="seo-keyword-link">six manufactured grades</Link>, or{' '}
              <Link to="/contact#rfq" className="seo-keyword-link">submit an application enquiry</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Comprehensive Industry Grid */}
      <section className="industry-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-number">16 TARGET INDUSTRIES</span>
              <h2>
                Grade-to-industry<br />
                <span>performance mapping.</span>
              </h2>
            </div>
            <p>Select any recommended grade to review published data sheet parameters, test limits and packing formats.</p>
          </div>

          <div className="industry-grid">
            {industries.map((ind, i) => (
              <article key={i} className="industry-card">
                <div className="industry-card-top">
                  <div className="industry-icon-pill">
                    <span className="ind-icon">{ind.icon || '🏭'}</span>
                    <span className="ind-profile-tag">APPLICATION PROFILE</span>
                  </div>
                  <span className="industry-index">0{i + 1 > 9 ? i + 1 : `0${i + 1}`}</span>
                </div>

                <div className="industry-card-body">
                  <h3>{ind.name}</h3>
                  <p className="industry-desc">{ind.shortDesc}</p>
                  
                  <div className="industry-benefit-box">
                    <span className="benefit-icon">✨</span>
                    <div>
                      <strong>Key Performance Advantage:</strong>
                      <span>{ind.keyBenefit}</span>
                    </div>
                  </div>
                </div>

                <div className="industry-card-footer">
                  <small className="grades-label">RECOMMENDED GRADES:</small>
                  <div className="grade-badges-inline">
                    {ind.recommendedGrades.map((gId) => {
                      const p = getProductObj(gId);
                      if (!p) return null;
                      return (
                        <Link
                          key={gId}
                          to={`/products/${p.slug || p.id}`}
                          className="grade-pill-link"
                        >
                          <span>{p.shortName}</span>
                          <small>({p.form})</small>
                          <span className="pill-arrow">↗</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}

            <article className="industry-quote industry-card">
              <div className="quote-badge">💡 TECHNICAL MATCHING</div>
              <h3>Tell us what performance you need.</h3>
              <p>Our Bhavnagar technical team will evaluate your process rheology, mesh cut, or absorption needs and formulate matching grade samples.</p>
              <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
                <Link className="btn btn-white" to="/contact">
                  Request Grade Advice <span>↗</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Applications FAQ Section */}
      <FaqAccordion
        limit={4}
        showFilter={false}
        showViewAllBtn={true}
        title={
          <>
            Industrial Application Questions,<br />
            <span>answered with data.</span>
          </>
        }
        subtitle="Practical technical answers on specifying attapulgite clay across drilling mud, paint, foundry, and absorbent formulations."
      />

      {/* Related Products & Quick Navigation */}
      <section className="related-links-strip" style={{ background: '#faf6f0', borderTop: '1px solid #ebdccb', borderBottom: '1px solid #ebdccb', padding: '36px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
            <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>RECOMMENDED ATTAPULGITE PRODUCT GRADES</span>
            <Link to="/contact#rfq" className="text-link" style={{ fontSize: '14px', fontWeight: 700 }}>Contact Bento Clay Tech Technical Sales ↗</Link>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/products/salt-gel-attapulgite-powder" className="grade-pill-link" title="Salt Gel Attapulgite for Drilling Mud">Salt Gel Drilling Clay ↗</Link>
            <Link to="/products/api-13a-section-12-attapulgite-powder" className="grade-pill-link" title="API 13A Section 12 Attapulgite Powder">API 13A Section 12 Powder ↗</Link>
            <Link to="/products/premium-325-attapulgite-powder" className="grade-pill-link" title="Attapulgite for Paint and Coatings">325 Mesh Paint Thixotrope ↗</Link>
            <Link to="/products/flux-fine-200-attapulgite-powder" className="grade-pill-link" title="Attapulgite for Foundry Core Wash">Flux Fine-200 Foundry Clay ↗</Link>
            <Link to="/products/attapulgite-natural-powder" className="grade-pill-link" title="Attapulgite for Animal Feed Carrier">Attapulgite Natural Powder ↗</Link>
            <Link to="/products/attapulgite-natural-granules-1-5mm" className="grade-pill-link" title="Attapulgite for Cat Litter and Absorbents">1-5 mm Absorbent Granules ↗</Link>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="container">
          <div>
            <span>DIRECT TECHNICAL & COMMERCIAL INQUIRIES</span>
            <h2>Need grade recommendations for your application?</h2>
          </div>
          <Link className="btn btn-white" to="/contact#rfq">
            Request quotation <b>↗</b>
          </Link>
        </div>
      </section>

      {/* Specification Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  );
}
