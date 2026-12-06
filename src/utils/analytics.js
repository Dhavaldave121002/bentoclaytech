import { PRODUCTS } from '../data/site.config.js';

// Google Analytics 4 (gtag.js) Utility for Bento Clay Tech
export const GA_MEASUREMENT_ID = 'G-HXRECFVJ7G';

let listenersInitialized = false;
let lastTrackedPagePath = null;
const scroll75FiredPaths = new Set();

function getCurrentPath() {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname || '/';
}

function resolveProductIdentifier(target, href = '') {
  const attrProduct = target?.getAttribute?.('data-product');
  if (attrProduct) return attrProduct;

  const lowerHref = (href || '').toLowerCase();
  const matchedByPdsOrSlug = PRODUCTS.find(
    (p) =>
      (p.pdsName && lowerHref.includes(p.pdsName.toLowerCase())) ||
      (p.slug && lowerHref.includes(p.slug.toLowerCase())) ||
      (p.id && lowerHref.includes(p.id.toLowerCase()))
  );
  if (matchedByPdsOrSlug) return matchedByPdsOrSlug.slug;

  const pathname = getCurrentPath();
  if (pathname.startsWith('/products/')) {
    const slug = pathname.replace('/products/', '').split('/')[0];
    const matchedRouteProduct = PRODUCTS.find((p) => p.slug === slug || p.id === slug);
    if (matchedRouteProduct) return matchedRouteProduct.slug;
  }

  if (href) {
    const fileStem = href.split('/').pop()?.split('?')[0]?.replace(/\.pdf$/i, '');
    if (fileStem) return fileStem;
  }

  return 'general';
}

/**
 * Send a custom GA4 event safely
 */
export function trackEvent(eventName, eventParams = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      send_to: GA_MEASUREMENT_ID,
      ...eventParams
    });
  }
}

/**
 * Explicit helper for programmatic WhatsApp actions (e.g., GradeCustomizer button)
 */
export function trackWhatsAppClick(product = '', linkUrl = '') {
  const pagePath = getCurrentPath();
  const params = {
    page_path: pagePath,
    ...(product ? { product } : {}),
    ...(linkUrl ? { link_url: linkUrl } : {})
  };
  trackEvent('whatsapp_click', params);
}

/**
 * Allow PageSEO route changes to record current path for scroll_75 tracking
 */
export function resetScrollDepthForPath(pagePath) {
  if (!pagePath) return;
  scroll75FiredPaths.delete(pagePath);
}

/**
 * Send a SPA page_view to GA4 on client-side navigation (avoids duplicating initial gtag('config') page_view)
 */
export function trackPageView(pagePath, pageTitle) {
  if (typeof window === 'undefined') return;
  const cleanPath = pagePath || getCurrentPath();

  if (lastTrackedPagePath === null) {
    lastTrackedPagePath = cleanPath;
    return;
  }

  if (lastTrackedPagePath === cleanPath) return;
  lastTrackedPagePath = cleanPath;
  resetScrollDepthForPath(cleanPath);

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      send_to: GA_MEASUREMENT_ID,
      page_path: cleanPath,
      page_title: pageTitle,
      page_location: window.location.href
    });
  }
}

/**
 * Initializes global idempotent analytics listeners for:
 * - whatsapp_click
 * - phone_click
 * - email_click
 * - pds_download (with product)
 * - scroll_75 (once per route when >= 75% document height reached)
 */
export function initGlobalAnalyticsListeners() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (listenersInitialized) return;
  listenersInitialized = true;

  if (lastTrackedPagePath === null) {
    lastTrackedPagePath = getCurrentPath();
  }

  const handleGlobalClick = (e) => {
    const target = e.target?.closest?.('a, button');
    if (!target) return;

    const href = target.getAttribute('href') || '';
    const pagePath = getCurrentPath();

    // 1. WhatsApp click tracking
    if (href.includes('wa.me') || href.includes('whatsapp.com')) {
      const productAttr = target.getAttribute('data-product');
      const inferredProduct = productAttr || (pagePath.startsWith('/products/') ? resolveProductIdentifier(target, '') : '');
      trackEvent('whatsapp_click', {
        page_path: pagePath,
        link_url: href,
        ...(inferredProduct && inferredProduct !== 'general' ? { product: inferredProduct } : {})
      });
      return;
    }

    // 2. Phone Call click tracking
    if (href.toLowerCase().startsWith('tel:')) {
      trackEvent('phone_click', {
        page_path: pagePath,
        phone_number: href.replace(/^tel:/i, '')
      });
      return;
    }

    // 3. Email click tracking
    if (href.toLowerCase().startsWith('mailto:')) {
      trackEvent('email_click', {
        page_path: pagePath,
        email_address: href.replace(/^mailto:/i, '').split('?')[0]
      });
      return;
    }

    // 4. PDS / PDF Download tracking (with product)
    if (href.toLowerCase().endsWith('.pdf') || href.includes('/pds/')) {
      const product = resolveProductIdentifier(target, href);
      trackEvent('pds_download', {
        product,
        file_name: href,
        page_path: pagePath
      });
    }
  };

  let scrollTicking = false;
  const handleScrollDepth = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      scrollTicking = false;
      const currentPath = getCurrentPath();
      if (scroll75FiredPaths.has(currentPath)) return;
      if (window.scrollY <= 0) return;

      const docEl = document.documentElement;
      const docHeight = Math.max(docEl.scrollHeight || 0, document.body?.scrollHeight || 0);
      if (docHeight <= 0) return;

      const viewportBottom = window.scrollY + window.innerHeight;
      const progress = viewportBottom / docHeight;
      if (progress >= 0.75) {
        scroll75FiredPaths.add(currentPath);
        trackEvent('scroll_75', {
          page_path: currentPath,
          percent_scrolled: 75
        });
      }
    });
  };

  document.addEventListener('click', handleGlobalClick, { passive: true });
  window.addEventListener('scroll', handleScrollDepth, { passive: true });
}
