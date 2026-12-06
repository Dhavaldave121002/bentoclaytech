import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const bannerSlides = [
  {
    id: 'attapulgite-mines',
    title: 'ATTAPULGITE PROCESSING',
    subtitle: 'Milling & Grade Classification',
    tag: 'Processed and Packed in Kardej, Bhavnagar, Gujarat',
    image: '/assets/banners/banner-attapulgite-mines.jpg',
    alt: 'Attapulgite mineral landscape with industrial processing equipment and sample bowl',
    link: '/about',
    ctaText: 'Our Infrastructure',
  },
  {
    id: 'drilling-clay',
    title: 'API-13A DRILLING CLAY',
    subtitle: 'Saltwater & Brine Mud Systems',
    tag: 'Manufactured to meet API 13A Section 12 requirements',
    image: '/assets/banners/banner-drilling-api13a.jpg',
    alt: 'Offshore drilling rig at sunset beside a bowl of attapulgite drilling clay',
    link: '/products/api-13a-section-12-attapulgite-powder',
    ctaText: 'View API-13A Specs',
  },
  {
    id: 'paint-premium-325',
    title: 'PREMIUM 325 THIXOTROPE',
    subtitle: 'Paint & Coatings Rheology Modifier',
    tag: 'Superfine 325 Mesh (< 44 μm) · Brookfield 1200–1600 cP',
    image: '/assets/banners/banner-paint-premium325.jpg',
    alt: 'Mineral testing laboratory and a bowl of Premium 325 attapulgite powder',
    link: '/products/premium-325-attapulgite-powder',
    ctaText: 'View Premium 325',
  },
  {
    id: 'export-packaging',
    title: 'EXPORT & BULK SUPPLY',
    subtitle: 'Mundra, Pipavav & Nhava Sheva Ports',
    tag: '25 kg HDPE Sacks with PE Moisture Liner',
    image: '/assets/banners/banner-export-packaging.jpg',
    alt: 'Container port beside a Bento Clay Tech 25 kg attapulgite sack',
    link: '/products',
    ctaText: 'View Export Grades',
  },
];

const getResponsiveSrcSet = (image) => {
  const filename = image.split('/').pop().replace(/\.jpg$/, '');
  return [480, 768, 1024, 1376]
    .map((width) => `/assets/optimized/${filename}-${width}.jpg ${width}w`)
    .join(', ');
};

const getOptimizedFallback = (image) =>
  image.replace('/assets/banners/', '/assets/optimized/').replace('.jpg', '-1376.jpg');

export default function BentoclayHeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef(null);
  const touchStart = useRef(null);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Auto-slide every 5.5s unless reduced motion or hovered
  const startAutoSlide = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (prefersReducedMotion()) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5500);
  };

  useEffect(() => {
    if (!isHovered && !prefersReducedMotion()) {
      startAutoSlide();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered]);

  useEffect(() => {
    const nextSlide = (currentSlide + 1) % bannerSlides.length;
    const timeoutId = window.setTimeout(() => {
      const image = new Image();
      image.srcset = getResponsiveSrcSet(bannerSlides[nextSlide].image);
      image.sizes = '100vw';
      image.src = getOptimizedFallback(bannerSlides[nextSlide].image);
    }, 1800);

    return () => window.clearTimeout(timeoutId);
  }, [currentSlide]);

  const goToSlide = (idx) => {
    setCurrentSlide(idx);
    startAutoSlide();
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    startAutoSlide();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
    startAutoSlide();
  };

  const handlePointerEnter = (event) => {
    if (event.pointerType === 'mouse') setIsHovered(true);
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'mouse') setIsHovered(false);
  };

  const handleTouchStart = (e) => {
    const touch = e.changedTouches[0];
    if (touch) {
      touchStart.current = { x: touch.clientX, y: touch.clientY };
    }
  };

  const handleTouchEnd = (e) => {
    const start = touchStart.current;
    const touch = e.changedTouches[0];
    touchStart.current = null;

    if (!start || !touch) return;

    const diffX = start.x - touch.clientX;
    const diffY = start.y - touch.clientY;
    if (Math.abs(diffX) < 40 || Math.abs(diffX) <= Math.abs(diffY)) return;

    if (diffX > 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  };

  return (
    <section
      className="bentoclay-hero-banner-slider"
      aria-label="Bentoclay Featured Product Showcase"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Slide Progress Bar */}
      <div className="banner-slider-progressbar" aria-hidden="true">
        <div
          className={`progressbar-fill ${!isHovered ? 'running' : 'paused'}`}
          key={`prog-${currentSlide}`}
        />
      </div>

      <div className="banner-slider-container">
        {/* Stacked Slides Container with Slider Revolution transition */}
        <div className="banner-slider-stage">
          {bannerSlides.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.id}
                className={`banner-slide-item ${isActive ? 'is-active' : 'is-inactive'}`}
                aria-hidden={!isActive}
              >
                <div className="banner-image-wrapper">
                  <img
                    src={isActive ? getOptimizedFallback(slide.image) : undefined}
                    srcSet={isActive ? getResponsiveSrcSet(slide.image) : undefined}
                    sizes="100vw"
                    alt={slide.alt}
                    className={`banner-slide-img ${isActive ? 'ken-burns-active' : ''}`}
                    loading="eager"
                    decoding="async"
                    fetchpriority={isActive && idx === 0 ? 'high' : 'auto'}
                    width="1376"
                    height="768"
                  />

                  {/* Animated Interactive CTA Badge with Staggered Entrance */}
                  <div className="banner-slide-cta-wrapper">
                    <Link
                      to={slide.link}
                      className="banner-slide-cta-link"
                      aria-label={`${slide.ctaText} - ${slide.title}`}
                    >
                      <span className="banner-cta-badge">
                        {slide.ctaText} <span>↗</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Previous / Next Arrow Controls */}
        <button
          type="button"
          className="banner-nav-btn banner-prev-btn"
          onClick={prevSlide}
          aria-label="Previous Banner Slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <button
          type="button"
          className="banner-nav-btn banner-next-btn"
          onClick={nextSlide}
          aria-label="Next Banner Slide"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>

        {/* Bottom Pagination Dots (Matching bentoclay.com style) */}
        <div className="banner-slider-bullets" role="group" aria-label="Slider Pagination">
          {bannerSlides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={idx === currentSlide}
              aria-label={`Go to slide ${idx + 1}: ${s.title}`}
              className={`bullet-dot ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(idx)}
            >
              <span className="bullet-inner"></span>
            </button>
          ))}
        </div>
      </div>

      {/* Industrial Specification Highlights Strip */}
      <div className="hero-trust-strip" aria-label="Specification and Processing Highlights">
        <div className="container hero-trust-grid">
          <div className="trust-badge-item">
            <span className="trust-badge-icon">🛡️</span>
            <div className="trust-badge-text">
              <strong>API Spec 13A Section 12</strong>
              <small>Manufactured to meet API 13A Sec 12 (Min 30 cps) · Tested per API RP 13B-1</small>
            </div>
          </div>
          <div className="trust-badge-item">
            <span className="trust-badge-icon">🏭</span>
            <div className="trust-badge-text">
              <strong>Bhavnagar Processing Works</strong>
              <small>Kardej, Bhavnagar, Gujarat, India</small>
            </div>
          </div>
          <div className="trust-badge-item">
            <span className="trust-badge-icon">🚢</span>
            <div className="trust-badge-text">
              <strong>Port Dispatch On Request</strong>
              <small>Mundra, Pipavav &amp; Nhava Sheva</small>
            </div>
          </div>
          <div className="trust-badge-item">
            <span className="trust-badge-icon">📦</span>
            <div className="trust-badge-text">
              <strong>25 Kg Moisture Barrier</strong>
              <small>HDPE Sacks with PE Inner Liner</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
