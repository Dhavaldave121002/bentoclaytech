import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { industries } from '../data/industries';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import ProductModal from '../components/ProductModal';
import GradeComparisonTable from '../components/GradeComparisonTable';
import FaqAccordion from '../components/FaqAccordion';
import useScrollReveal from '../hooks/useScrollReveal';
import AnimatedCounter from '../components/AnimatedCounter';
import TeamVideoSection from '../components/TeamVideoSection';
import HeroClayShowcase from '../components/HeroClayShowcase';
import BentoclayHeroSlider from '../components/BentoclayHeroSlider';
import RfqForm from '../components/RfqForm';
import { PHONE, TEL_URI } from '../data/site.config';

export default function HomePage() {
  const [filter, setFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [industryView, setIndustryView] = useState('scroll');

  // High-performance scroll reveal animation trigger
  useScrollReveal([filter, loading]);

  const handleFilterChange = (newCat) => {
    if (newCat === filter) return;
    setLoading(true);
    setFilter(newCat);
    setTimeout(() => {
      setLoading(false);
    }, 180);
  };

  const filteredProducts = products.filter((p) => {
    if (filter === 'all') return true;
    return p.categories.includes(filter);
  });

  const getCount = (cat) => {
    if (cat === 'all') return products.length;
    return products.filter((p) => p.categories.includes(cat)).length;
  };

  return (
    <main>
      {/* Featured Brush-Splash Mineral Banner Slider (Matching bentoclay.com) */}
      <BentoclayHeroSlider />

      {/* Dynamic Clay & Mine Showcase Hero */}
      <HeroClayShowcase />

      {/* Intro Mineral Story */}
      <section className="intro section-pad" id="about">
        <div className="container intro-grid reveal-on-scroll">
          <div>
            <span className="section-number">01 / OUR MINERAL</span>
            <h2>
              One remarkable clay.<br />
              <span>Countless possibilities.</span>
            </h2>
          </div>
          <div className="intro-text">
            <p>
              Attapulgite is a naturally occurring hydrated aluminium magnesium silicate. Unlike plate-structured swelling clays such as bentonite, its rod-like crystals can build viscosity through mechanical entanglement. Bento Clay Tech is an attapulgite powder manufacturer in India and a Bhavnagar-based supplier of palygorskite clay grades for industrial applications.
            </p>
            <p>
              Attapulgite is used in saline drilling fluids as well as in selected industrial applications. Explore our <Link to="/products/salt-gel-attapulgite-powder" className="seo-keyword-link">Salt Gel</Link> and <Link to="/products/api-13a-section-12-attapulgite-powder" className="seo-keyword-link">API 13A Section 12</Link> drilling grades, read about our <Link to="/about" className="seo-keyword-link">Kardej, Bhavnagar processing works</Link>, and review each product data sheet for its stated requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Team & Plant Operations Video Showcase */}
      <TeamVideoSection />

      {/* Products Section */}
      <section className="products section-pad" id="products">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-number">02 / PRODUCT RANGE</span>
              <h2>
                Six grades, one mineral,<br />
                <span>six different jobs.</span>
              </h2>
            </div>
            <p>Specifications below are taken from the published Bento Clay Tech data sheet for each grade. We supply attapulgite powder in bulk and 1–5 mm granules, including a 325 mesh attapulgite powder grade. Compare products or contact us to confirm availability and suitability for your application.</p>
          </div>

          <div className="filter-bar" role="group" aria-label="Product filters">
            <button
              className={`filter ${filter === 'all' ? 'active' : ''}`}
              aria-pressed={filter === 'all'}
              onClick={() => handleFilterChange('all')}
              type="button"
            >
              All products <b>{getCount('all')}</b>
            </button>
            <button
              className={`filter ${filter === 'drilling' ? 'active' : ''}`}
              aria-pressed={filter === 'drilling'}
              onClick={() => handleFilterChange('drilling')}
              type="button"
            >
              Drilling <b>{getCount('drilling')}</b>
            </button>
            <button
              className={`filter ${filter === 'industrial' ? 'active' : ''}`}
              aria-pressed={filter === 'industrial'}
              onClick={() => handleFilterChange('industrial')}
              type="button"
            >
              Industrial <b>{getCount('industrial')}</b>
            </button>
            <button
              className={`filter ${filter === 'natural' ? 'active' : ''}`}
              aria-pressed={filter === 'natural'}
              onClick={() => handleFilterChange('natural')}
              type="button"
            >
              Natural <b>{getCount('natural')}</b>
            </button>
          </div>

          <div className="product-grid" id="productGrid">
            {loading ? (
              [...Array(filter === 'all' ? 6 : getCount(filter) || 3)].map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))
            ) : (
              filteredProducts.map((p) => {
                const originalIndex = products.findIndex((orig) => orig.id === p.id);
                return (
                  <ProductCard
                    key={p.id}
                    product={p}
                    index={originalIndex}
                    onViewDetails={setSelectedProduct}
                  />
                );
              })
            )}
          </div>

          <div className="p5-editorial-card prose-content" style={{ marginTop: '36px' }} aria-labelledby="home-mfg-heading">
            <span className="section-number">DIRECT PLANT SUPPLY &amp; QUOTATION</span>
            <h2 id="home-mfg-heading">Attapulgite clay powder from a Bhavnagar manufacturer</h2>
            <p>
              As a primary attapulgite supplier based in Kardej, Bhavnagar, Gujarat, Bento Clay Tech processes raw palygorskite mineral in-house into six industrial attapulgite clay powder and granular grades — including{' '}
              <Link to="/products/api-13a-section-12-attapulgite-powder" className="seo-keyword-link">API 13A Section 12 attapulgite powder</Link>,{' '}
              <Link to="/products/salt-gel-attapulgite-powder" className="seo-keyword-link">Salt Gel drilling clay</Link>,{' '}
              <Link to="/products/premium-325-attapulgite-powder" className="seo-keyword-link">Premium 325 mesh coatings powder</Link>,{' '}
              <Link to="/products/flux-fine-200-attapulgite-powder" className="seo-keyword-link">Flux Fine-200 foundry binder</Link>,{' '}
              <Link to="/products/attapulgite-natural-powder" className="seo-keyword-link">Natural 200 mesh powder</Link>, and{' '}
              <Link to="/products/attapulgite-natural-granules-1-5mm" className="seo-keyword-link">1–5 mm absorbent granules</Link>. Unlike brokered or multi-tier attapulgite clay suppliers, direct purchasing from our Bhavnagar processing works provides lot traceability and open laboratory data sheets. Attapulgite clay price is quoted against grade, packing format (25 kg HDPE liner bags or 1 metric ton (MT) jumbo bags), order volume in metric tons (MT), and agreed Incoterms (EXW, FOB, CIF, or CFR). Review our complete{' '}
              <Link to="/products" className="seo-keyword-link">attapulgite products portfolio</Link> or{' '}
              <Link to="/contact#rfq" className="seo-keyword-link">request a commercial quotation</Link>.
            </p>
          </div>

          <div style={{ textAlign: 'center', marginTop: '32px' }}>
            <Link className="text-link" to="/products" style={{ display: 'inline-flex', fontSize: '15px', fontWeight: 'bold' }}>
              Explore all 6 attapulgite grades &amp; specifications catalog <span style={{ marginLeft: '8px' }}>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Grade Comparison Matrix */}
      <GradeComparisonTable onSelectProduct={setSelectedProduct} />

      {/* Interactive Customizer Banner Callout */}
      <section className="customizer-callout-section reveal-on-scroll">
        <div className="container">
          <div className="customizer-callout-card">
            <div className="callout-content">
              <span className="section-number">TAILORED MINERAL RHEOLOGY</span>
              <h2>Configure Specifications Directly on Any Product Grade</h2>
              <p>
                Need specialized mesh fineness (100–325 mesh), high-salinity drilling rheology, calcined low moisture, or export palletization? Click any product to access its built-in interactive specification customizer and dispatch instant quotes.
              </p>
              <div className="callout-badges">
                <span>✓ Grade-Specific Parameters</span>
                <span>✓ Real-time Packaging Breakdown</span>
                <span>✓ Direct WhatsApp & Mail Inquiries</span>
              </div>
            </div>
            <div className="callout-actions">
              <Link to="/products/premium-325-attapulgite-powder#customizer-section" className="btn btn-primary btn-lg">
                Customize Premium 325 ⚙
              </Link>
              <Link to="/products/salt-gel-attapulgite-powder#customizer-section" className="btn btn-outline">
                Customize Salt Gel Grade ⚙
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Bentoclay (How We Work) */}
      <section className="why section-pad" id="why-us">
        <div className="container">
          <div className="section-head light reveal-on-scroll">
            <div>
              <span className="section-number">03 / HOW WE WORK</span>
              <h2>
                Specification-led supply,<br />
                <span>not generic clay.</span>
              </h2>
            </div>
            <p>Every lot is milled, screened and tested at our Kardej, Bhavnagar processing works in Gujarat against published data sheet requirements for domestic buyers and export shipments on request.</p>
          </div>

          <div className="value-grid">
            <article className="reveal-on-scroll stagger-1">
              <b>01</b>
              <span className="value-icon">⌁</span>
              <h3>Parameter-controlled</h3>
              <p>Grades are controlled on the physical value your formulation requires: 600 rpm Fann viscosity, wet sieve residue, Brookfield viscosity or swelling index.</p>
            </article>
            <article className="reveal-on-scroll stagger-2">
              <b>02</b>
              <span className="value-icon">◎</span>
              <h3>Published data sheets</h3>
              <p>Drilling-grade requirements are manufactured to meet API Specification 13A Section 12 and tested per API RP 13B-1 on daily composite production samples.</p>
            </article>
            <article className="reveal-on-scroll stagger-3">
              <b>03</b>
              <span className="value-icon">◇</span>
              <h3>Powder &amp; granules</h3>
              <p>Processed across micronised 325 mesh powders, 200 mesh industrial and foundry grades, and screened 1–5 mm non-swelling absorbent granules.</p>
            </article>
            <article className="reveal-on-scroll stagger-4">
              <b>04</b>
              <span className="value-icon">↗</span>
              <h3>Export-ready packing</h3>
              <p>Packed in 25 kg HDPE bags with PE inner liner or 1 metric ton (MT) bulk bags on request. Export shipments from Mundra, Pipavav and Nhava Sheva ports on request under EXW, FOB, CIF or CFR terms.</p>
            </article>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginTop: '32px' }}>
            <Link className="text-link" to="/why-us" style={{ color: '#e6be8a', fontWeight: 'bold' }}>
              Explore quality testing &amp; supply process ↗
            </Link>
            <Link className="text-link" to="/blog" style={{ color: '#e6be8a', fontWeight: 'bold' }}>
              Read attapulgite technical articles ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="applications section-pad reveal-on-scroll" id="industries">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-number">04 / INDUSTRIES SERVED</span>
              <h2>
                Where our attapulgite<br />
                <span>serves industrial processes.</span>
              </h2>
            </div>
            <p>
              Formulated for saline drilling fluids, industrial coatings rheology, foundry core washes and absorbent applications across 16 sectors.
            </p>
          </div>

          {/* Mobile View Switcher & Swipe Hint */}
          <div className="industry-mobile-controls">
            <div className="industry-view-toggle" role="group" aria-label="Industries view mode">
              <button
                type="button"
                className={`industry-toggle-btn ${industryView === 'scroll' ? 'active' : ''}`}
                onClick={() => setIndustryView('scroll')}
              >
                <span>↔</span> Swipe View
              </button>
              <button
                type="button"
                className={`industry-toggle-btn ${industryView === 'grid' ? 'active' : ''}`}
                onClick={() => setIndustryView('grid')}
              >
                <span>☷</span> Grid View
              </button>
            </div>
            {industryView === 'scroll' && (
              <span className="industry-swipe-tip">Swipe sideways ↔</span>
            )}
          </div>

          <div className={`industries-pill-cloud mode-${industryView}`}>
            {industries.map((ind, i) => (
              <Link key={i} to="/applications" className="industry-pill" title={`${ind.name} - ${ind.shortDesc}`}>
                <span className="industry-pill-icon" aria-hidden="true">{ind.icon}</span>
                <span className="industry-pill-name">{ind.name}</span>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link className="text-link" to="/applications" style={{ display: 'inline-flex', fontSize: '15px', fontWeight: 'bold' }}>
              See all 16 industry applications with technical specs <span style={{ marginLeft: '8px' }}>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Accordion (Featured 4 Questions with link to /faq) */}
      <FaqAccordion limit={4} showFilter={false} showViewAllBtn={true} />

      {/* Contact CTA Section */}
      <section className="contact" id="contact">
        <div className="container contact-card reveal-on-scroll">
          <div>
            <span className="eyebrow">
              <span></span> LET'S WORK TOGETHER
            </span>
            <h2>Need a grade matched to your formulation?</h2>
            <p>
              Share your viscosity, mesh, or absorption target. Our Bhavnagar technical team replies with matching grade recommendations, published PDS, and 25 kg pricing.
            </p>
          </div>
          <div className="contact-actions">
            <Link className="btn btn-white" to="/contact#rfq">
              Request a quote <span>↗</span>
            </Link>
            <a className="phone" href={TEL_URI}>
              Call us: {PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Embedded RFQ Form Above Footer */}
      <section className="rfq-band section-pad">
        <div className="container">
          <RfqForm
            id="rfq"
            heading="Request an Attapulgite Quotation"
            subheading="Send your required grade, volume and destination port directly from our homepage. Our Kardej, Bhavnagar desk replies with pricing, packing and dispatch details."
            sourceLabel="/"
          />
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
