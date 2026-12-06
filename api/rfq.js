import {
  computeLeadGrade,
  PRODUCT_PDS_LINKS,
  validateRfqPayload
} from '../src/utils/rfqHelpers.js';
import { FORM_CONFIG } from '../src/config/formConfig.js';
import {
  ADDRESS,
  BASE_URL,
  BRAND_NAME,
  DOMAIN,
  EMAIL,
  LEGAL_NAME,
  PHONE,
  WHATSAPP_URL
} from '../src/data/site.config.js';

const DEFAULT_REPLY_SLA = 'within 2 working hours';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizePhoneUrls(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  if (!digits) return { tel: '', whatsapp: '' };
  const e164 = digits.length === 10 ? `91${digits}` : digits;
  return {
    tel: `tel:+${e164}`,
    whatsapp: `https://wa.me/${e164}`
  };
}

function buildOwnerEmailHtml(record) {
  const phoneLinks = normalizePhoneUrls(record.phone);
  return `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;color:#2c1d14;">
      <h2 style="margin:0 0 12px;">New Bento Clay Tech RFQ — Lead Grade: ${escapeHtml(record.lead_grade)}</h2>
      <p style="margin:0 0 16px;color:#6c5749;">Submitted: ${escapeHtml(record.timestamp)} | Page: ${escapeHtml(record.pageUrl)}</p>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e6d7c8;">
        <tbody>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Full Name</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.fullName)}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Company</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.company)}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Email</td><td style="padding:8px 12px;border:1px solid #e6d7c8;"><a href="mailto:${escapeHtml(record.email)}">${escapeHtml(record.email)}</a></td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Phone / WhatsApp</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.phone)} ${phoneLinks.whatsapp ? `(<a href="${phoneLinks.whatsapp}">WhatsApp</a> | <a href="${phoneLinks.tel}">Call</a>)` : ''}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Country</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.country)}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">City / Destination Port</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.portOrCity)}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Product</td><td style="padding:8px 12px;border:1px solid #e6d7c8;"><strong>${escapeHtml(record.product)}</strong></td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Application</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.application)}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Quantity</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.quantity)} ${escapeHtml(record.unit)}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Timeline</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.timeline)}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Sample Needed</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.needSample)}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">Message</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">${escapeHtml(record.message || '—')}</td></tr>
          <tr><td style="padding:8px 12px;border:1px solid #e6d7c8;font-weight:700;">UTM / Referrer</td><td style="padding:8px 12px;border:1px solid #e6d7c8;">source=${escapeHtml(record.utm_source || '-')} | medium=${escapeHtml(record.utm_medium || '-')} | campaign=${escapeHtml(record.utm_campaign || '-')} | referrer=${escapeHtml(record.referrer || 'direct')}</td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function buildBuyerAutoReplyHtml(record, pdsUrl, replySla) {
  return `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:620px;margin:0 auto;color:#2c1d14;line-height:1.6;">
      <h2 style="margin:0 0 12px;color:#5e361f;">Thank you for your enquiry, ${escapeHtml(record.fullName)}</h2>
      <p>We have received your request for <strong>${escapeHtml(record.product)}</strong> (${escapeHtml(record.quantity)} ${escapeHtml(record.unit)}, destination: ${escapeHtml(record.portOrCity)}, ${escapeHtml(record.country)}).</p>
      <p>Our Kardej, Bhavnagar desk typically replies <strong>${escapeHtml(replySla)}</strong> with price, container/truckload MOQ confirmation, lead time and batch COA details.</p>
      <div style="background:#fdf8f1;border:1px solid #e6d7c8;border-radius:8px;padding:16px;margin:16px 0;">
        <p style="margin:0 0 8px;"><strong>Product Data Sheet (PDS):</strong> <a href="${escapeHtml(pdsUrl)}">${escapeHtml(pdsUrl)}</a></p>
        <p style="margin:0 0 8px;"><strong>Standard Packing:</strong> 25 kg HDPE bags with inner liner; 1 MT jumbo bags on request (ISPM-15 export palletization available).</p>
        <p style="margin:0;"><strong>MOQ &amp; Dispatch:</strong> Export container and domestic truckload MOQs are confirmed per destination in your quotation.</p>
      </div>
      <p>Need faster assistance? Reply directly to this email or message us on WhatsApp at <a href="${escapeHtml(WHATSAPP_URL)}">${escapeHtml(PHONE)}</a>.</p>
      <p style="margin-top:20px;font-size:13px;color:#6c5749;">${escapeHtml(BRAND_NAME)} (${escapeHtml(LEGAL_NAME)}) · ${escapeHtml(ADDRESS.full)} · <a href="${escapeHtml(BASE_URL)}">${escapeHtml(DOMAIN)}</a></p>
    </div>
  `;
}

export async function processRfqRequest({ body = {}, headers = {} }, { fetchFn = globalThis.fetch, env = process.env } = {}) {
  const honeypot = body.website || body.bot_field || '';
  if (String(honeypot).trim() !== '') {
    return { status: 200, body: { ok: true, lead_grade: 'COLD', filtered: true } };
  }

  const validation = validateRfqPayload(body);
  if (!validation.valid) {
    const firstMsg = Object.values(validation.errors)[0] || 'Invalid RFQ input';
    return { status: 400, body: { ok: false, errors: validation.errors, message: firstMsg } };
  }

  if (env.TURNSTILE_SECRET_KEY) {
    if (!body.turnstileToken) {
      return {
        status: 400,
        body: { ok: false, message: 'Please complete the security check before submitting.' }
      };
    }
    const verifyForm = new URLSearchParams({
      secret: env.TURNSTILE_SECRET_KEY,
      response: String(body.turnstileToken),
      remoteip: String(headers['x-forwarded-for'] || '').split(',')[0].trim()
    });
    const tsRes = await fetchFn('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: verifyForm
    });
    const tsJson = await tsRes.json();
    if (!tsJson?.success) {
      return {
        status: 400,
        body: { ok: false, message: 'Security check could not be verified. Please retry.' }
      };
    }
  }

  const timestamp = new Date().toISOString();
  const attribution = body.attribution || {};
  const lead_grade = computeLeadGrade({
    email: body.email,
    quantity: body.quantity,
    unit: body.unit,
    timeline: body.timeline,
    portOrCity: body.portOrCity,
    application: body.application
  });

  const pdsUrl = PRODUCT_PDS_LINKS[body.product] || PRODUCT_PDS_LINKS.Other;
  const replySla = env.RFQ_REPLY_SLA || DEFAULT_REPLY_SLA;
  const ownerEmail = env.OWNER_SALES_EMAIL || EMAIL;

  const record = {
    timestamp,
    pageUrl: body.pageUrl || '/',
    utm_source: attribution.utm_source || '',
    utm_medium: attribution.utm_medium || '',
    utm_campaign: attribution.utm_campaign || '',
    utm_term: attribution.utm_term || '',
    utm_content: attribution.utm_content || '',
    gclid: attribution.gclid || '',
    referrer: attribution.referrer || '',
    landing_page: attribution.landing_page || '',
    fullName: String(body.fullName).trim(),
    company: String(body.company).trim(),
    email: String(body.email).trim(),
    phone: String(body.phone).trim(),
    country: String(body.country).trim(),
    portOrCity: String(body.portOrCity).trim(),
    product: String(body.product).trim(),
    application: String(body.application).trim(),
    quantity: Number(body.quantity),
    unit: String(body.unit).trim(),
    timeline: String(body.timeline).trim(),
    needSample: String(body.needSample).trim(),
    message: String(body.message || '').trim(),
    lead_grade
  };

  let ownerEmailStatus = 'unconfigured';
  let autoReplyStatus = 'unconfigured';
  let crmStatus = 'unconfigured';

  // (a) Send owner notification & buyer auto-reply via Resend when RESEND_API_KEY is configured
  if (env.RESEND_API_KEY) {
    const fromEmail = env.RESEND_FROM_EMAIL || 'Bento Clay Tech <sales@bentoclayclaytech.com>';
    try {
      const ownerRes = await fetchFn('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [ownerEmail],
          reply_to: record.email,
          subject: `[${lead_grade}] RFQ: ${record.product} (${record.quantity} ${record.unit}) - ${record.company}`,
          html: buildOwnerEmailHtml(record)
        })
      });
      ownerEmailStatus = ownerRes.ok ? 'sent_resend' : `error_${ownerRes.status}`;
    } catch {
      ownerEmailStatus = 'error_network';
    }

    try {
      const replyRes = await fetchFn('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [record.email],
          reply_to: ownerEmail,
          subject: `Bento Clay Tech: Your RFQ & Data Sheet for ${record.product}`,
          html: buildBuyerAutoReplyHtml(record, pdsUrl, replySla)
        })
      });
      autoReplyStatus = replyRes.ok ? 'sent_resend' : `error_${replyRes.status}`;
    } catch {
      autoReplyStatus = 'error_network';
    }
  } else if (env.WEB3FORMS_ACCESS_KEY || FORM_CONFIG.accessKey) {
    try {
      const wfKey = env.WEB3FORMS_ACCESS_KEY || FORM_CONFIG.accessKey;
      const wfRes = await fetchFn('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: wfKey,
          subject: `[${lead_grade}] Bento Clay Tech RFQ: ${record.product} - ${record.company}`,
          from_name: 'Bento Clay Tech RFQ Form',
          replyto: record.email,
          ...record
        })
      });
      const wfResult = await wfRes.json().catch(() => ({}));
      if (wfRes.ok && wfResult.success === true) {
        ownerEmailStatus = 'sent_web3forms';
        autoReplyStatus = 'requires_resend_for_buyer_autoreply';
      } else {
        ownerEmailStatus = wfRes.ok ? 'error_provider_rejected' : `error_${wfRes.status}`;
        autoReplyStatus = 'not_sent';
      }
    } catch {
      ownerEmailStatus = 'error_network';
    }
  }

  // (b) Append row to Google Sheet / CRM webhook if configured
  if (env.GOOGLE_SHEET_WEBHOOK_URL) {
    try {
      const sheetRes = await fetchFn(env.GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      });
      crmStatus = sheetRes.ok ? 'appended_sheet' : `error_${sheetRes.status}`;
    } catch {
      crmStatus = 'error_network';
    }
  }

  return {
    status: 200,
    body: {
      ok: true,
      lead_grade,
      timestamp,
      pdsUrl,
      replySla,
      ownerEmailStatus,
      autoReplyStatus,
      crmStatus
    }
  };
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, message: 'Method Not Allowed' });
    return;
  }

  let parsedBody = req.body || {};
  if (typeof req.body === 'string') {
    try {
      parsedBody = JSON.parse(req.body);
    } catch {
      res.status(400).json({ ok: false, message: 'Invalid JSON request body' });
      return;
    }
  }

  const result = await processRfqRequest({ body: parsedBody, headers: req.headers || {} });
  res.status(result.status).json(result.body);
}
