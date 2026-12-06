import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const VIDEO_LIST = [
  {
    id: 'video2',
    slug: 'ore-selection-sorting',
    stage: 'STAGE 01',
    pill: 'Ore Selection & Sorting',
    title: 'Raw Clay Ore Selection & Sorting',
    desc: 'Selective sorting of attapulgite clay lumps by colour tone and mineral grade criteria prior to kiln drying.',
    src: '/videos/video2.mp4',
    poster: '/videos/video2-poster.webp',
    captionSrc: '/videos/video2.en.vtt',
    altSrc: '/video2.mp4',
    isFeatured: false,
    nextId: 'video1',
    prevId: 'video3'
  },
  {
    id: 'video1',
    slug: 'mineral-handling-feeding',
    stage: 'STAGE 02',
    pill: 'Excavation & Handling',
    title: 'Mineral Handling & Feeding Operations',
    desc: 'Controlled excavation and raw mineral handling to segregate clean attapulgite seams for industrial milling.',
    src: '/videos/video1.mp4',
    poster: '/videos/video1-poster.webp',
    captionSrc: '/videos/video1.en.vtt',
    altSrc: '/video1.mp4',
    isFeatured: true,
    nextId: 'video3',
    prevId: 'video2'
  },
  {
    id: 'video3',
    slug: 'yard-stockpiling-haulage',
    stage: 'STAGE 03',
    pill: 'Haulage & Stockpiling',
    title: 'Yard Stockpiling & Plant Haulage',
    desc: 'Grade-wise raw material stockpiling and truck haulage into the Kardej, Bhavnagar processing works.',
    src: '/videos/video3.mp4',
    poster: '/videos/video3-poster.webp',
    captionSrc: '/videos/video3.en.vtt',
    altSrc: '/video3.mp4',
    isFeatured: false,
    nextId: 'video2',
    prevId: 'video1'
  }
];

export default function TeamVideoSection() {
  const [activeVideoId, setActiveVideoId] = useState('video2'); // Start with Stage 01
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [activeVideoModal, setActiveVideoModal] = useState(null);

  const videoRefs = {
    video2: useRef(null),
    video1: useRef(null),
    video3: useRef(null)
  };

  const cardRefs = {
    video2: useRef(null),
    video1: useRef(null),
    video3: useRef(null)
  };

  const progressRefs = {
    video2: useRef(null),
    video1: useRef(null),
    video3: useRef(null)
  };

  const sliderRef = useRef(null);
  const sectionRef = useRef(null);

  // IntersectionObserver: Only play videos when section is actually on screen (saves CPU/GPU)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsSectionVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsSectionVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Synchronize playback: only activeVideoId plays when section is visible (100% Permanently Muted)
  useEffect(() => {
    Object.keys(videoRefs).forEach((id) => {
      const vid = videoRefs[id]?.current;
      if (!vid) return;

      if (id === activeVideoId && isPlaying && isSectionVisible) {
        vid.muted = true;
        vid.defaultMuted = true;
        vid.play().catch(() => { });
      } else {
        vid.pause();
        if (id !== activeVideoId) {
          vid.currentTime = 0;
          if (progressRefs[id]?.current) {
            progressRefs[id].current.style.transform = 'scaleX(0)';
          }
        }
      }
    });
  }, [activeVideoId, isPlaying, isSectionVisible]);

  // High performance direct DOM Time Update (Zero React Re-renders on 60fps video playback)
  const handleTimeUpdate = useCallback((id) => {
    const vid = videoRefs[id]?.current;
    const bar = progressRefs[id]?.current;
    if (!vid || !vid.duration || !bar) return;
    const currentProg = (vid.currentTime / vid.duration) * 100;
    bar.style.transform = `scaleX(${currentProg / 100})`;
  }, []);

  // Smooth slide to selected card (only scrolls carousel container, never auto-plays)
  const scrollToCard = useCallback((id) => {
    setActiveVideoId(id);
    setIsPlaying(false);
    const cardEl = cardRefs[id]?.current;
    const container = sliderRef.current;
    if (cardEl && container) {
      if (container.scrollWidth > container.clientWidth) {
        container.scrollTo({
          left: cardEl.offsetLeft,
          behavior: 'smooth'
        });
      }
    }
  }, []);

  // Handle mobile horizontal swipe to sync active video dot smoothly
  useEffect(() => {
    const container = sliderRef.current;
    if (!container) return;

    let timeoutId = null;
    const handleSliderScroll = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (container.scrollWidth <= container.clientWidth) return;
        const scrollLeft = container.scrollLeft;
        const cardWidth = container.clientWidth;
        const activeIdx = Math.min(
          VIDEO_LIST.length - 1,
          Math.max(0, Math.round(scrollLeft / (cardWidth || 1)))
        );
        const activeItem = VIDEO_LIST[activeIdx];
        if (activeItem && activeItem.id !== activeVideoId) {
          setActiveVideoId(activeItem.id);
        }
      }, 60);
    };

    container.addEventListener('scroll', handleSliderScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleSliderScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [activeVideoId]);

  // Auto-advance to next video when current ends
  const handleVideoEnded = useCallback((currentId) => {
    const currentItem = VIDEO_LIST.find((v) => v.id === currentId);
    if (currentItem && currentItem.nextId) {
      scrollToCard(currentItem.nextId);
    }
  }, [scrollToCard]);

  // Next / Prev slide handlers
  const handleNext = () => {
    const current = VIDEO_LIST.find((v) => v.id === activeVideoId);
    if (current?.nextId) scrollToCard(current.nextId);
  };

  const handlePrev = () => {
    const current = VIDEO_LIST.find((v) => v.id === activeVideoId);
    if (current?.prevId) scrollToCard(current.prevId);
  };

  // User click on card or play button
  const handleCardClick = (id) => {
    if (activeVideoId === id) {
      const vid = videoRefs[id]?.current;
      if (vid) {
        if (vid.paused) {
          vid.play().then(() => setIsPlaying(true)).catch(() => { });
        } else {
          vid.pause();
          setIsPlaying(false);
        }
      }
    } else {
      scrollToCard(id);
    }
  };

  // Expand modal
  const handleExpand = (e, item) => {
    e.stopPropagation();
    setActiveVideoModal({ src: item.src, title: item.title, captionSrc: item.captionSrc });
  };

  return (
    <section className="team-video-section section-pad" id="team-operations" ref={sectionRef}>
      <div className="container">
        {/* Section Header */}
        <div className="section-head reveal-on-scroll">
          <div>
            <span className="section-number">RAW MATERIAL SORTING &amp; HANDLING</span>
            <h2>
              Field &amp; Plant Workflow:<br />
              <span>Attapulgite Sorting &amp; Processing.</span>
            </h2>
          </div>
          <div>
            <p>
              View our raw mineral sorting, batch segregation and plant haulage workflow in Bhavnagar, Gujarat ahead of controlled drying, milling, screening and laboratory inspection.
            </p>
            <Link to="/videos" className="text-link mt-2 d-inline-block">
              View all production videos <span>→</span>
            </Link>
          </div>
        </div>

        {/* 9:16 Video Grid / Mobile Horizontal Swipe Carousel */}
        <div className="team-video-grid reveal-on-scroll" ref={sliderRef}>
          {VIDEO_LIST.map((item) => {
            const isActive = activeVideoId === item.id;
            const isCurrentPlaying = isActive && isPlaying && isSectionVisible;

            return (
              <div
                key={item.id}
                ref={cardRefs[item.id]}
                className={`team-video-card ${item.isFeatured ? 'featured-card' : 'side-card'} ${isActive ? 'card-now-active' : ''
                  }`}
                onClick={() => handleCardClick(item.id)}
              >
                {item.isFeatured && (
                  <div className="featured-crown-badge">
                    <span className="star-icon">★</span>
                    <span>CORE FIELD OPERATIONS</span>
                  </div>
                )}

                <div className="video-wrapper">
                  <video
                    ref={(el) => {
                      videoRefs[item.id].current = el;
                      if (el) el.defaultMuted = true;
                    }}
                    src={item.src}
                    playsInline
                    preload="none"
                    poster={isSectionVisible ? item.poster : undefined}
                    muted
                    onTimeUpdate={() => handleTimeUpdate(item.id)}
                    onEnded={() => handleVideoEnded(item.id)}
                    onPlay={() => {
                      if (activeVideoId === item.id) setIsPlaying(true);
                    }}
                    onPause={() => {
                      if (activeVideoId === item.id) setIsPlaying(false);
                    }}
                  >
                    <source src={item.src} type="video/mp4" />
                    <source src={item.altSrc} type="video/mp4" />
                    <track kind="captions" src={item.captionSrc} srcLang="en" label="English" />
                    Your browser does not support HTML5 video.
                  </video>

                  {/* Top Controls: Expand Fullscreen */}
                  <div className="video-top-controls" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="video-control-btn"
                      onClick={(e) => handleExpand(e, item)}
                      aria-label="Expand Fullscreen"
                      title="Expand Video"
                    >
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                    </button>
                  </div>

                  {/* State Overlay: Active Playing indicator or Click to Play */}
                  {!isCurrentPlaying && (
                    <div className="video-paused-indicator">
                      <div className={`play-pulse-circle ${item.isFeatured ? 'spotlight-pulse' : ''}`}>
                        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                          <polygon points="5,3 19,12 5,21" />
                        </svg>
                      </div>
                      <span className="play-hint-text">
                        {isActive ? 'Click to Resume' : 'Click to Play'}
                      </span>
                    </div>
                  )}

                  {/* Stage live badge */}
                  <div className={`video-live-pill ${isActive ? 'active-pill' : ''}`}>
                    <span className={`live-dot ${isActive ? 'dot-active' : ''}`}></span>
                    <span>{item.stage} · {item.pill}</span>
                  </div>

                  {/* Direct DOM Progress Line at bottom */}
                  <div className="video-progress-track">
                    <div
                      ref={progressRefs[item.id]}
                      className="video-progress-bar"
                      style={{ transform: 'scaleX(0)' }}
                    />
                  </div>
                </div>

                <div className={`video-card-info ${item.isFeatured ? 'spotlight-info' : ''}`}>
                  <div className="video-card-header">
                    <div className="stage-row">
                      <span className={`video-pill-badge ${isActive ? 'active-badge' : ''}`}>
                        {item.pill}
                      </span>
                      {isActive && isCurrentPlaying && (
                        <span className="now-playing-tag">▶ NOW PLAYING</span>
                      )}
                    </div>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.desc}</p>
                  <div className="video-card-watch-link-row mt-3">
                    <Link
                      to={`/videos/${item.slug}`}
                      className="video-watch-link"
                      onClick={(e) => e.stopPropagation()}
                      title={`Open full watch page for ${item.title}`}
                    >
                      Watch Full Video &amp; Technical Data <span>↗</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Slider Controls positioned below Video Cards */}
        <div className="video-slider-controls">
          <button
            type="button"
            className="video-nav-arrow arrow-prev"
            onClick={handlePrev}
            aria-label="Previous Video"
            title="Previous Video"
          >
            ‹
          </button>
          <div className="video-dots-row" role="group" aria-label="Video slides">
            {VIDEO_LIST.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`video-dot-btn ${activeVideoId === item.id ? 'active' : ''}`}
                aria-pressed={activeVideoId === item.id}
                onClick={() => scrollToCard(item.id)}
                aria-label={`Slide ${idx + 1}: ${item.pill}`}
                title={`Stage ${idx + 1}: ${item.pill}`}
              />
            ))}
          </div>
          <button
            type="button"
            className="video-nav-arrow arrow-next"
            onClick={handleNext}
            aria-label="Next Video"
            title="Next Video"
          >
            ›
          </button>
        </div>
      </div>

      {/* Lightbox / Fullscreen Modal */}
      {activeVideoModal && (
        <div className="video-lightbox-modal" onClick={() => setActiveVideoModal(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <h4>{activeVideoModal.title}</h4>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setActiveVideoModal(null)}
                aria-label="Close Video"
              >
                ✕
              </button>
            </div>
            <div className="lightbox-video-wrap">
              <video
                ref={(el) => {
                  if (el) {
                    el.defaultMuted = true;
                    el.muted = true;
                  }
                }}
                src={activeVideoModal.src}
                controls
                muted
                playsInline
              >
                <track kind="captions" src={activeVideoModal.captionSrc} srcLang="en" label="English" />
                Your browser does not support video.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
