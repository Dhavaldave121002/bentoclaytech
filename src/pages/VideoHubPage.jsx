import { Link } from 'react-router-dom';
import { videoList } from '../data/videoData';
import { BRAND_NAME, ADDRESS } from '../data/site.config';
import useScrollReveal from '../hooks/useScrollReveal';

export default function VideoHubPage() {
  useScrollReveal([]);

  return (
    <main className="video-hub-page">
      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">Videos</span>
          </nav>
          <div className="page-hero-copy">
            <span className="eyebrow">AUTHENTIC OPERATIONS & PLANT DESK</span>
            <h1>Attapulgite Mining & Plant Operations Videos</h1>
            <p className="lead-paragraph">
              Watch genuine video footage from the {BRAND_NAME} processing facilities in {ADDRESS.city}, Gujarat. From raw clay lump selection and heavy feeding to grade stockpiling and export dispatch.
            </p>
          </div>
        </div>
      </section>

      <section className="video-gallery-section section-pad">
        <div className="container">
          <div className="video-gallery-grid">
            {videoList.map((video) => (
              <article key={video.id} className="video-gallery-card">
                <Link to={`/videos/${video.slug}`} className="video-gallery-thumb-link" aria-label={`Watch ${video.title}`}>
                  <div className="video-thumb-wrapper">
                    <img
                      src={video.poster}
                      alt={video.title}
                      loading="lazy"
                      width="640"
                      height="360"
                      className="video-thumb-img"
                    />
                    <div className="video-play-overlay">
                      <span className="play-icon-circle">▶</span>
                    </div>
                    <span className="video-duration-badge">{video.durationFormatted}</span>
                    <span className="video-stage-badge">{video.stage}</span>
                  </div>
                </Link>

                <div className="video-gallery-body">
                  <span className="video-pill-tag">{video.stageName}</span>
                  <h2>
                    <Link to={`/videos/${video.slug}`}>{video.title}</Link>
                  </h2>
                  <p>{video.desc}</p>

                  <div className="video-card-footer">
                    <Link to={`/videos/${video.slug}`} className="btn btn-outline-dark btn-sm">
                      Watch Video & Details ↗
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Production Standards Section */}
      <section className="video-trust-bar section-pad-sm">
        <div className="container">
          <div className="trust-grid-3">
            <div className="trust-col">
              <strong>100% Authentic Footage</strong>
              <p>Filmed on site at our Kardej, Bhavnagar plant and quarry seams in Gujarat, India.</p>
            </div>
            <div className="trust-col">
              <strong>API 13A Quality Controls</strong>
              <p>Tested on Fann 35 viscometer and wet screen sieve analysis per API RP 13B-1.</p>
            </div>
            <div className="trust-col">
              <strong>Direct B2B Dispatch</strong>
              <p>Supplied in 25 kg HDPE bags and 1 MT jumbo bags with container stuffing for export.</p>
            </div>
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

