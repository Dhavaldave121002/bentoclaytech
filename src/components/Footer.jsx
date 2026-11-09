import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ADDRESS,
  BRAND_NAME,
  CHEMICAL_FORMULA,
  EMAIL,
  getWhatsAppUrl,
  LEGAL_NAME,
  PHONE,
  PRODUCTS,
  SECONDARY_EMAIL,
  SOCIALS,
  TEL_URI
} from '../data/site.config';

export default function Footer() {
  const [companyOpen, setCompanyOpen] = useState(false);
  const [gradesOpen, setGradesOpen] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-accent"></div>
      <div className="container footer-main">
        <div className="footer-about">
          <Link className="brand footer-brand" to="/" aria-label={`${BRAND_NAME} home`}>
            <img
              src="/assets/bentoclay-logo.webp"
              alt={`${BRAND_NAME} logo`}
              width="130"
              height="87"
              loading="lazy"
              decoding="async"
              style={{ height: 'auto' }}
            />
          </Link>
          <p>Attapulgite (palygorskite) mineral manufacturer in Bhavnagar, Gujarat.</p>
          <small>
            Drilling, foundry, coatings, agro carrier and absorbent grades packed in 25 kg HDPE bags and bulk bags.
          </small>
        </div>

        <div className="footer-links">
          <h2 className="footer-links-heading">
            <button
              type="button"
              className="footer-accordion-btn"
              aria-expanded={companyOpen}
              aria-controls="footer-company-links"
              onClick={() => setCompanyOpen((prev) => !prev)}
            >
              <span>Company &amp; Guides</span>
              <span className="footer-accordion-icon" aria-hidden="true">
                {companyOpen ? '−' : '+'}
              </span>
            </button>
          </h2>
          <div
            id="footer-company-links"
            className={`footer-links-panel${companyOpen ? ' is-open' : ''}`}
          >
            <div className="footer-links-inner">
              <Link to="/products">All Product Grades <span>↗</span></Link>
              <Link to="/applications">Applications <span>↗</span></Link>
              <Link to="/why-us">Why Choose Us <span>↗</span></Link>
              <Link to="/about">About {BRAND_NAME} <span>↗</span></Link>
              <Link to="/faq">Supplier FAQ <span>↗</span></Link>
              <Link to="/blog">Technical Articles <span>↗</span></Link>
              <Link to="/contact#rfq">Request Quote <span>↗</span></Link>
              <Link to="/terms-conditions">Terms &amp; Conditions <span>↗</span></Link>
            </div>
          </div>
        </div>

        <div className="footer-links">
          <h2 className="footer-links-heading">
            <button
              type="button"
              className="footer-accordion-btn"
              aria-expanded={gradesOpen}
              aria-controls="footer-grades-links"
              onClick={() => setGradesOpen((prev) => !prev)}
            >
              <span>Attapulgite Grades</span>
              <span className="footer-accordion-icon" aria-hidden="true">
                {gradesOpen ? '−' : '+'}
              </span>
            </button>
          </h2>
          <div
            id="footer-grades-links"
            className={`footer-links-panel${gradesOpen ? ' is-open' : ''}`}
          >
            <div className="footer-links-inner">
              {PRODUCTS.map((p) => (
                <Link key={p.id} to={`/products/${p.slug}`}>
                  {p.shortName} <span>↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-contact">
          <h2>Get in touch</h2>
          <a className="contact-line" href={`mailto:${EMAIL}`} aria-label={`Email sales: ${EMAIL}`}>
            <i aria-hidden="true">✉</i>
            <span>
              <small>DIRECT SALES EMAIL</small>
              {EMAIL}
            </span>
          </a>
          <a className="contact-line" href={`mailto:${SECONDARY_EMAIL}`} aria-label={`Email general inquiries: ${SECONDARY_EMAIL}`}>
            <i aria-hidden="true">✉</i>
            <span>
              <small>GENERAL INQUIRIES</small>
              {SECONDARY_EMAIL}
            </span>
          </a>
          <a className="contact-line" href={TEL_URI} aria-label={`Call us: ${PHONE}`}>
            <i aria-hidden="true">📞</i>
            <span>
              <small>CALL / WHATSAPP</small>
              {PHONE}
            </span>
          </a>

          <div className="social-links" style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <a
              href={SOCIALS.linkedinUrl}
              className="social-icon"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={getWhatsAppUrl(`Hello ${BRAND_NAME}, I would like product details and a quotation for your attapulgite grades.`)}
              className="social-icon"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="container works-card">
        <div className="location-pin" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        </div>
        <div>
          <small>MANUFACTURING WORKS</small>
          <address>{ADDRESS.full}</address>
        </div>
        <a
          href={ADDRESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View location <span>↗</span>
        </a>
      </div>

      <div className="footer-base">
        <div className="container">
          <span>© 2026 {LEGAL_NAME}. All rights reserved.</span>
          <span className="footer-formula">Hydrated magnesium aluminium silicate · {CHEMICAL_FORMULA}</span>
        </div>
      </div>
    </footer>
  );
}
