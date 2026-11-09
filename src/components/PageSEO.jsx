import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { blogArticles } from '../data/blogData';
import { faqs } from '../data/faqs';
import { trackPageView } from '../utils/analytics';
import { BASE_URL, getRouteMeta, normalizePathname } from '../utils/routeMeta';

export default function PageSEO() {
  const location = useLocation();
  const params = useParams();

  useEffect(() => {
    const cleanPath = normalizePathname(location.pathname);
    const meta = getRouteMeta(cleanPath);
    let structuredDataGraph = [];
    let breadcrumbs = [{ name: 'Home', url: `${BASE_URL}/` }];

    const baseOrg = {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': `${BASE_URL}/#organization`,
      name: 'Bentoclay Tech',
      legalName: 'Bento Clay Tech',
      alternateName: ['Bento Clay Tech', 'Bentoclay', 'Bentoclaytech', 'Bentoclay Claytech'],
      url: `${BASE_URL}/`,
      logo: `${BASE_URL}/assets/bentoclay-logo.png`,
      image: `${BASE_URL}/assets/product-range.webp`,
      description: 'Bentoclay Tech manufactures attapulgite clay products in Kardej, Bhavnagar, Gujarat, India, including drilling, paint, foundry, agro and absorbent grades.',
      telephone: '+91-7435818628',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bhavnagar',
        addressRegion: 'Gujarat',
        addressCountry: 'IN'
      }
    };

    const speakableSchema = {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.aeo-answer-block', '.product-hero-desc', '.overview-text', '.faq-summary']
    };

    let isProductPage = false;
    let currentProductInfo = null;

    if (cleanPath.startsWith('/products/')) {
      const slug = cleanPath.replace('/products/', '');
      const product = products.find((p) => p.id === slug || p.slug === slug);
      if (product) {
        isProductPage = true;
        currentProductInfo = product;

        breadcrumbs.push(
          { name: 'Products', url: `${BASE_URL}/products` },
          { name: meta.h1 || product.name, url: meta.canonical }
        );

        const productSchema = {
          '@type': 'Product',
          '@id': `${meta.canonical}#product`,
          name: meta.h1 || product.name,
          alternateName: product.shortName,
          description: meta.description,
          image: [meta.image],
          brand: { '@type': 'Brand', name: 'Bentoclay Tech' },
          manufacturer: { '@id': `${BASE_URL}/#organization` },
          category: 'Industrial minerals > Attapulgite',
          url: meta.canonical,
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'CAS Registry Number', value: '12174-11-7' },
            { '@type': 'PropertyValue', name: 'HS Code', value: '2508.40.00' },
            ...(product.specs ? product.specs.map((s) => ({
              '@type': 'PropertyValue',
              name: s.parameter,
              value: s.requirement
            })) : [])
          ]
        };

        structuredDataGraph.push(baseOrg, productSchema);
      }
    } else if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.replace('/blog/', '');
      const article = blogArticles.find((a) => a.slug === slug);
      if (article) {
        breadcrumbs.push(
          { name: 'Blog', url: `${BASE_URL}/blog` },
          { name: meta.h1 || article.title, url: meta.canonical }
        );

        structuredDataGraph.push(baseOrg, {
          '@type': 'Article',
          '@id': `${meta.canonical}#article`,
          headline: meta.h1 || article.title,
          description: meta.description,
          image: meta.image,
          datePublished: '2026-08-01T08:00:00+05:30',
          dateModified: '2026-11-09T12:00:00+05:30',
          author: { '@id': `${BASE_URL}/#organization` },
          publisher: { '@id': `${BASE_URL}/#organization` },
          mainEntityOfPage: { '@type': 'WebPage', '@id': meta.canonical }
        });
      }
    } else if (cleanPath === '/products') {
      breadcrumbs.push({ name: 'Products', url: meta.canonical });
      structuredDataGraph.push(baseOrg, {
        '@type': 'CollectionPage',
        '@id': `${meta.canonical}#catalog`,
        name: meta.h1,
        description: meta.description
      });
    } else if (cleanPath === '/faq') {
      breadcrumbs.push({ name: 'FAQ', url: meta.canonical });
      structuredDataGraph.push(baseOrg, {
        '@type': 'FAQPage',
        '@id': `${meta.canonical}#faqpage`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${f.summary} ${f.points ? f.points.map((p) => `${p.title}: ${p.desc}`).join('; ') : ''}`
          }
        }))
      });
    } else if (cleanPath === '/applications') {
      breadcrumbs.push({ name: 'Applications', url: meta.canonical });
      structuredDataGraph.push(baseOrg, {
        '@type': 'CollectionPage',
        '@id': `${meta.canonical}#page`,
        name: meta.h1,
        description: meta.description
      });
    } else if (cleanPath === '/why-us' || cleanPath === '/about') {
      breadcrumbs.push({ name: cleanPath === '/why-us' ? 'Why Us' : 'About', url: meta.canonical });
      structuredDataGraph.push(baseOrg, {
        '@type': 'AboutPage',
        '@id': `${meta.canonical}#about`,
        name: meta.h1,
        description: meta.description,
        speakable: speakableSchema
      });
    } else if (cleanPath === '/contact') {
      breadcrumbs.push({ name: 'Contact', url: meta.canonical });
      structuredDataGraph.push(baseOrg, {
        '@type': 'ContactPage',
        '@id': `${meta.canonical}#contactpage`,
        name: meta.h1,
        description: meta.description
      });
    } else if (cleanPath === '/') {
      structuredDataGraph.push(baseOrg, {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: `${BASE_URL}/`,
        name: 'Bentoclay Tech',
        publisher: { '@id': `${BASE_URL}/#organization` }
      });
    }

    if (cleanPath !== '/' && meta.robots !== 'noindex, follow') {
      structuredDataGraph.push({
        '@type': 'BreadcrumbList',
        '@id': `${meta.canonical}#breadcrumbs`,
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.url
        }))
      });
    }

    document.title = meta.title;

    const setNamedMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    const setPropMeta = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    // Ensure removed legacy tags stay gone
    ['keywords', 'geo.region', 'geo.placename', 'geo.position', 'ICBM'].forEach((deprecatedName) => {
      const el = document.querySelector(`meta[name="${deprecatedName}"]`);
      if (el) el.remove();
    });

    setNamedMeta('description', meta.description);
    setNamedMeta('robots', meta.robots || 'index, follow, max-image-preview:large');
    setNamedMeta('twitter:title', meta.title);
    setNamedMeta('twitter:description', meta.description);
    if (meta.image) setNamedMeta('twitter:image', meta.image);

    setPropMeta('og:type', meta.type || 'website');
    setPropMeta('og:url', meta.canonical);
    setPropMeta('og:title', meta.title);
    setPropMeta('og:description', meta.description);
    if (meta.image) setPropMeta('og:image', meta.image);

    if (isProductPage && currentProductInfo) {
      setPropMeta('product:brand', 'Bentoclay Tech');
      setPropMeta('product:condition', 'new');
      setPropMeta('product:retailer_item_id', currentProductInfo.id);
      setPropMeta('product:category', currentProductInfo.type || 'Industrial Minerals');
    }

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', meta.canonical);

    let dynamicLdJsonScript = document.getElementById('dynamic-page-jsonld');
    if (!dynamicLdJsonScript) {
      dynamicLdJsonScript = document.createElement('script');
      dynamicLdJsonScript.id = 'dynamic-page-jsonld';
      dynamicLdJsonScript.type = 'application/ld+json';
      document.head.appendChild(dynamicLdJsonScript);
    }
    dynamicLdJsonScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': structuredDataGraph
    });

    trackPageView(cleanPath, meta.title);
  }, [location.pathname, params]);

  return null;
}
