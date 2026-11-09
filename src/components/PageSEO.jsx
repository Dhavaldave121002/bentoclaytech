import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { BRAND_NAME } from '../data/site.config';
import { trackPageView } from '../utils/analytics';
import { getRouteMeta, normalizePathname } from '../utils/routeMeta';
import { buildStructuredDataObject } from '../utils/schemaBuilder';

export default function PageSEO() {
  const location = useLocation();
  const params = useParams();

  useEffect(() => {
    const cleanPath = normalizePathname(location.pathname);
    const meta = getRouteMeta(cleanPath);

    let isProductPage = false;
    let currentProductInfo = null;

    if (cleanPath.startsWith('/products/')) {
      const slug = cleanPath.replace('/products/', '');
      const product = products.find((p) => p.id === slug || p.slug === slug);
      if (product) {
        isProductPage = true;
        currentProductInfo = product;
      }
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

    // Ensure legacy deprecated tags remain absent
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
      setPropMeta('product:brand', BRAND_NAME);
      setPropMeta('product:condition', 'new');
      setPropMeta('product:retailer_item_id', currentProductInfo.id);
      setPropMeta('product:category', currentProductInfo.type || 'Industrial Minerals');
    }

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (meta.robots === 'noindex, follow') {
      if (canonicalTag) canonicalTag.remove();
    } else {
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', meta.canonical);
    }

    const schemaObj = buildStructuredDataObject(cleanPath);
    let dynamicLdJsonScript = document.getElementById('dynamic-page-jsonld');
    if (!schemaObj) {
      if (dynamicLdJsonScript) dynamicLdJsonScript.remove();
    } else {
      if (!dynamicLdJsonScript) {
        dynamicLdJsonScript = document.createElement('script');
        dynamicLdJsonScript.id = 'dynamic-page-jsonld';
        dynamicLdJsonScript.type = 'application/ld+json';
        document.head.appendChild(dynamicLdJsonScript);
      }
      dynamicLdJsonScript.textContent = JSON.stringify(schemaObj);
    }

    trackPageView(cleanPath, meta.title);
  }, [location.pathname, params]);

  return null;
}
