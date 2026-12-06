import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AnimatedCounter from './AnimatedCounter';
import { BRAND_NAME, getWhatsAppUrl } from '../data/site.config';

const showcaseGrades = [
  {
    id: 'salt-gel',
    slug: 'salt-gel-attapulgite-powder',
    name: 'Attapulgite Salt Gel Grade',
    shortName: 'Salt Gel',
    code: 'SG',
    tagline: 'Viscosity building in high-salt, saline drilling fluids',
    paramLabel: '600 RPM Viscosity',
    paramVal: '35 cps min',
    mesh: '4% max > 75 µm',
    application: 'Saline Drilling Fluids',
    image: '/assets/product-images/Attapulgite Salt Gel Grade Powder.webp',
  },
  {
    id: 'api-13a',
    slug: 'api-13a-section-12-attapulgite-powder',
    name: 'API-13A Section 12 Grade',
    shortName: 'API-13A',
    code: '13A',
    tagline: 'Standard specification for oil & gas offshore drilling clay',
    paramLabel: 'API Viscosity Reading',
    paramVal: '30 cps min',
    mesh: '8% max > 75 µm',
    application: 'Offshore & Deep Wells',
    image: '/assets/product-images/Attapulgite Powder API-13A Section 12 Grade.webp',
  },
  {
    id: 'premium-325',
    slug: 'premium-325-attapulgite-powder',
    name: 'Premium 325 Mesh Thixotrope',
    shortName: 'Premium 325',
    code: 'P325',
    tagline: 'Superfine 325 mesh rheology modifier for paints, coatings & sealants',
    paramLabel: 'Brookfield Viscosity',
    paramVal: '1200–1600 cP',
    mesh: 'Below 44 μm (98.5% wet)',
    application: 'Paints & Coatings',
    image: '/assets/product-images/Attapulgite Premium 325 Powder.webp',
  },
  {
    id: 'flux-fine-200',
    slug: 'flux-fine-200-attapulgite-powder',
    name: 'Flux Fine-200 Foundry Flux',
    shortName: 'Flux Fine-200',
    code: 'FF200',
    tagline: 'High-temperature thermal stabilizer & refractory core wash binder',
    paramLabel: 'Swelling Index (1 hr)',
    paramVal: 'Min 95 ml',
    mesh: 'Stable > 1400°C',
    application: 'Foundry & Metallurgy',
    image: '/assets/product-images/Attapulgite Flux Fine-200 (Foundry Flux) Powder.webp',
  },
  {
    id: 'natural-granules',
    slug: 'attapulgite-natural-granules-1-5mm',
    name: 'Natural Absorbent Granules (1–5 mm)',
    shortName: 'Granules 1–5mm',
    code: 'G15',
    tagline: 'Low-dust non-swelling porous granules for spill absorbents & cat litter',
    paramLabel: 'Moisture (PDS)',
    paramVal: '5.6% (5–10%)',
    mesh: '1.0 – 5.0 mm',
    application: 'Cat Litter & Absorbent',
    image: '/assets/product-images/Attapulgite Natural Granules 1 to 5 mm.webp',
  },
  {
    id: 'natural-powder',
    slug: 'attapulgite-natural-powder',
    name: 'Natural Attapulgite Powder',
    shortName: 'Natural Powder',
    code: 'NP',
    tagline: 'Inert, sorptive 200 mesh carrier for agricultural crop care & feed binders',
    paramLabel: '200 Mesh Fineness',
    paramVal: 'Min 95% pass',
    mesh: 'pH 7.6 (6.5–8.5)',
    application: 'Agro Carriers & Feeds',
    image: '/assets/product-images/Attapulgite Natural Powder.webp',
  },
];

export default function HeroClayShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState('powder'); // 'powder' | 'bag'
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const activeGrade = showcaseGrades[activeIdx];

  // Auto-rotate every 6.5s unless hovered, paused, or reduced-motion preferred
  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || reduceMotion) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % showcaseGrades.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPaused]);

  // 3D Parallax Mouse Tilt
  const handleMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth < 992) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const tiltX = -(y / (rect.height / 2)) * 6.5; // max ±6.5deg
    const tiltY = (x / (rect.width / 2)) * 6.5;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsPaused(false);
  };

  return (
    <section
      className="hero-clay-showcase-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Cinematic Mine & Clay Background Layer ── */}
      <div className="hero-bg-cinematic" aria-hidden="true">
        <div className="hero-bg-photo" />
        <div className="hero-bg-overlay" />
        <div className="hero-bg-brush-mask" />
        <div className="hero-floating-particles">
          <span className="particle p1"></span>
          <span className="particle p2"></span>
          <span className="particle p3"></span>
          <span className="particle p4"></span>
          <span className="particle p5"></span>
        </div>
      </div>

      <div className="container hero-content-relative">
        <div className="hero-grid">
          {/* Left Column: Brand Story & Call to Actions */}
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot"></span> Attapulgite specialists · Bhavnagar, India
            </div>

            <h1 className="hero-title">
              Attapulgite Manufacturer and Exporter<br />
              <em className="hero-highlight">in Bhavnagar, India</em>
            </h1>

            <p className="hero-lead">
              Bento Clay Tech manufactures six attapulgite grades in Bhavnagar, India, including Salt Gel and API 13A Section 12 drilling powders, Premium 325 powder for coatings, foundry powder and granules. Review the published grade data sheets or contact our India-based team about domestic supply and export availability. Orders can be quoted for destinations across India and worldwide export markets; freight, quantity, import requirements and commercial terms are confirmed per quotation.
            </p>

            <div className="hero-actions">
              <Link className="btn btn-primary" to="/contact#rfq" title="Request a commercial quote for attapulgite powder and granules">
                Request Quote <span>↗</span>
              </Link>
              <a
                className="btn btn-whatsapp"
                href={getWhatsAppUrl(`Hello ${BRAND_NAME}, please send a quotation for API 13A attapulgite powder.`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Direct WhatsApp Quote"
              >
                WhatsApp <span>↗</span>
              </a>
              <a className="btn btn-secondary" href="#products">
                Explore the six grades <span>↓</span>
              </a>
            </div>

            {/* Quick Interactive Grade Selector Strip */}
            <div className="hero-quick-grades" aria-label="Quick Select Clay Grade">
              <div className="quick-grades-label">
                <span className="quick-pulse"></span>
                <span>SELECT MINERAL GRADE:</span>
              </div>
              <div className="quick-grades-pills" role="group" aria-label="Clay grade selection">
                {showcaseGrades.map((g, idx) => (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={activeIdx === idx}
                    className={`grade-pill ${activeIdx === idx ? 'active' : ''}`}
                    onClick={() => {
                      setActiveIdx(idx);
                      setIsPaused(true);
                    }}
                  >
                    <span className="pill-code">{g.code}</span>
                    <span className="pill-name">{g.shortName}</span>
                    {activeIdx === idx && <span className="pill-bar"></span>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Clay & 25kg Bag Showcase */}
          <div className="hero-visual-col">
            <div
              className="clay-showcase-card"
              ref={cardRef}
              onMouseMove={handleMouseMove}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)`,
              }}
            >
              {/* Card Header: View Mode Switcher */}
              <div className="showcase-card-topbar">
                <div className="showcase-grade-meta">
                  <span className="showcase-badge-pill">0{activeIdx + 1}&nbsp;/&nbsp;06</span>
                  <span className="showcase-app-name">{activeGrade.application}</span>
                </div>

                <div className="view-mode-toggle" role="group" aria-label="Toggle Image View">
                  <button
                    type="button"
                    className={`toggle-btn ${viewMode === 'powder' ? 'active' : ''}`}
                    onClick={() => setViewMode('powder')}
                    title="View Mineral Sample"
                  >
                    <span>🥣 {activeGrade.code === 'G15' ? 'Granules' : 'Powder'}</span>
                  </button>
                  <button
                    type="button"
                    className={`toggle-btn ${viewMode === 'bag' ? 'active' : ''}`}
                    onClick={() => setViewMode('bag')}
                    title="View 25kg HDPE Bag Packaging"
                  >
                    <span>📦 25kg Bag</span>
                  </button>
                </div>
              </div>

              {/* Central Visual: Floating Animation with smooth transition */}
              <div className="showcase-stage">
                <div className="showcase-aura" aria-hidden="true"></div>

                {viewMode === 'powder' ? (
                  <div className="showcase-media-box showcase-powder-box" key={`powder-${activeGrade.id}`}>
                    <img
                      src={activeGrade.image}
                      alt={activeGrade.code === 'G15'
                        ? 'Bowl of natural attapulgite granules, 1 to 5 mm'
                        : `Bowl of ${activeGrade.name.toLowerCase()} powder`}
                      className="showcase-main-img floating-clay-anim"
                      width="540"
                      height="540"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="clay-ground-shadow" aria-hidden="true"></div>
                  </div>
                ) : (
                  <div className="showcase-media-box showcase-bag-box" key="bag-view">
                    <img
                      src="/assets/bentoclay-hdpe-bag.jpg"
                      alt="Bento Clay Tech 25 kg HDPE sack of attapulgite powder"
                      className="showcase-main-img floating-clay-anim bag-photo"
                      width="540"
                      height="540"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="clay-ground-shadow" aria-hidden="true"></div>
                  </div>
                )}

                {/* Floating Grade Info Badge */}
                <div className="floating-param-badge">
                  <small>{activeGrade.paramLabel.toUpperCase()}</small>
                  <strong>{activeGrade.paramVal}</strong>
                  <span>{activeGrade.mesh}</span>
                </div>

                {/* Packaging Spec Tag */}
                <div className="floating-pack-tag">
                  <span className="pack-icon">📦</span>
                  <div>
                    <strong>25 KG HDPE</strong>
                    <small>With Moisture Liner</small>
                  </div>
                </div>
              </div>

              {/* Card Footer: Active Product Info & Direct Spec Link */}
              <div className="showcase-card-footer">
                <div className="footer-grade-details">
                  <h2>{activeGrade.name}</h2>
                  <p>{activeGrade.tagline}</p>
                </div>
                <Link
                  to={`/products/${activeGrade.slug}`}
                  className="showcase-specs-btn"
                  aria-label={`View full specifications for ${activeGrade.name}`}
                >
                  Full Specs <span>↗</span>
                </Link>
              </div>

              {/* Progress Timer Line */}
              <div className="showcase-progress-track">
                <div
                  className={`showcase-progress-fill ${isPaused ? 'paused' : 'running'}`}
                  key={`progress-${activeIdx}`}
                ></div>
              </div>
            </div>

            {/* Formula Chip below Card */}
            <div className="formula-chip hero-formula-chip">
              <small>MINERAL COMPOSITION</small>
              <strong>(Mg, Al)₅ Si₈ O₂₂ (OH)₄</strong>
              <span>Rod-like / needle-like crystal habit · High-Shear Viscosifier</span>
            </div>
          </div>
        </div>

        {/* Metric counters spanning full width */}
        <div className="hero-metrics-bar hero-metrics-full reveal-on-scroll">
          <div className="metric-item">
            <strong>
              <AnimatedCounter target={6} />
            </strong>
            <span>Attapulgite grades</span>
          </div>
          <div className="metric-item">
            <strong>
              <AnimatedCounter target={25} suffix=" kg" />
            </strong>
            <span>HDPE with liner</span>
          </div>
          <div className="metric-item">
            <strong>
              <AnimatedCounter target={2} />
            </strong>
            <span>Powder & granule forms</span>
          </div>
          <div className="metric-item">
            <strong>1–5 mm</strong>
            <span>Granule range</span>
          </div>
        </div>
      </div>
    </section>
  );
}
