import { products } from '../data/products.js';
import { blogArticles } from '../data/blogData.js';
import { videoList } from '../data/videoData.js';

export const BASE_URL = 'https://bentoclayclaytech.com';

export const CANONICAL_ROUTES = [
  '/',
  '/products',
  '/why-us',
  '/applications',
  '/about',
  '/contact',
  '/blog',
  '/faq',
  '/terms-conditions',
  '/videos',
  ...videoList.map((v) => `/videos/${v.slug}`),
  ...products.map((p) => `/products/${p.slug}`),
  ...blogArticles.map((a) => `/blog/${a.slug}`)
];

const ROUTE_META_MAP = {
  '/': {
    title: 'Attapulgite Manufacturer & Exporter India | Bento Clay Tech',
    description: 'Bento Clay Tech manufactures API 13A Section 12, salt gel, 325 mesh and foundry grade attapulgite powder in Bhavnagar, Gujarat. Export via Mundra.',
    h1: 'Attapulgite Manufacturer and Exporter in Bhavnagar, India',
    primaryKeyword: 'attapulgite manufacturer India',
    type: 'website',
    image: `${BASE_URL}/assets/product-range.webp`
  },
  '/products': {
    title: 'Attapulgite Grades: Drilling, Paint & Foundry | Bento Clay Tech',
    description: 'Six attapulgite grades from Bhavnagar: API 13A Section 12, salt gel, 325 mesh, Flux Fine-200, natural powder and granules. View specs and request a quote.',
    h1: 'Attapulgite Powder Grades and Specifications',
    primaryKeyword: 'attapulgite powder grades',
    type: 'website',
    image: `${BASE_URL}/assets/product-range.webp`
  },
  '/products/api-13a-section-12-attapulgite-powder': {
    title: 'API 13A Section 12 Attapulgite Powder | Bento Clay Tech',
    description: 'API 13A Section 12 attapulgite powder for saline drilling fluids from Bhavnagar, India. See viscosity, residue and moisture limits and download the data sheet.',
    h1: 'API 13A Section 12 Attapulgite Powder',
    primaryKeyword: 'api 13a section 12 attapulgite powder',
    type: 'website',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Powder%20API-13A%20Section%2012%20Grade.webp`
  },
  '/products/salt-gel-attapulgite-powder': {
    title: 'Salt Gel Attapulgite Powder Exporter India | Bento Clay Tech',
    description: 'Salt gel attapulgite powder for saline drilling fluids. Spec: min 35 cps at 600 rpm, max 4% residue above 75 μm, max 8% moisture. Mundra export.',
    h1: 'Salt Gel Attapulgite Powder for Saltwater Drilling Fluids',
    primaryKeyword: 'salt gel attapulgite powder',
    type: 'website',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Salt%20Gel%20Grade%20Powder.webp`
  },
  '/products/premium-325-attapulgite-powder': {
    title: '325 Mesh Attapulgite for Paints & Coatings | Bento Clay Tech',
    description: 'Superfine 325 mesh (44 μm) attapulgite thixotrope for paints, coatings, adhesives and sealants. Specifications, packing and quote from Bhavnagar.',
    h1: 'Premium 325 Mesh Attapulgite Powder for Paints and Coatings',
    primaryKeyword: '325 mesh attapulgite powder',
    type: 'website',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Premium%20325%20Powder.webp`
  },
  '/products/flux-fine-200-attapulgite-powder': {
    title: 'Attapulgite Foundry Flux Fine-200 | Core Wash | Bento Clay Tech',
    description: 'Flux Fine-200 attapulgite for foundry mould and core wash. Swelling index min 95 ml, stable above 1400°C. Specifications and quote from Bhavnagar.',
    h1: 'Flux Fine-200 Attapulgite for Foundry Core Wash',
    primaryKeyword: 'attapulgite foundry flux',
    type: 'website',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Flux%20Fine-200%20(Foundry%20Flux)%20Powder.webp`
  },
  '/products/attapulgite-natural-powder': {
    title: 'Natural Attapulgite Powder 200 Mesh | Bento Clay Tech',
    description: 'Natural 200 mesh attapulgite powder for agrochemical carriers, fertilizer anti-caking and feed binders. Specifications, packing and quote from Bhavnagar.',
    h1: 'Natural Attapulgite Powder 200 Mesh',
    primaryKeyword: 'natural attapulgite powder',
    type: 'website',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Natural%20Powder.webp`
  },
  '/products/attapulgite-natural-granules-1-5mm': {
    title: 'Attapulgite Granules 1-5 mm for Absorbents | Bento Clay Tech',
    description: 'Natural attapulgite granules 1-5 mm for industrial spill absorbents, cat litter and soil conditioning. Specifications, packing and quote from Bhavnagar.',
    h1: 'Natural Attapulgite Granules 1-5 mm',
    primaryKeyword: 'attapulgite granules',
    type: 'website',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Natural%20Granules%201%20to%205%20mm.webp`
  },
  '/applications': {
    title: 'Attapulgite Applications: Drilling & Coatings | Bento Clay Tech',
    description: 'How attapulgite is used in drilling fluids, paints, foundry washes, agrochemical carriers, feed binders and absorbents, with the matching Bentoclay grade.',
    h1: 'Attapulgite Applications by Industry',
    primaryKeyword: 'attapulgite applications',
    type: 'website',
    image: `${BASE_URL}/assets/applications-industries.webp`
  },
  '/why-us': {
    title: 'Why Buy Attapulgite from Bento Clay Tech | Bhavnagar Works',
    description: 'Direct manufacturer in Kardej, Bhavnagar: lot-wise COA, in-house testing, export packing and shipment via Mundra, Pipavav and Nhava Sheva on request.',
    h1: 'Why Buyers Choose Bento Clay Tech',
    primaryKeyword: 'attapulgite manufacturer Bhavnagar',
    type: 'website',
    image: `${BASE_URL}/assets/why-quality-lab.webp`
  },
  '/about': {
    title: 'About Bento Clay Tech | Attapulgite Plant in Bhavnagar, India',
    description: 'Bento Clay Tech is an attapulgite manufacturer in Kardej, Bhavnagar, Gujarat, supplying drilling, paint, foundry, agro and absorbent grades.',
    h1: 'About Bento Clay Tech',
    primaryKeyword: 'Bento Clay Tech',
    type: 'website',
    image: `${BASE_URL}/assets/about-processing-plant.webp`
  },
  '/contact': {
    title: 'Request a Quote for Attapulgite Clay | Bento Clay Tech',
    description: 'Send your product, quantity and destination port. Bento Clay Tech replies with price, packing and shipment details. Phone, WhatsApp and email available.',
    h1: 'Request a Quote',
    primaryKeyword: 'attapulgite supplier contact',
    type: 'website',
    image: `${BASE_URL}/assets/contect.webp`
  },
  '/faq': {
    title: 'Attapulgite Supplier FAQ: MOQ & Export | Bento Clay Tech',
    description: 'Answers on API 13A Section 12 vs Section 9, salt gel, MOQ, packing, samples, documents, payment terms and export shipping from Mundra on request.',
    h1: 'Attapulgite Supplier FAQ',
    primaryKeyword: 'attapulgite supplier FAQ',
    type: 'website',
    image: `${BASE_URL}/assets/product-range.webp`
  },
  '/blog': {
    title: 'Attapulgite Technical Articles & Guides | Bento Clay Tech',
    description: 'Technical guides on API 13A attapulgite, salt gel, paint thixotropes, foundry core wash, agro carriers and absorbent granules.',
    h1: 'Attapulgite Technical Articles',
    primaryKeyword: 'attapulgite guide',
    type: 'website',
    image: `${BASE_URL}/assets/product-range.webp`
  },
  '/terms-conditions': {
    title: 'Commercial Terms and Supply Conditions | Bento Clay Tech',
    description: 'Commercial terms of sale, payment conditions, COA testing, export shipment and quality claims for Bento Clay Tech attapulgite mineral supplies.',
    h1: 'Terms and Conditions',
    primaryKeyword: 'Bento Clay Tech terms',
    type: 'website',
    image: `${BASE_URL}/assets/product-range.webp`
  },
  '/videos': {
    title: 'Attapulgite Mining & Plant Operations Videos | Bento Clay Tech',
    description: 'Watch authentic operations videos from Bento Clay Tech in Bhavnagar, Gujarat: raw clay sorting, grizzly feeding, stockpiling and export haulage.',
    h1: 'Attapulgite Mining & Plant Operations Videos',
    primaryKeyword: 'attapulgite operations video',
    type: 'website',
    image: `${BASE_URL}/videos/video2-poster.jpg`
  },
  '/videos/ore-selection-sorting': {
    title: 'Raw Clay Ore Selection & Sorting Video | Bento Clay Tech',
    description: 'Watch selective sorting of raw attapulgite clay lumps by colour tone and purity criteria prior to kiln drying at Bento Clay Tech works in Bhavnagar, India.',
    h1: 'Raw Clay Ore Selection and Sorting at Bentoclay Works',
    primaryKeyword: 'attapulgite ore sorting video',
    type: 'video.other',
    image: `${BASE_URL}/videos/video2-poster.jpg`
  },
  '/videos/mineral-handling-feeding': {
    title: 'Mineral Handling & Feeding Operations Video | Bento Clay Tech',
    description: 'Watch heavy excavation and grizzly feeder loading of raw palygorskite clay at Bento Clay Tech works in Kardej, Bhavnagar, Gujarat.',
    h1: 'Mineral Handling and Feeding Operations at Bento Clay Tech',
    primaryKeyword: 'mineral handling feeding video',
    type: 'video.other',
    image: `${BASE_URL}/videos/video1-poster.jpg`
  },
  '/videos/yard-stockpiling-haulage': {
    title: 'Yard Stockpiling & Plant Haulage Video | Bento Clay Tech',
    description: 'Watch bulk attapulgite stockpiling, batch lot tracking and export truck haulage to Mundra port at Bento Clay Tech in Bhavnagar, Gujarat.',
    h1: 'Yard Stockpiling and Plant Haulage Operations at Bentoclay',
    primaryKeyword: 'attapulgite haulage video',
    type: 'video.other',
    image: `${BASE_URL}/videos/video3-poster.jpg`
  },
  '/blog/salt-gel-grade-drilling-clay-spotlight': {
    title: 'Salt Gel Attapulgite Drilling Clay Guide | Bento Clay Tech',
    description: 'Technical guide to Bento Clay Tech Salt Gel attapulgite: min 35 cps viscosity at 600 rpm, max 4% residue and performance in saturated brine drilling fluids.',
    h1: 'Salt Gel Grade Attapulgite for Saline Drilling Fluids',
    type: 'article',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Salt%20Gel%20Grade%20Powder.webp`
  },
  '/blog/api-spec-13a-section-12-attapulgite-standards': {
    title: 'API Spec 13A Section 12 Attapulgite Guide | Bento Clay Tech',
    description: 'Guide to API Specification 13A Section 12 drilling attapulgite: Fann 35 viscosity limits, wet sieve residue testing, packing and lot-wise COA verification.',
    h1: 'API Spec 13A Section 12 Drilling Attapulgite Guide',
    type: 'article',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Powder%20API-13A%20Section%2012%20Grade.webp`
  },
  '/blog/premium-325-mesh-paint-thixotrope-guide': {
    title: '325 Mesh Attapulgite Paint Thixotrope Guide | Bento Clay Tech',
    description: 'Technical guide to superfine 325 mesh (44 μm) micronised attapulgite for paints, coatings, adhesives and sealants: thixotropy and anti-settling performance.',
    h1: 'Premium 325 Mesh Attapulgite for Paints and Coatings',
    type: 'article',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Premium%20325%20Powder.webp`
  },
  '/blog/flux-fine-200-foundry-core-wash': {
    title: 'Flux Fine-200 Foundry Core Wash Clay Guide | Bento Clay Tech',
    description: 'Technical guide to Flux Fine-200 attapulgite binder for foundry mould and core washes: min 95 ml swelling index, stability above 1400°C and suspension control.',
    h1: 'Flux Fine-200 Attapulgite Guide for Foundry Core Washes',
    type: 'article',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Flux%20Fine-200%20(Foundry%20Flux)%20Powder.webp`
  },
  '/blog/natural-powder-agricultural-carriers': {
    title: 'Natural Attapulgite Agro Carrier Guide | Bento Clay Tech',
    description: 'Technical guide to 200 mesh natural attapulgite powder for agrochemical carriers, fertilizer anti-caking coatings and livestock feed binding formulations.',
    h1: 'Natural Attapulgite Powder for Agrochemical Carriers',
    type: 'article',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Natural%20Powder.webp`
  },
  '/blog/natural-granules-absorbent-pet-care': {
    title: 'Attapulgite Absorbent Granules 1-5 mm Guide | Bento Clay Tech',
    description: 'Technical guide to 1-5 mm natural attapulgite granules for industrial spill absorbents, low-dust pet litter and horticultural soil conditioning.',
    h1: 'Natural Attapulgite Granules 1-5 mm for Absorbents',
    type: 'article',
    image: `${BASE_URL}/assets/product-images/Attapulgite%20Natural%20Granules%201%20to%205%20mm.webp`
  },
  '/blog/inside-bentoclay-quality-manufacturing': {
    title: 'Attapulgite Processing & Testing Bhavnagar | Bento Clay Tech',
    description: 'Overview of Bento Clay Tech attapulgite milling, classification, Fann 35 viscosity lab checks and export packaging operations in Kardej, Bhavnagar, India.',
    h1: 'Attapulgite Processing and Quality Control in Bhavnagar',
    type: 'article',
    image: `${BASE_URL}/assets/why-quality-lab.webp`
  },
  '/blog/custom-shade-and-color-formulation': {
    title: 'Custom Mesh Cuts & Shade Attapulgite Guide | Bento Clay Tech',
    description: 'Technical guide to tailored attapulgite sieve cuts, moisture control and custom mineral shades manufactured to buyer specifications in Bhavnagar, India.',
    h1: 'Custom Attapulgite Mesh Cuts and Shade Formulation',
    type: 'article',
    image: `${BASE_URL}/assets/product-range.webp`
  },
  '/404': {
    title: 'Page Not Found (404) | Bento Clay Tech',
    description: 'The requested page could not be found on Bento Clay Tech. Browse our attapulgite mineral grades or request a custom quotation.',
    h1: 'Page Not Found (404)',
    type: 'website',
    robots: 'noindex, follow',
    image: `${BASE_URL}/assets/product-range.webp`
  }
};

export function normalizePathname(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function getCanonicalUrl(pathname = '/') {
  const clean = normalizePathname(pathname);
  return clean === '/' ? `${BASE_URL}/` : `${BASE_URL}${clean}`;
}

export function getRouteMeta(pathname = '/') {
  const clean = normalizePathname(pathname);
  if (ROUTE_META_MAP[clean]) {
    const entry = ROUTE_META_MAP[clean];
    return {
      ...entry,
      canonical: getCanonicalUrl(clean),
      robots: entry.robots || 'index, follow, max-image-preview:large'
    };
  }

  return {
    ...ROUTE_META_MAP['/404'],
    canonical: getCanonicalUrl(clean),
    robots: 'noindex, follow'
  };
}
