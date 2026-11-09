import { BASE_URL, BRAND_NAME, PRODUCTS, WHATSAPP } from '../data/site.config.js';

const getPdsUrlById = (id) => {
  const found = PRODUCTS.find((p) => p.id === id);
  return found ? found.pdsUrl : `${BASE_URL}/products`;
};

export const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'yahoo.co.in',
  'yahoo.co.uk',
  'yahoo.ca',
  'yahoo.fr',
  'yahoo.de',
  'ymail.com',
  'rocketmail.com',
  'outlook.com',
  'outlook.in',
  'hotmail.com',
  'hotmail.co.uk',
  'live.com',
  'msn.com',
  'icloud.com',
  'me.com',
  'aol.com',
  'rediffmail.com',
  'proton.me',
  'protonmail.com'
]);

export const RFQ_PRODUCT_OPTIONS = [
  'API 13A Section 12',
  'Salt Gel',
  'Premium 325 Mesh',
  'Flux Fine-200',
  'Natural Powder 200 Mesh',
  'Natural Granules 1-5 mm',
  'Other'
];

export const RFQ_APPLICATION_OPTIONS = [
  'Drilling fluid',
  'HDD / civil',
  'Foundry',
  'Paint and coatings',
  'Agro / feed',
  'Absorbent / pet care',
  'Other'
];

export const RFQ_TIMELINE_OPTIONS = [
  'Within 15 days',
  '30 days',
  '60 days',
  'Just exploring'
];

export const PRODUCT_PDS_LINKS = {
  'API 13A Section 12': getPdsUrlById('api-13a'),
  'Salt Gel': getPdsUrlById('salt-gel'),
  'Premium 325 Mesh': getPdsUrlById('premium-325'),
  'Flux Fine-200': getPdsUrlById('flux-fine'),
  'Natural Powder 200 Mesh': getPdsUrlById('natural-powder'),
  'Natural Granules 1-5 mm': getPdsUrlById('granules'),
  'Other': `${BASE_URL}/products`
};

export function mapSlugOrIdToRfqProduct(input = '') {
  const val = String(input).trim().toLowerCase();
  if (!val) return '';
  if (val.includes('api-13a') || val.includes('api 13a') || val.includes('section 12')) return 'API 13A Section 12';
  if (val.includes('salt-gel') || val.includes('salt gel')) return 'Salt Gel';
  if (val.includes('premium-325') || val.includes('325')) return 'Premium 325 Mesh';
  if (val.includes('flux-fine') || val.includes('flux fine') || val.includes('foundry')) return 'Flux Fine-200';
  if (val.includes('granule') || val.includes('1-5mm') || val.includes('1 to 5')) return 'Natural Granules 1-5 mm';
  if (val.includes('natural-powder') || val.includes('natural powder') || val.includes('200 mesh') || val.includes('agro')) return 'Natural Powder 200 Mesh';
  return '';
}

export function getEmailDomain(email = '') {
  const parts = String(email).trim().toLowerCase().split('@');
  return parts.length === 2 ? parts[1] : '';
}

export function isValidEmailSyntax(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());
}

export function isFreeEmailDomain(email = '') {
  const domain = getEmailDomain(email);
  if (!domain) return false;
  if (FREE_EMAIL_DOMAINS.has(domain)) return true;
  if (domain.startsWith('gmail.') || domain.startsWith('yahoo.') || domain.startsWith('outlook.') || domain.startsWith('hotmail.')) {
    return true;
  }
  return false;
}

export function computeLeadGrade({ email, quantity, unit, timeline, portOrCity, application }) {
  const isCompanyEmail = isValidEmailSyntax(email) && !isFreeEmailDomain(email);
  const qty = Number(quantity);
  const hasValidQty = Number.isFinite(qty) && qty > 0;
  const meetsHotQuantity = (unit === 'MT' && qty >= 20) || (unit === 'containers' && qty >= 1);
  const meetsHotTimeline = timeline === 'Within 15 days' || timeline === '30 days';
  const hasPortOrCity = Boolean(portOrCity && String(portOrCity).trim().length >= 2);

  if (isCompanyEmail && hasValidQty && meetsHotQuantity && meetsHotTimeline && hasPortOrCity) {
    return 'HOT';
  }
  if (Boolean(application) && hasValidQty) {
    return 'WARM';
  }
  return 'COLD';
}

export function validateRfqPayload(data = {}) {
  const errors = {};
  const required = [
    ['fullName', 'Please enter your full name'],
    ['company', 'Please enter your company name'],
    ['phone', 'Please enter WhatsApp / phone number with country code'],
    ['country', 'Please select your country'],
    ['portOrCity', 'Please enter your city or destination port'],
    ['product', 'Please select a product grade'],
    ['application', 'Please select an application'],
    ['timeline', 'Please select your required timeline'],
    ['needSample', 'Please indicate whether a sample is needed']
  ];

  for (const [key, msg] of required) {
    if (!data[key] || !String(data[key]).trim()) {
      errors[key] = msg;
    }
  }

  if (!data.email || !isValidEmailSyntax(data.email)) {
    errors.email = 'Please enter a valid business email address';
  } else if (isFreeEmailDomain(data.email)) {
    errors.email = 'Please use a company email, or WhatsApp us';
  }

  const qty = Number(data.quantity);
  if (!Number.isFinite(qty) || qty <= 0) {
    errors.quantity = 'Please enter a valid required quantity greater than 0';
  }

  if (data.unit !== 'MT' && data.unit !== 'containers') {
    errors.unit = 'Please choose MT or containers';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function buildWhatsAppSummaryUrl(data = {}, phoneE164 = WHATSAPP) {
  const lines = [
    `Hello ${BRAND_NAME}, here is our Attapulgite RFQ:`,
    data.fullName ? `Name: ${data.fullName}` : null,
    data.company ? `Company: ${data.company}` : null,
    data.email ? `Email: ${data.email}` : null,
    data.phone ? `Phone: ${data.phone}` : null,
    data.country ? `Country: ${data.country}` : null,
    data.portOrCity ? `City / Port: ${data.portOrCity}` : null,
    data.product ? `Product: ${data.product}` : null,
    data.application ? `Application: ${data.application}` : null,
    data.quantity ? `Quantity: ${data.quantity} ${data.unit || 'MT'}` : null,
    data.timeline ? `Timeline: ${data.timeline}` : null,
    data.needSample ? `Sample Needed: ${data.needSample}` : null,
    data.message ? `Notes: ${data.message}` : null
  ].filter(Boolean);

  return `https://wa.me/${phoneE164}?text=${encodeURIComponent(lines.join('\n'))}`;
}
