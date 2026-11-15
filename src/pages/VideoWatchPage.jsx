import { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { videoList } from '../data/videoData';
import {
  BRAND_NAME,
  ADDRESS,
  getWhatsAppUrl,
  PHONE,
  TEL_URI
} from '../data/site.config';
import NotFoundPage from './NotFoundPage';
import useScrollReveal from '../hooks/useScrollReveal';

export default function VideoWatchPage() {
  const { slug } = useParams();
  const video = videoList.find((v) => v.slug === slug);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useScrollReveal([slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [slug]);

  if (!video) {
    return <NotFoundPage />;
  }

  const prevVideo = videoList.find((v) => v.slug === video.prevSlug);
  const nextVideo = videoList.find((v) => v.slug === video.nextSlug);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const whatsappInquiryUrl = getWhatsAppUrl(
    `Hello ${BRAND_NAME}, I watched the "${video.title}" video and would like technical details / sample quotation.`
  );

  return (
    <main className="video-watch-page">
      {/* Breadcrumb Header */}
      <section className="video-watch-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/videos">Videos</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{video.stageName}</span>
          </nav>

          <div className="video-watch-header-meta">
            <div className="video-stage-badge-row">
              <span className="spec-badge">{video.stage}</span>
              <span className="live-pill">📹 Plant Operations Watch Page</span>
            </div>
            <h1>{video.h1}</h1>
            <p className="video-watch-tagline">{video.desc}</p>

            <div className="video-stats-strip" aria-label="Video metadata">
              <span className="stat-chip">⏱ Duration: <strong>{video.durationFormatted}</strong></span>
              <span className="stat-chip">📍 Location: <strong>Kardej, Bhavnagar</strong></span>
              <span className="stat-chip">🔬 Mineral: <strong>Palygorskite (Attapulgite)</strong></span>
              <span className="stat-chip">📅 Recorded: <strong>August 2026</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Video Player Area (Above-the-Fold Watch Page Centerpiece) */}
      <section className="video-player-section" aria-label="Operational Video Player">
        <div className="container">
          <div className="video-player-container">
            <div className="video-player-aspect-wrapper">
              <video
                ref={videoRef}
                className="main-watch-video"
                controls
                playsInline
                preload="metadata"
                poster={video.poster}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                aria-label={video.title}
              >
                <source src={video.src} type="video/mp4" />
                <source src={video.altSrc} type="video/mp4" />
                {video.captionSrc && (
                  <track
                    kind="captions"
                    src={video.captionSrc}
                    srcLang="en"
                    label="English"
                    default
                  />
                )}
                Your browser does not support HTML5 video playback.
              </video>
            </div>

            <div className="video-player-toolbar">
              <div className="toolbar-info">
                <strong>{video.title}</strong>
                <span>Official field recording from {BRAND_NAME} processing facilities.</span>
              </div>
              <div className="toolbar-actions">
                <a
                  href={video.src}
                  download
                  className="btn btn-outline-dark btn-sm"
                  title="Download MP4 Video"
                >
                  Download MP4 ↓
                </a>
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                  title="Discuss Operations on WhatsApp"
                >
                  WhatsApp Plant Desk ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Narrative & Technical Operational Context */}
      <section className="video-details-section section-pad">
        <div className="container">
          <div className="video-details-grid">
            <div className="video-main-copy">
              <h2>Operational Process & Quality Standards</h2>
              <p className="lead-paragraph">{video.detailedDesc}</p>

              <h3>Key Quality Control Highlights</h3>
              <ul className="process-highlights-list">
                {video.keyHighlights.map((item, idx) => (
                  <li key={idx} className="highlight-item">
                    <span className="check-bullet">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="video-specs-card">
                <h3>Technical Sourcing & Sizing Data</h3>
                <dl className="specs-table-dl">
                  {video.specifications.map((spec, idx) => (
                    <div key={idx} className="specs-dl-row">
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Sticky Sidebar with Conversion & Next Video CTAs */}
            <aside className="video-sidebar">
              <div className="sidebar-card enquiry-card">
                <span className="spec-badge">B2B QUOTATIONS & SAMPLES</span>
                <h3>Direct Plant Dispatch</h3>
                <p>
                  Request a composite sample, lot COA, or container pricing for your destination port.
                </p>
                <Link to="/contact#rfq" className="btn btn-primary btn-full">
                  Request Quotation / RFQ ↗
                </Link>
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-full mt-2"
                >
                  Chat on WhatsApp ↗
                </a>
                <a href={TEL_URI} className="sidebar-phone-link mt-3">
                  📞 {PHONE}
                </a>
              </div>

              <div className="sidebar-card">
                <h3>Plant & Works Location</h3>
                <p>
                  <strong>{BRAND_NAME}</strong>
                  <br />
                  {ADDRESS.full}
                </p>
                <p className="mt-2 text-muted-dark">
                  Port dispatch via Mundra (~340 km), Pipavav (~140 km), and Nhava Sheva on request.
                </p>
              </div>

              {/* Navigation to Next / Previous Videos */}
              <div className="sidebar-card">
                <h3>All Production Stages</h3>
                <div className="stage-nav-links">
                  {videoList.map((v) => (
                    <Link
                      key={v.id}
                      to={`/videos/${v.slug}`}
                      className={`stage-nav-row ${v.slug === video.slug ? 'active' : ''}`}
                    >
                      <span className="stage-row-badge">{v.stage}</span>
                      <div className="stage-row-text">
                        <strong>{v.title}</strong>
                        <small>{v.durationFormatted}</small>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Cross-Link to Products */}
      <section className="video-related-products">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-number">COMMERCIAL GRADES</span>
              <h2>Processed Attapulgite Mineral Grades</h2>
            </div>
            <Link to="/products" className="text-link">
              View all grades <span>→</span>
            </Link>
          </div>
          <p className="section-sub-copy">
            Minerals shown in this video are milled and packed into six distinct grades meeting international oilfield, coatings, and agrochemical standards.
          </p>
          <div className="grade-cta-pills">
            <Link to="/products/api-13a-section-12-attapulgite-powder" className="grade-pill-link">
              API 13A Section 12 Powder <span>→</span>
            </Link>
            <Link to="/products/salt-gel-attapulgite-powder" className="grade-pill-link">
              Salt Gel High Viscosity <span>→</span>
            </Link>
            <Link to="/products/premium-325-attapulgite-powder" className="grade-pill-link">
              Premium 325 Mesh Thixotrope <span>→</span>
            </Link>
            <Link to="/products/flux-fine-200-attapulgite-powder" className="grade-pill-link">
              Foundry Flux Fine-200 <span>→</span>
            </Link>
            <Link to="/products/attapulgite-natural-powder" className="grade-pill-link">
              Natural Agro Powder <span>→</span>
            </Link>
            <Link to="/products/attapulgite-natural-granules-1-5mm" className="grade-pill-link">
              Absorbent Granules 1-5 mm <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Standard Bottom Conversion CTA */}
      <section className="page-cta">
        <div className="container">
          <div>
            <span>DIRECT TECHNICAL & COMMERCIAL INQUIRIES</span>
            <h2>Need grade recommendations or custom packaging quotation?</h2>
          </div>
          <Link className="btn btn-white" to="/contact#rfq">
            Request quotation <b>↗</b>
          </Link>
        </div>
      </section>
    </main>
  );
}

