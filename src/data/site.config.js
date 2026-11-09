import { products } from './products.js';

export const BRAND_NAME = 'Bentoclay Tech';
export const LEGAL_NAME = 'Bento Clay Tech';
export const ALT_NAMES = ['Bento Clay Tech', 'Bentoclay', 'Bentoclaytech', 'Bentoclay Claytech'];

export const DOMAIN = 'bentoclayclaytech.com';
export const BASE_URL = 'https://bentoclayclaytech.com';

// Confirmed single official manufacturing works address (F6 resolved by owner on 9 Nov 2026)
export const ADDRESS = {
  full: 'L.S. 341/P-2, Behind Manpasand Dhaba, Vallabhipur Highway, Kardej, Bhavnagar - 364060, Gujarat, India',
  short: 'Kardej, Bhavnagar, Gujarat',
  locality: 'Kardej',
  city: 'Bhavnagar',
  region: 'Gujarat',
  countryName: 'India',
  countryCode: 'IN',
  streetAddress: 'L.S. 341/P-2, Behind Manpasand Dhaba, Vallabhipur Highway, Kardej',
  postalCode: '364060',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=L.S.+341%2FP-2%2C+Behind+Manpasand+Dhaba%2C+Vallabhipur+Highway%2C+Kardej%2C+Bhavnagar+364060%2C+Gujarat%2C+India'
};

export const PHONE = '+91 74358 18628';
export const PHONE_E164 = '+91-7435818628';
export const TEL_URI = 'tel:+917435818628';
export const WHATSAPP = '917435818628';
export const WHATSAPP_URL = 'https://wa.me/917435818628';

// Section 5: both emails appear in live/PDS records; primary domain email is open TODO-CONFIRM.
export const EMAIL = 'dipak@bentoclay.com';
export const SECONDARY_EMAIL = 'bentoclayclaytech@gmail.com';
export const EMAILS = [EMAIL, SECONDARY_EMAIL];

export const SOCIALS = {
  linkedinUrl: 'https://www.linkedin.com/in/bentoclayclaytech',
  twitterHandle: '@Bentoclay',
  twitterUrl: 'https://twitter.com/Bentoclay',
  sameAs: [
    'https://www.linkedin.com/in/bentoclayclaytech',
    'https://twitter.com/Bentoclay'
  ]
};

export const PORTS = ['Mundra', 'Pipavav', 'Nhava Sheva'];
export const PORTS_NOTE = 'Export shipments from Mundra, Pipavav and Nhava Sheva ports on request.';

// Section 6 & Rule 3: populated only after owner confirms active domestic states and export countries.
export const COUNTRIES_SERVED = [];
export const STATES_SERVED = [];

export const CHEMICAL_NAME = 'Attapulgite (Palygorskite)';
export const CHEMICAL_FORMULA = '(Mg, Al)₅Si₈O₂₂(OH)₄';
export const CAS_NUMBER = '12174-11-7';
export const HS_CODE = '25084000';

export const PRODUCTS = products.map((p) => ({
  id: p.id,
  slug: p.slug,
  h1: p.h1,
  name: p.name,
  shortName: p.shortName,
  pdsName: p.pdsName,
  pdsUrl: `${BASE_URL}/pds/${p.pdsName}`,
  url: `${BASE_URL}/products/${p.slug}`,
  specs: p.specs,
  specChips: p.specChips,
  packaging: p.packagingDetails?.packing || p.packing,
  moq: p.packagingDetails?.moq || 'Confirmed on quotation',
  leadTime: p.packagingDetails?.leadTime || 'Confirmed on order scheduling',
  ports: p.packagingDetails?.ports || PORTS_NOTE,
  incoterms: p.packagingDetails?.incoterms || 'EXW Bhavnagar, FOB, CIF and CFR agreed per order',
  faqs: p.faqs
}));

export function getWhatsAppUrl(message) {
  const text =
    message ||
    `Hello ${BRAND_NAME}, I would like to request product details and a quotation for your attapulgite grades.`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

export const SITE_CONFIG = {
  BRAND_NAME,
  LEGAL_NAME,
  ALT_NAMES,
  DOMAIN,
  BASE_URL,
  ADDRESS,
  PHONE,
  PHONE_E164,
  TEL_URI,
  WHATSAPP,
  WHATSAPP_URL,
  EMAIL,
  SECONDARY_EMAIL,
  EMAILS,
  SOCIALS,
  PORTS,
  PORTS_NOTE,
  COUNTRIES_SERVED,
  STATES_SERVED,
  CHEMICAL_NAME,
  CHEMICAL_FORMULA,
  CAS_NUMBER,
  HS_CODE,
  PRODUCTS
};

export default SITE_CONFIG;
