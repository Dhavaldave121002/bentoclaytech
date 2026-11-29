import {
  ADDRESS,
  ALT_NAMES,
  BASE_URL,
  BRAND_NAME,
  CAS_NUMBER,
  COUNTRIES_SERVED,
  EMAIL,
  LEGAL_NAME,
  PHONE_E164,
  SOCIALS
} from '../data/site.config.js';
import { products } from '../data/products.js';
import { blogArticles } from '../data/blogData.js';
import { videoList } from '../data/videoData.js';
import { faqs } from '../data/faqs.js';
import { CANONICAL_ROUTES, getRouteMeta, normalizePathname } from './routeMeta.js';

function parseDateToIso(dateStr) {
  if (!dateStr) return '2026-08-01T08:00:00+05:30';
  const parsed = Date.parse(`${dateStr} 08:00:00 GMT+0530`);
  if (Number.isNaN(parsed)) return '2026-08-01T08:00:00+05:30';
  const d = new Date(parsed);
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}T08:00:00+05:30`;
}

function formatFaqAnswer(faq) {
  if (!faq) return '';
  if (faq.points && faq.points.length > 0) {
    return `${faq.summary} ${faq.points.map((p) => `${p.title}: ${p.desc}`).join('; ')}`.trim();
  }
  return (faq.summary || faq.answer || '').trim();
}

function buildBreadcrumbs(cleanPath, meta, product, article, video) {
  const crumbs = [{ name: 'Home', item: `${BASE_URL}/` }];

  if (cleanPath === '/products') {
    crumbs.push({ name: 'Products', item: meta.canonical });
  } else if (cleanPath.startsWith('/products/') && product) {
    crumbs.push(
      { name: 'Products', item: `${BASE_URL}/products` },
      { name: meta.h1 || product.name, item: meta.canonical }
    );
  } else if (cleanPath === '/blog') {
    crumbs.push({ name: 'Blog', item: meta.canonical });
  } else if (cleanPath.startsWith('/blog/') && article) {
    crumbs.push(
      { name: 'Blog', item: `${BASE_URL}/blog` },
      { name: meta.h1 || article.title, item: meta.canonical }
    );
  } else if (cleanPath === '/videos') {
    crumbs.push({ name: 'Videos', item: meta.canonical });
  } else if (cleanPath.startsWith('/videos/') && video) {
    crumbs.push(
      { name: 'Videos', item: `${BASE_URL}/videos` },
      { name: meta.h1 || video.title, item: meta.canonical }
    );
  } else if (cleanPath === '/applications') {
    crumbs.push({ name: 'Applications', item: meta.canonical });
  } else if (cleanPath === '/why-us') {
    crumbs.push({ name: 'Why Us', item: meta.canonical });
  } else if (cleanPath === '/about') {
    crumbs.push({ name: 'About', item: meta.canonical });
  } else if (cleanPath === '/contact') {
    crumbs.push({ name: 'Contact', item: meta.canonical });
  } else if (cleanPath === '/faq') {
    crumbs.push({ name: 'FAQ', item: meta.canonical });
  } else if (cleanPath === '/terms-conditions') {
    crumbs.push({ name: 'Terms and Conditions', item: meta.canonical });
  }

  return crumbs;
}

export function buildStructuredDataObject(pathname = '/') {
  const cleanPath = normalizePathname(pathname);
  if (!CANONICAL_ROUTES.includes(cleanPath)) {
    return null;
  }

  const meta = getRouteMeta(cleanPath);
  const graph = [];

  const addressNode = {
    '@type': 'PostalAddress',
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.region,
    addressCountry: ADDRESS.countryCode
  };
  if (ADDRESS.streetAddress) {
    addressNode.streetAddress = ADDRESS.streetAddress;
  }
  if (ADDRESS.postalCode) {
    addressNode.postalCode = ADDRESS.postalCode;
  }

  const orgType =
    cleanPath === '/about' || cleanPath === '/contact'
      ? ['Organization', 'LocalBusiness']
      : 'Organization';

  const areaServed =
    Array.isArray(COUNTRIES_SERVED) && COUNTRIES_SERVED.length > 0
      ? COUNTRIES_SERVED
      : [ADDRESS.countryCode];

  const orgNode = {
    '@type': orgType,
    '@id': `${BASE_URL}/#org`,
    name: BRAND_NAME,
    legalName: LEGAL_NAME,
    alternateName: ALT_NAMES,
    url: `${BASE_URL}/`,
    logo: `${BASE_URL}/assets/bentoclay-logo.png`,
    image: `${BASE_URL}/assets/product-range.webp`,
    email: EMAIL,
    telephone: PHONE_E164,
    address: addressNode,
    areaServed,
    sameAs: SOCIALS.sameAs,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: PHONE_E164,
        email: EMAIL,
        availableLanguage: ['English', 'Hindi', 'Gujarati']
      }
    ]
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: `${BASE_URL}/`,
    name: BRAND_NAME,
    publisher: { '@id': `${BASE_URL}/#org` }
  };

  graph.push(orgNode, websiteNode);

  let matchedProduct = null;
  let matchedArticle = null;
  let matchedVideo = null;

  if (cleanPath.startsWith('/products/')) {
    const slug = cleanPath.replace('/products/', '');
    matchedProduct = products.find((p) => p.slug === slug || p.id === slug) || null;
    if (matchedProduct) {
      graph.push({
        '@type': 'ItemPage',
        '@id': `${meta.canonical}#webpage`,
        url: meta.canonical,
        name: meta.h1 || matchedProduct.name,
        description: meta.description,
        mainEntity: { '@id': `${meta.canonical}#material` },
        breadcrumb: { '@id': `${meta.canonical}#breadcrumbs` }
      });

      // ChemicalSubstance schema — deliberately excludes Product-only fields
      // (sku, mpn, offers, review, aggregateRating, brand, material, countryOfOrigin)
      // to prevent Google Search Console "incomplete Product rich result" warnings.
      // This site is a B2B inquiry-only manufacturer; no prices, reviews or ratings exist.
      graph.push({
        '@type': 'ChemicalSubstance',
        '@id': `${meta.canonical}#material`,
        name: meta.h1 || matchedProduct.name,
        alternateName: matchedProduct.name,
        description: meta.description,
        image: [meta.image],
        chemicalComposition: 'Hydrous magnesium aluminium silicate (Attapulgite / Palygorskite)',
        iupacName: 'Attapulgite',
        inChI: 'InChI=1S/Mg5Si8O20.5H2O',
        potentialAction: { '@type': 'TradeAction', name: 'Request a Quote', target: `${BASE_URL}/contact#rfq` },
        manufacturer: { '@id': `${BASE_URL}/#org` },
        category: 'Industrial minerals > Attapulgite',
        url: meta.canonical,
        additionalProperty: [
          ...(matchedProduct.specs || []).map((s) => ({
            '@type': 'PropertyValue',
            name: s.parameter,
            value: s.result ? `${s.requirement} (Reported: ${s.result})` : s.requirement
          })),
          {
            '@type': 'PropertyValue',
            name: 'CAS Registry Number',
            value: CAS_NUMBER
          },
          {
            '@type': 'PropertyValue',
            name: 'HS Code',
            value: '2508.40.00'
          }
        ]
      });

      if (matchedProduct.faqs && matchedProduct.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${meta.canonical}#faqpage`,
          mainEntity: matchedProduct.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a
            }
          }))
        });
      }
    }
  } else if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    matchedArticle = blogArticles.find((a) => a.slug === slug) || null;
    if (matchedArticle) {
      graph.push({
        '@type': 'Article',
        '@id': `${meta.canonical}#article`,
        headline: meta.h1 || matchedArticle.title,
        description: meta.description,
        image: [meta.image],
        datePublished: parseDateToIso(matchedArticle.date),
        dateModified: '2026-11-09T08:00:00+05:30',
        author: { '@id': `${BASE_URL}/#org` },
        publisher: { '@id': `${BASE_URL}/#org` },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': meta.canonical
        }
      });
    }
  } else if (cleanPath === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faqpage`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: formatFaqAnswer(f)
        }
      }))
    });
  } else if (cleanPath === '/applications') {
    graph.push(
      {
        '@type': 'CollectionPage',
        '@id': `${meta.canonical}#page`,
        url: meta.canonical,
        name: meta.h1,
        description: meta.description
      },
      {
        '@type': 'FAQPage',
        '@id': `${meta.canonical}#faqpage`,
        mainEntity: faqs.slice(0, 4).map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: formatFaqAnswer(f)
          }
        }))
      }
    );
  } else if (cleanPath === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faqpage`,
      mainEntity: faqs.slice(0, 4).map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: formatFaqAnswer(f)
        }
      }))
    });
  } else if (cleanPath === '/products') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${meta.canonical}#catalog`,
      url: meta.canonical,
      name: meta.h1,
      description: meta.description
    });
  } else if (cleanPath === '/blog') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${meta.canonical}#blog`,
      url: meta.canonical,
      name: meta.h1,
      description: meta.description
    });
  } else if (cleanPath === '/why-us' || cleanPath === '/about') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${meta.canonical}#about`,
      url: meta.canonical,
      name: meta.h1,
      description: meta.description
    });
  } else if (cleanPath === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${meta.canonical}#contactpage`,
      url: meta.canonical,
      name: meta.h1,
      description: meta.description
    });
  } else if (cleanPath.startsWith('/videos/')) {
    const slug = cleanPath.replace('/videos/', '');
    matchedVideo = videoList.find((v) => v.slug === slug) || null;
    if (matchedVideo) {
      graph.push({
        '@type': 'VideoObject',
        '@id': `${meta.canonical}#video`,
        name: matchedVideo.title,
        description: matchedVideo.desc,
        thumbnailUrl: [
          `${BASE_URL}${matchedVideo.posterJpg}`,
          `${BASE_URL}${matchedVideo.poster}`
        ],
        uploadDate: matchedVideo.uploadDate,
        duration: matchedVideo.duration,
        contentUrl: `${BASE_URL}${matchedVideo.src}`,
        inLanguage: 'en',
        caption: matchedVideo.captionSrc ? `${BASE_URL}${matchedVideo.captionSrc}` : undefined,
        publisher: { '@id': `${BASE_URL}/#org` }
      });

      graph.push({
        '@type': 'ItemPage',
        '@id': `${meta.canonical}#webpage`,
        url: meta.canonical,
        name: meta.h1 || matchedVideo.title,
        description: meta.description,
        mainEntity: { '@id': `${meta.canonical}#video` },
        breadcrumb: { '@id': `${meta.canonical}#breadcrumbs` }
      });
    }
  } else if (cleanPath === '/videos') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${meta.canonical}#videos`,
      url: meta.canonical,
      name: meta.h1,
      description: meta.description
    });
  } else if (cleanPath === '/terms-conditions') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${meta.canonical}#webpage`,
      url: meta.canonical,
      name: meta.h1,
      description: meta.description
    });
  }

  if (cleanPath !== '/') {
    const breadcrumbs = buildBreadcrumbs(cleanPath, meta, matchedProduct, matchedArticle, matchedVideo);
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${meta.canonical}#breadcrumbs`,
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.item
      }))
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

export function buildPageJsonLdString(pathname = '/') {
  const schema = buildStructuredDataObject(pathname);
  if (!schema) return '';
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}
