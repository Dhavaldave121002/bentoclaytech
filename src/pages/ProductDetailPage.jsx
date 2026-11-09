import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { products } from '../data/products';
import { blogArticles } from '../data/blogData';
import {
  ADDRESS,
  BRAND_NAME,
  CHEMICAL_FORMULA,
  EMAIL,
  getWhatsAppUrl,
  PHONE,
  TEL_URI
} from '../data/site.config';
import ProductCard from '../components/ProductCard';
import ProductDetailSkeleton from '../components/ProductDetailSkeleton';
import GradeCustomizer from '../components/GradeCustomizer';
import RfqForm from '../components/RfqForm';
import NotFoundPage from './NotFoundPage';
import useScrollReveal from '../hooks/useScrollReveal';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const prevSlugRef = useRef(slug);
  const [isLoading, setIsLoading] = useState(false);
  const [showCustomizer, setShowCustomizer] = useState(
    location.hash === '#customizer-section'
  );
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });

  const handleZoomMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
    const tiltX = -((y - 50) / 50) * 4.5;
    const tiltY = ((x - 50) / 50) * 4.5;
    setCardTilt({ x: tiltX, y: tiltY });
  };

  const handleZoomLeave = () => {
    setIsZooming(false);
    setZoomPos({ x: 50, y: 50 });
    setCardTilt({ x: 0, y: 0 });
  };

  useScrollReveal([slug, isLoading]);

  // Find product by slug or id
  const product = products.find((p) => p.slug === slug || p.id === slug);

  const openAndScrollToCustomizer = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setShowCustomizer(true);
    setTimeout(() => {
      const el = document.getElementById('customizer-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  useEffect(() => {
    if (prevSlugRef.current === slug) return;
    prevSlugRef.current = slug;
    setShowCustomizer(location.hash === '#customizer-section');
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 150);
    return () => clearTimeout(timer);
  }, [slug, location.hash]);

  useEffect(() => {
    if (location.hash === '#customizer-section' && !isLoading) {
      setShowCustomizer(true);
      const t = setTimeout(() => {
        const el = document.getElementById('customizer-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 220);
      return () => clearTimeout(t);
    }
  }, [location.hash, slug, isLoading]);

  if (!product) {
    return <NotFoundPage />;
  }

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  // Strictly 2 related products per T4 / T9
  const relatedProducts = (product.related || [])
    .map((relSlug) => products.find((p) => p.slug === relSlug || p.id === relSlug))
    .filter(Boolean)
    .slice(0, 2);

  const matchingArticle = blogArticles.find((b) => b.slug === product.blogSlug);
  const hasResults = product.specs.some((s) => s.result);
  const pdsHref = `/pds/${product.pdsName || `PDS-${product.id}.pdf`}`;
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${BRAND_NAME}, I would like a quotation and specification details for ${product.name} (${product.shortName}).`
  );
  const packagingDetails = product.packagingDetails || {
    packing: product.packing || '25 kg HDPE bags with inner PE liner; 1 MT jumbo bags on request.',
    moq: 'Confirmed per destination and bag format during quotation.',
    leadTime: 'Confirmed on order scheduling from Kardej, Bhavnagar plant.',
    ports: 'Export shipments from Mundra, Pipavav and Nhava Sheva ports on request.',
    incoterms: 'EXW Bhavnagar, FOB, CIF and CFR commercial terms agreed per order.'
  };

  return (
    <main className="product-detail-page">
      {/* ================================================================
          BLOCKS 1, 2 & 3: BREADCRUMB, H1 & ABOVE-THE-FOLD SUMMARY
          ================================================================ */}
      <section className="product-detail-hero">
        <div className="product-hero-backdrop" aria-hidden="true">
          <div
            className="product-backdrop-img"
            style={{ backgroundImage: `url('/assets/optimized/bentoclay-mine-bg-1376.jpg')` }}
          />
          <div className="product-backdrop-overlay" />
          <div className="product-backdrop-brush" />
        </div>

        <div className="container product-hero-content-relative">
          {/* 1. Breadcrumb (Home > Products > Product) */}
          <div className="product-hero-top-meta">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumb-sep">/</span>
              <Link to="/products">Products</Link>
              <span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">{product.shortName}</span>
            </nav>

            <div className="mineral-cas-strip" aria-label="Mineral Identification">
              <span className="cas-tag">CAS: 12174-11-7</span>
              <span className="cas-tag">HS CODE: 25084000</span>
              <span className="cas-tag">PALYGORSKITE</span>
            </div>
          </div>

          <div className="product-hero-grid">
            <div className="product-hero-copy">
              <span className="eyebrow">{product.eyebrow}</span>
              {/* 2. H1 */}
              <h1>{product.h1 || product.name}</h1>
              <div className="hairline"></div>

              {/* 3a. One-sentence value statement */}
              <p className="product-hero-tagline">{product.tagline}</p>

              {/* 3b. 3 Key Spec Chips */}
              {product.specChips && product.specChips.length > 0 && (
                <ul className="product-spec-chips" aria-label="Key technical specifications">
                  {product.specChips.slice(0, 3).map((chip, idx) => (
                    <li key={idx} className="product-spec-chip">
                      <span className="chip-label">{chip.label}</span>
                      <strong className="chip-value">{chip.value}</strong>
                    </li>
                  ))}
                </ul>
              )}

              {/* 3c. Action Buttons: Request quote (#product-rfq), WhatsApp RFQ, Download PDS */}
              <div className="product-hero-actions">
                <a
                  href="#product-rfq"
                  className="btn btn-primary"
                >
                  Request Quote <span>↓</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  title={`Direct WhatsApp RFQ for ${product.name}`}
                >
                  WhatsApp RFQ <span>↗</span>
                </a>
                <a
                  href={pdsHref}
                  download={product.pdsName || `${product.slug}-pds.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                  data-product={product.slug}
                  title={`Download ${product.name} Product Data Sheet (PDF)`}
                >
                  Download PDS (PDF) <span>↓</span>
                </a>
              </div>
            </div>

            {/* Product Hero Media */}
            <div className="product-hero-media">
              <div
                className={`product-image-card ${isZooming ? 'is-zoomed' : ''}`}
                onMouseEnter={() => setIsZooming(true)}
                onMouseMove={handleZoomMove}
                onMouseLeave={handleZoomLeave}
                title="Hover & move cursor to inspect mineral texture"
                style={{
                  transform: isZooming
                    ? `perspective(1000px) rotateX(${cardTilt.x.toFixed(2)}deg) rotateY(${cardTilt.y.toFixed(2)}deg)`
                    : undefined
                }}
              >
                <div
                  className="zoom-image-wrapper"
                  style={{
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                    transform: isZooming ? 'scale(1.38)' : 'scale(1)'
                  }}
                >
                  <img
                    src={product.image}
                    alt={
                      product.form === 'Granules'
                        ? `${product.name} attapulgite granules sample`
                        : `${product.name} attapulgite powder sample`
                    }
                    width="480"
                    height="480"
                    loading="eager"
                    decoding="async"
                    fetchpriority="high"
                    className="product-main-photo"
                  />
                </div>

                <div className="photo-caption-badge">
                  <span>{product.type.toUpperCase()}</span> · <b>{product.form.toUpperCase()}</b>
                </div>

                <div className={`zoom-lens-hint ${isZooming ? 'active' : ''}`} aria-hidden="true">
                  <span>{isZooming ? 'Inspecting 138%' : 'Hover to Zoom'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          BLOCKS 4 TO 8: SPECS, APPLICATIONS, PACKAGING, SUPPLY AREAS, FAQ
          ================================================================ */}
      <section className="product-body-section section-pad">
        <div className="container product-body-grid">
          <div className="product-main-col">
            {/* 4. Specification Table */}
            <section id="specs" className="tech-specs-block" aria-labelledby="specs-heading">
              <h2 id="specs-heading">
                {product.specsHeading || `${product.shortName} Physical & Chemical Specifications`}
              </h2>

              {product.inShort && (
                <div className="in-short-box">
                  <span className="in-short-eyebrow">TECHNICAL SUMMARY</span>
                  <p>{product.inShort}</p>
                </div>
              )}

              <div className="table-responsive">
                <table className="spec-table-detail">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Specification Requirement</th>
                      {hasResults && <th>Reported PDS Result</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {product.specs.map((s, i) => (
                      <tr key={i}>
                        <td className="param-title">{s.parameter}</td>
                        <td className="param-req">{s.requirement}</td>
                        {hasResults && (
                          <td className="param-res">
                            <strong>{s.result || '—'}</strong>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {product.specNote && (
                <p className="spec-footnote">
                  <em>Standard Note:</em> {product.specNote}
                </p>
              )}

              {/* Direct Un-gated PDS Banner */}
              <div className="pds-download-card">
                <div className="pds-download-info">
                  <span className="pds-icon" aria-hidden="true">📄</span>
                  <div>
                    <strong>Published Product Data Sheet (PDF)</strong>
                    <span>Laboratory physical parameters, chemical ranges and packing summary</span>
                  </div>
                </div>
                <a
                  href={pdsHref}
                  download={product.pdsName || `${product.slug}-pds.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-product={product.slug}
                  className="btn btn-primary btn-sm"
                  title={`Download ${product.name} Product Data Sheet`}
                >
                  Download {product.shortName} PDS ↓
                </a>
              </div>

              {product.overview && product.overview.length > 0 && (
                <div className="tech-overview-inline prose-content">
                  <h3>Mineralogy &amp; Processing Overview</h3>
                  {product.overview.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              )}

              {product.technicalSections && product.technicalSections.length > 0 && (
                <div className="tech-technical-block">
                  {product.technicalSections.map((sec) => (
                    <div
                      key={sec.id}
                      id={sec.id}
                      className="p5-editorial-card prose-content"
                    >
                      <h2 id={`${sec.id}-heading`}>{sec.heading}</h2>
                      {sec.paragraphs.map((parts, pIdx) => (
                        <p key={pIdx}>
                          {parts.map((seg, sIdx) => {
                            if (typeof seg === 'string') return seg;
                            if (seg.to && seg.to.startsWith('#')) {
                              return (
                                <a key={sIdx} href={seg.to} className="seo-keyword-link">
                                  {seg.label}
                                </a>
                              );
                            }
                            return (
                              <Link key={sIdx} to={seg.to} className="seo-keyword-link">
                                {seg.label}
                              </Link>
                            );
                          })}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 5. Applications */}
            {product.apps && product.apps.length > 0 && (
              <section id="applications" className="tech-apps-block" aria-labelledby="apps-heading">
                <h2 id="apps-heading">Applications</h2>
                <ul className="apps-detail-grid">
                  {product.apps.map((app, i) => (
                    <li key={i} className="app-card">
                      <span className="app-dot" aria-hidden="true"></span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
                <p className="apps-cross-link">
                  Compare sector formulations across all grades on our{' '}
                  <Link to="/applications">Attapulgite Applications by Industry</Link> guide
                  {matchingArticle && (
                    <>
                      {' '}
                      or read our technical guide:{' '}
                      <Link to={`/blog/${matchingArticle.slug}`}>{matchingArticle.title}</Link>.
                    </>
                  )}
                </p>
              </section>
            )}

            {/* 6. Packaging, MOQ, Lead Time, Ports & Incoterms */}
            <section id="packaging" className="tech-logistics-block" aria-labelledby="logistics-heading">
              <h2 id="logistics-heading">Packaging, MOQ, Lead Time, Ports &amp; Incoterms</h2>
              <dl className="product-logistics-grid">
                <div className="logistics-item">
                  <dt>Standard Packing</dt>
                  <dd>{packagingDetails.packing}</dd>
                </div>
                <div className="logistics-item">
                  <dt>Minimum Order Quantity (MOQ)</dt>
                  <dd>{packagingDetails.moq}</dd>
                </div>
                <div className="logistics-item">
                  <dt>Production Lead Time</dt>
                  <dd>{packagingDetails.leadTime}</dd>
                </div>
                <div className="logistics-item">
                  <dt>Dispatch Ports</dt>
                  <dd>{packagingDetails.ports}</dd>
                </div>
                <div className="logistics-item logistics-item-full">
                  <dt>Commercial Incoterms</dt>
                  <dd>{packagingDetails.incoterms}</dd>
                </div>
              </dl>
            </section>

            {/* 7. Supply Areas (unique per product page) */}
            {product.supplyAreas && (
              <section id="supply-areas" className="tech-supply-block" aria-labelledby="supply-heading">
                <div className="product-supply-box">
                  <h2 id="supply-heading">Supply Areas &amp; Dispatch Routes</h2>
                  <p>{product.supplyAreas}</p>
                </div>
              </section>
            )}

            {/* 8. FAQ (3 to 5 Q&As, visible on page for users & crawlers) */}
            {product.faqs && product.faqs.length > 0 && (
              <section id="faq" className="tech-faqs-block" aria-labelledby="faq-heading">
                <h2 id="faq-heading">Frequently Asked Questions</h2>
                <div className="grade-faq-list grade-faq-visible">
                  {product.faqs.map((faq, i) => (
                    <article key={i} className="grade-faq-item grade-faq-item-open">
                      <h3 className="grade-faq-q-heading">{faq.q}</h3>
                      <p className="grade-faq-text">{faq.a}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Technical Navigation & Direct Desk Sidebar */}
          <aside className="product-sidebar" aria-label="Grade Quick Reference">
            <div className="sidebar-card">
              <h3>Quick Grade Reference</h3>
              <p>{product.packing}</p>

              <div className="sidebar-divider"></div>

              <h3>Mineral Formula</h3>
              <p className="sidebar-formula-note">Hydrated magnesium aluminium silicate — {CHEMICAL_FORMULA}</p>

              {matchingArticle && (
                <>
                  <div className="sidebar-divider"></div>
                  <h3>Technical Guide</h3>
                  <p className="sidebar-guide-link">
                    <Link to={`/blog/${matchingArticle.slug}`}>{matchingArticle.title} →</Link>
                  </p>
                </>
              )}

              {product.industries && product.industries.length > 0 && (
                <>
                  <div className="sidebar-divider"></div>
                  <h3>Industries Served</h3>
                  <ul className="sidebar-industries">
                    {product.industries.map((ind, i) => (
                      <li key={i}>
                        <Link to="/applications">{ind}</Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="sidebar-card enquiry-card">
              <h3>Direct Sales Desk</h3>
              <p>
                Send your required mesh, viscosity target and destination port for formal quotation.
              </p>
              <a
                href={`mailto:${EMAIL}?subject=Technical%20Enquiry%3A%20${encodeURIComponent(product.name)}`}
                className="sidebar-contact-link"
              >
                ✉ {EMAIL}
              </a>
              <a href={TEL_URI} className="sidebar-phone-link">
                📞 {PHONE}
              </a>
              <a href="#product-rfq" className="btn btn-primary btn-full mt-4">
                Request Quotation ↓
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* ================================================================
          BLOCK 9: RELATED GRADES (2 related product links)
          ================================================================ */}
      {relatedProducts.length > 0 && (
        <section id="related-grades" className="related-grades-section" aria-labelledby="related-heading">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-number">COMPLEMENTARY GRADES</span>
                <h2 id="related-heading">Related attapulgite grades</h2>
              </div>
              <Link to="/products" className="text-link">
                View all six grades <span>→</span>
              </Link>
            </div>

            <div className="product-grid">
              {relatedProducts.map((rel) => {
                const originalIndex = products.findIndex((p) => p.id === rel.id);
                return (
                  <ProductCard
                    key={rel.id}
                    product={rel}
                    index={originalIndex >= 0 ? originalIndex : 0}
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================
          BLOCK 10: RFQ FORM
          ================================================================ */}
      <section className="rfq-band section-pad" aria-label="Request a Quotation">
        <div className="container">
          <RfqForm
            id="product-rfq"
            defaultProduct={product.slug}
            defaultApplication={product.defaultRfqApplication || ''}
            heading={`Request a Quote for ${product.shortName}`}
            subheading={`Share your quantity, packing preference and destination port for ${product.name}.`}
            sourceLabel={`/products/${product.slug}`}
          />
        </div>
      </section>

      {/* ================================================================
          BLOCK 11: TRUST ROW (Verified owner facts only)
          ================================================================ */}
      <section id="trust-verification" className="product-trust-row-section" aria-label="Verification and Plant Details">
        <div className="container">
          <div className="product-trust-grid">
            <div className="product-trust-card">
              <strong>Lot COA Available</strong>
              <p>Certificate of Analysis (COA) issued against production lot testing on order confirmation.</p>
            </div>
            <div className="product-trust-card">
              <strong>Manufacturing Plant</strong>
              <p>Processed and packed at {BRAND_NAME} works in {ADDRESS.full}.</p>
            </div>
            <div className="product-trust-card">
              <strong>Evaluation Samples</strong>
              <p>Sample requests and commercial MOQ terms are confirmed against business RFQ submissions.</p>
            </div>
            <div className="product-trust-card">
              <strong>Direct Un-gated PDS</strong>
              <p>Published Product Data Sheets are openly downloadable in PDF format without gatekeeping.</p>
            </div>
          </div>

          <div className="customizer-disclosure-bar">
            <button
              type="button"
              className="btn btn-outline-dark"
              onClick={showCustomizer ? () => setShowCustomizer(false) : openAndScrollToCustomizer}
              aria-expanded={showCustomizer}
            >
              {showCustomizer
                ? 'Hide Optional Custom Shade & Pallet Calculator ▲'
                : 'Need custom packing, colour shade or pallet estimator? Open Spec Tool ▼'}
            </button>
          </div>
        </div>
      </section>

      <div id="customizer-section">
        {showCustomizer && (
          <GradeCustomizer key={product.id || product.slug} product={product} />
        )}
      </div>
    </main>
  );
}
