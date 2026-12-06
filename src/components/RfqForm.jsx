import { useEffect, useId, useRef, useState } from 'react';
import { COUNTRIES } from '../data/countries';
import { trackEvent } from '../utils/analytics';
import { getAttributionData } from '../utils/utm';
import { FORM_CONFIG, getDirectContactLinks } from '../config/formConfig';
import {
  buildWhatsAppSummaryUrl,
  computeLeadGrade,
  isValidEmailSyntax,
  mapSlugOrIdToRfqProduct,
  PRODUCT_PDS_LINKS,
  RFQ_APPLICATION_OPTIONS,
  RFQ_PRODUCT_OPTIONS,
  RFQ_TIMELINE_OPTIONS,
  validateRfqPayload
} from '../utils/rfqHelpers';

const TURNSTILE_SITE_KEY =
  typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_TURNSTILE_SITE_KEY : '';

export default function RfqForm({
  id = 'rfq',
  defaultProduct = '',
  defaultApplication = '',
  heading = 'Request a Commercial Quote (RFQ)',
  subheading = 'Share your grade, required quantity and destination port. Our Bhavnagar sales desk confirms price, packing and dispatch details directly.',
  sourceLabel = ''
}) {
  const uid = useId();
  const initialProduct = mapSlugOrIdToRfqProduct(defaultProduct) || (RFQ_PRODUCT_OPTIONS.includes(defaultProduct) ? defaultProduct : '');

  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    portOrCity: '',
    product: initialProduct,
    application: defaultApplication || '',
    quantity: '',
    unit: 'MT',
    timeline: '',
    needSample: 'No',
    message: '',
    website: ''
  });

  const [showOptionalMessage, setShowOptionalMessage] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef(null);
  const turnstileWidgetId = useRef(null);

  useEffect(() => {
    const mapped = mapSlugOrIdToRfqProduct(defaultProduct) || (RFQ_PRODUCT_OPTIONS.includes(defaultProduct) ? defaultProduct : '');
    if (mapped) {
      setFormData((prev) => ({ ...prev, product: mapped }));
    }
  }, [defaultProduct]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || typeof window === 'undefined' || !turnstileRef.current) return;

    const renderWidget = () => {
      if (window.turnstile && turnstileRef.current && turnstileWidgetId.current === null) {
        turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: (token) => setTurnstileToken(token),
          'expired-callback': () => setTurnstileToken('')
        });
      }
    };

    if (window.turnstile) {
      renderWidget();
    } else if (!document.getElementById('cf-turnstile-script')) {
      const script = document.createElement('script');
      script.id = 'cf-turnstile-script';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      document.head.appendChild(script);
    }

    return () => {
      if (window.turnstile && turnstileWidgetId.current !== null) {
        try {
          window.turnstile.remove(turnstileWidgetId.current);
        } catch {
          // ignore widget teardown issues
        }
        turnstileWidgetId.current = null;
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
    setFormError('');
  };

  const handleEmailBlur = () => {
    if (formData.email && !isValidEmailSyntax(formData.email)) {
      setFieldErrors((prev) => ({
        ...prev,
        email: 'Please enter a valid email address'
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (formData.website && formData.website.trim() !== '') {
      setSubmittedRecord({ ...formData, lead_grade: 'COLD' });
      return;
    }

    const validation = validateRfqPayload(formData);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setFormError('Please review the highlighted fields before submitting.');
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setFormError('Please complete the verification check above before submitting.');
      return;
    }

    setIsSubmitting(true);

    const attribution = getAttributionData();
    const pageUrl = typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/';
    const payload = {
      ...formData,
      quantity: Number(formData.quantity),
      pageUrl,
      sourceLabel: sourceLabel || pageUrl,
      attribution,
      turnstileToken
    };

    let leadGrade = computeLeadGrade(formData);
    let pdsUrl = PRODUCT_PDS_LINKS[formData.product] || PRODUCT_PDS_LINKS.Other;
    let ownerEmailHandled = false;

    try {
      const response = await fetch('/api/rfq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const result = await response.json().catch(() => ({}));

        if (response.status >= 400 && response.status < 500 && !result.ok) {
          if (result.errors) setFieldErrors(result.errors);
          setFormError(result.message || 'We could not send your request right now. Please try WhatsApp below.');
          setIsSubmitting(false);
          return;
        }

        if (response.ok && result.ok) {
          leadGrade = result.lead_grade || leadGrade;
          pdsUrl = result.pdsUrl || pdsUrl;
          if (result.ownerEmailStatus === 'sent_resend' || result.ownerEmailStatus === 'sent_web3forms') {
            ownerEmailHandled = true;
          }
        }
      }
    } catch {
      // /api/rfq unavailable locally; fall back cleanly to direct browser Web3Forms submission
    }

    if (!ownerEmailHandled) {
      if (!FORM_CONFIG.accessKey || FORM_CONFIG.accessKey === 'YOUR_ACCESS_KEY_HERE') {
        setFormError('Email form routing is unavailable right now. Please send details via WhatsApp below.');
        setIsSubmitting(false);
        return;
      }

      try {
        const directLinks = getDirectContactLinks(formData.phone);
        const wfBody = {
          access_key: FORM_CONFIG.accessKey,
          subject: `[${leadGrade}] Bento Clay Tech RFQ: ${formData.product} (${formData.quantity} ${formData.unit}) - ${formData.company}`,
          from_name: 'Bento Clay Tech RFQ Form',
          replyto: formData.email.trim(),
          lead_grade: leadGrade,
          name: formData.fullName.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          country: formData.country,
          destination_port: formData.portOrCity.trim(),
          product: formData.product,
          application: formData.application,
          quantity: `${formData.quantity} ${formData.unit}`,
          timeline: formData.timeline,
          need_sample: formData.needSample,
          message: formData.message.trim() || 'None',
          page_url: pageUrl,
          ...(attribution.utm_source ? { utm_source: attribution.utm_source } : {}),
          ...(attribution.utm_medium ? { utm_medium: attribution.utm_medium } : {}),
          ...(attribution.utm_campaign ? { utm_campaign: attribution.utm_campaign } : {}),
          ...(directLinks.callUrl ? { 'Click to Call': directLinks.callUrl } : {}),
          ...(directLinks.whatsappUrl ? { 'Click to WhatsApp': directLinks.whatsappUrl } : {})
        };

        const wfFormData = new FormData();
        Object.entries(wfBody).forEach(([name, value]) => {
          wfFormData.append(name, String(value));
        });

        const wfRes = await fetch(FORM_CONFIG.apiUrl, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: wfFormData
        });
        const wfResult = await wfRes.json().catch(() => ({}));

        if (!wfRes.ok || !wfResult.success) {
          setFormError(wfResult.message || 'We could not send your request right now. Please try WhatsApp below.');
          setIsSubmitting(false);
          return;
        }
      } catch {
        setFormError('Network error while submitting RFQ. Please retry or send details directly on WhatsApp.');
        setIsSubmitting(false);
        return;
      }
    }

    trackEvent('generate_lead', {
      lead_grade: leadGrade,
      product: formData.product,
      country: formData.country
    });

    setSubmittedRecord({
      ...formData,
      lead_grade: leadGrade,
      pdsUrl
    });
    setIsSubmitting(false);
  };

  const whatsappDirectUrl = buildWhatsAppSummaryUrl(formData);

  return (
    <section className="rfq-section" id={id} aria-labelledby={`${uid}-heading`}>
      <div className="rfq-card">
        <div className="rfq-header">
          <div>
            <span className="section-number">COMMERCIAL ENQUIRY &amp; SAMPLES</span>
            <h2 id={`${uid}-heading`}>{heading}</h2>
            <p className="rfq-subtitle">{subheading}</p>
          </div>
          <div className="rfq-head-badges">
            <span>25 kg HDPE + 1 metric ton (MT) Jumbo Bags</span>
            <span>Batch COA Available</span>
          </div>
        </div>

        {submittedRecord ? (
          <div className="rfq-success-panel" role="status" aria-live="polite">
            <div className="rfq-success-badge">✓ RFQ Submitted Successfully</div>
            <h3>Thank you, {submittedRecord.fullName}.</h3>
            <p>
              Your commercial enquiry for <strong>{submittedRecord.product}</strong> ({submittedRecord.quantity} {submittedRecord.unit}) to{' '}
              <strong>{submittedRecord.portOrCity}, {submittedRecord.country}</strong> has been logged. Our Kardej, Bhavnagar desk will respond to{' '}
              <strong>{submittedRecord.email}</strong>.
            </p>
            <div className="rfq-success-actions">
              <a
                href={buildWhatsAppSummaryUrl(submittedRecord)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Send details on WhatsApp ↗
              </a>
              {submittedRecord.pdsUrl && (
                <a
                  href={submittedRecord.pdsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-product={submittedRecord.product}
                  className="btn btn-secondary"
                >
                  Open {submittedRecord.product} PDS ↓
                </a>
              )}
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={() => {
                  setSubmittedRecord(null);
                  setFormData((prev) => ({
                    ...prev,
                    quantity: '',
                    message: ''
                  }));
                }}
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        ) : (
          <form className="rfq-form-grid" onSubmit={handleSubmit} noValidate aria-label="Commercial Request for Quotation">
            {/* Honeypot anti-spam trap */}
            <div className="rfq-honeypot" aria-hidden="true">
              <label htmlFor={`${uid}-website`}>Leave this field empty</label>
              <input
                id={`${uid}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            {formError && (
              <div className="rfq-form-alert" role="alert">
                <span>{formError}</span>
                <a href={whatsappDirectUrl} target="_blank" rel="noopener noreferrer" className="rfq-inline-wa-link">
                  WhatsApp us instead ↗
                </a>
              </div>
            )}

            <div className="rfq-field-row">
              <div className={`rfq-field ${fieldErrors.fullName ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-fullName`}>Full name *</label>
                <input
                  id={`${uid}-fullName`}
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
                {fieldErrors.fullName && <small className="rfq-field-error" role="alert">{fieldErrors.fullName}</small>}
              </div>

              <div className={`rfq-field ${fieldErrors.company ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-company`}>Company name *</label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  type="text"
                  required
                  autoComplete="organization"
                  placeholder="Your company or organization"
                  value={formData.company}
                  onChange={handleChange}
                />
                {fieldErrors.company && <small className="rfq-field-error" role="alert">{fieldErrors.company}</small>}
              </div>
            </div>

            <div className="rfq-field-row">
              <div className={`rfq-field ${fieldErrors.email ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-email`}>Email address *</label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@company.com or @gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleEmailBlur}
                />
                {fieldErrors.email && (
                  <small className="rfq-field-error" role="alert">
                    {fieldErrors.email}{' '}
                    <a href={whatsappDirectUrl} target="_blank" rel="noopener noreferrer" className="rfq-error-wa">
                      Open WhatsApp ↗
                    </a>
                  </small>
                )}
              </div>

              <div className={`rfq-field ${fieldErrors.phone ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-phone`}>WhatsApp / phone *</label>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="e.g. +91 / +971 50XXXXXXX"
                  title="Include country code, e.g. +91 or +971"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {fieldErrors.phone && <small className="rfq-field-error" role="alert">{fieldErrors.phone}</small>}
              </div>
            </div>

            <div className="rfq-field-row">
              <div className={`rfq-field ${fieldErrors.country ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-country`}>Country *</label>
                <select
                  id={`${uid}-country`}
                  name="country"
                  required
                  autoComplete="country-name"
                  value={formData.country}
                  onChange={handleChange}
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {fieldErrors.country && <small className="rfq-field-error" role="alert">{fieldErrors.country}</small>}
              </div>

              <div className={`rfq-field ${fieldErrors.portOrCity ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-portOrCity`}>City / destination port *</label>
                <input
                  id={`${uid}-portOrCity`}
                  name="portOrCity"
                  type="text"
                  required
                  placeholder="e.g. Jebel Ali, Houston, Mumbai"
                  value={formData.portOrCity}
                  onChange={handleChange}
                />
                {fieldErrors.portOrCity && <small className="rfq-field-error" role="alert">{fieldErrors.portOrCity}</small>}
              </div>
            </div>

            <div className="rfq-field-row">
              <div className={`rfq-field ${fieldErrors.product ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-product`}>Product *</label>
                <select
                  id={`${uid}-product`}
                  name="product"
                  required
                  value={formData.product}
                  onChange={handleChange}
                >
                  <option value="">Select attapulgite grade</option>
                  {RFQ_PRODUCT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {fieldErrors.product && <small className="rfq-field-error" role="alert">{fieldErrors.product}</small>}
              </div>

              <div className={`rfq-field ${fieldErrors.application ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-application`}>Application *</label>
                <select
                  id={`${uid}-application`}
                  name="application"
                  required
                  value={formData.application}
                  onChange={handleChange}
                >
                  <option value="">Select primary application</option>
                  {RFQ_APPLICATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {fieldErrors.application && <small className="rfq-field-error" role="alert">{fieldErrors.application}</small>}
              </div>
            </div>

            <div className="rfq-field-row rfq-field-row-3">
              <div className={`rfq-field ${fieldErrors.quantity || fieldErrors.unit ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-quantity`}>Required quantity *</label>
                <div className="rfq-qty-pair">
                  <input
                    id={`${uid}-quantity`}
                    name="quantity"
                    type="number"
                    min="0.1"
                    step="any"
                    required
                    placeholder="e.g. 20"
                    value={formData.quantity}
                    onChange={handleChange}
                  />
                  <select
                    id={`${uid}-unit`}
                    name="unit"
                    aria-label="Quantity unit"
                    value={formData.unit}
                    onChange={handleChange}
                  >
                    <option value="MT">metric tons (MT)</option>
                    <option value="containers">containers (FCL)</option>
                  </select>
                </div>
                {(fieldErrors.quantity || fieldErrors.unit) && (
                  <small className="rfq-field-error" role="alert">{fieldErrors.quantity || fieldErrors.unit}</small>
                )}
              </div>

              <div className={`rfq-field ${fieldErrors.timeline ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-timeline`}>Required timeline *</label>
                <select
                  id={`${uid}-timeline`}
                  name="timeline"
                  required
                  value={formData.timeline}
                  onChange={handleChange}
                >
                  <option value="">Select delivery timeline</option>
                  {RFQ_TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {fieldErrors.timeline && <small className="rfq-field-error" role="alert">{fieldErrors.timeline}</small>}
              </div>

              <div className={`rfq-field ${fieldErrors.needSample ? 'has-error' : ''}`}>
                <label htmlFor={`${uid}-needSample`}>Need a sample? *</label>
                <select
                  id={`${uid}-needSample`}
                  name="needSample"
                  required
                  value={formData.needSample}
                  onChange={handleChange}
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
                {fieldErrors.needSample && <small className="rfq-field-error" role="alert">{fieldErrors.needSample}</small>}
              </div>
            </div>

            <div className="rfq-optional-block">
              <button
                type="button"
                className="rfq-optional-toggle"
                aria-expanded={showOptionalMessage}
                onClick={() => setShowOptionalMessage((prev) => !prev)}
              >
                {showOptionalMessage ? '− Hide optional message' : '+ Add packing notes, target spec or message (optional)'}
              </button>

              {showOptionalMessage && (
                <div className="rfq-field">
                  <label htmlFor={`${uid}-message`}>Message / specification notes (optional)</label>
                  <textarea
                    id={`${uid}-message`}
                    name="message"
                    rows="3"
                    placeholder="Target viscosity, mesh cut, 25 kg vs 1 metric ton (MT) jumbo bags, Incoterms (FOB/CIF) or inspection requirements..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>

            {TURNSTILE_SITE_KEY && <div ref={turnstileRef} className="rfq-turnstile-box" />}

            <div className="rfq-submit-bar">
              <button type="submit" className="btn btn-primary rfq-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending Request...' : 'Request Quotation'} <span>↗</span>
              </button>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp rfq-wa-alt-btn"
              >
                Send details on WhatsApp ↗
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
