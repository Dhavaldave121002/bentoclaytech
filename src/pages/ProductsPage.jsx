import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import ProductModal from '../components/ProductModal';
import GradeComparisonTable from '../components/GradeComparisonTable';
import FaqAccordion from '../components/FaqAccordion';
import useScrollReveal from '../hooks/useScrollReveal';
import { BRAND_NAME, getWhatsAppUrl, PHONE } from '../data/site.config';

export default function ProductsPage() {
  const [filter, setFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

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
      <section className="page-hero products-catalog-hero">
        <div className="product-hero-backdrop" aria-hidden="true">
          <div
            className="product-backdrop-img"
            style={{ backgroundImage: `url('/assets/optimized/bentoclay-mine-bg-1376.jpg')` }}
          />
          <div className="product-backdrop-overlay" />
          <div className="product-backdrop-brush" />
        </div>
        <div className="container product-hero-content-relative">
          <span className="section-number">PRODUCT PORTFOLIO / 06 GRADES</span>
          <h1>
            Attapulgite Powder Grades<br />
            <em>and Specifications</em>
          </h1>
          <p>
            Six attapulgite grades for drilling and industrial applications, with specifications taken from the published product data sheets. As an attapulgite powder manufacturer in India, we handle product enquiries from Bhavnagar; contact our team to confirm grade availability, bulk packaging and delivery options for your destination.
          </p>
          <div className="portfolio-hero-pills" aria-label="Available Product Grades">
            <span className="hero-grade-tag">⚡ SG: 35 cps Salt Gel</span>
            <span className="hero-grade-tag">🛡️ API-13A Sec 12 Drilling</span>
            <span className="hero-grade-tag">🎨 P325 Paint Thixotrope</span>
            <span className="hero-grade-tag">🔥 FF200 Foundry Flux</span>
            <span className="hero-grade-tag">🐾 G15 Absorbent Granules</span>
            <span className="hero-grade-tag">🌾 NP Natural Agro Carrier</span>
          </div>
          <div className="hero-actions" style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link className="btn btn-primary" to="/contact#rfq" title="Get Quote for Attapulgite Powder and Granules">
              Request Quote <span>↗</span>
            </Link>
            <a
              className="btn btn-whatsapp"
              href={getWhatsAppUrl(`Hello ${BRAND_NAME}, please send a quotation for your attapulgite grades.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp (${PHONE})`}
            >
              WhatsApp <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filterable Products */}
      <section className="products page-products" id="products">
        <div className="container">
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
        </div>
      </section>

      {/* Grade Comparison Table */}
      <GradeComparisonTable onSelectProduct={setSelectedProduct} />

      {/* Direct Manufacturer Pricing & Bulk Ordering Basis */}
      <section className="p5-band section-pad" aria-labelledby="catalog-pricing-heading">
        <div className="container">
          <div className="p5-editorial-card prose-content">
            <span className="section-number">COMMERCIAL PRICING BASIS</span>
            <h2 id="catalog-pricing-heading">Attapulgite clay powder supplier and manufacturer pricing</h2>
            <p>
              Industrial procurement from an attapulgite clay powder supplier is quoted against verified laboratory requirements rather than a flat retail price list. Bento Clay Tech calculates every batch quotation from Kardej, Bhavnagar using four confirmed inputs: target grade — such as{' '}
              <Link to="/products/api-13a-section-12-attapulgite-powder" className="seo-keyword-link">API 13A Section 12 attapulgite powder</Link> or{' '}
              <Link to="/products/salt-gel-attapulgite-powder" className="seo-keyword-link">Salt Gel attapulgite powder</Link> — chosen packaging (25 kg moisture-barrier HDPE sacks or 1 metric ton (MT) jumbo bags), order quantity in metric tons (MT), and delivery terms (domestic truckload EXW or FOB, CIF and CFR container shipments via Mundra, Pipavav and Nhava Sheva ports on request). Compare full specification tolerances in the table above and{' '}
              <Link to="/contact#rfq" className="seo-keyword-link">request formal pricing through our RFQ desk</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Technical FAQ */}
      <FaqAccordion limit={4} showFilter={false} showViewAllBtn={true} />

      <section className="page-cta reveal-on-scroll">
        <div className="container">
          <div>
            <span>NEED TECHNICAL GUIDANCE?</span>
            <h2>Let’s identify the right grade for your process.</h2>
          </div>
          <Link className="btn btn-white" to="/contact#rfq">
            Discuss your application <b>↗</b>
          </Link>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  );
}
