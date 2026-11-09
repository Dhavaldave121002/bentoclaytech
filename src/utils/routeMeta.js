import { products } from '../data/products.js';
import { blogArticles } from '../data/blogData.js';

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
  ...products.map((p) => `/products/${p.slug}`),
  ...blogArticles.map((a) => `/blog/${a.slug}`)
];

const STATIC_PAGE_META = {
  '/': {
    title: 'Bento Clay Tech | API 13A Attapulgite Powder Manufacturer India',
    description: 'Bento Clay Tech: API 13A Section 12 attapulgite, salt gel and 325 mesh powder manufacturer and exporter from Bhavnagar, Gujarat. Export via Mundra Port.',
    type: 'website'
  },
  '/products': {
    title: 'Attapulgite Products & Grades | Bento Clay Tech',
    description: 'Explore Bento Clay Tech attapulgite powder and granule grades for drilling, coatings, foundry, agriculture and absorbent applications.',
    type: 'website'
  },
  '/why-us': {
    title: 'Attapulgite Manufacturing | Bento Clay Tech',
    description: 'Learn about Bento Clay Tech, its attapulgite products and manufacturing base in Bhavnagar, Gujarat, India.',
    type: 'website'
  },
  '/applications': {
    title: 'Attapulgite Applications | Bento Clay Tech',
    description: 'Explore attapulgite uses in drilling fluids, coatings, foundry products, agriculture and absorbent applications.',
    type: 'website'
  },
  '/about': {
    title: 'About Bento Clay Tech | Attapulgite Manufacturer',
    description: 'Bento Clay Tech manufactures attapulgite clay products in Bhavnagar, Gujarat, India, for industrial and drilling applications.',
    type: 'website'
  },
  '/contact': {
    title: 'Contact & Product Enquiries | Bento Clay Tech',
    description: 'Contact Bento Clay Tech in Bhavnagar, India for attapulgite product specifications, available grades, packaging details and export quotations.',
    type: 'website'
  },
  '/blog': {
    title: 'Attapulgite Articles & Guides | Bento Clay Tech',
    description: 'Read Bento Clay Tech articles about attapulgite grades, drilling applications, coatings, foundry uses and industrial minerals.',
    type: 'website'
  },
  '/faq': {
    title: 'Attapulgite FAQs & Product Specifications | Bento Clay Tech',
    description: 'Answers to common questions about attapulgite product grades, published specifications, applications and packaging.',
    type: 'website'
  },
  '/terms-conditions': {
    title: 'Terms & Conditions | Bento Clay Tech',
    description: 'Review Bento Clay Tech terms and conditions for product enquiries, orders, supply and related services.',
    type: 'website'
  },
  '/404': {
    title: 'Page Not Found (404) | Bentoclay Tech',
    description: 'The requested page could not be found. Browse Bentoclay Tech attapulgite mineral grades or request a quote.',
    type: 'website',
    robots: 'noindex, follow'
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
  if (STATIC_PAGE_META[clean]) {
    return {
      ...STATIC_PAGE_META[clean],
      canonical: getCanonicalUrl(clean),
      image: `${BASE_URL}/assets/product-range.webp`,
      robots: STATIC_PAGE_META[clean].robots || 'index, follow, max-image-preview:large'
    };
  }

  if (clean.startsWith('/products/')) {
    const slug = clean.replace('/products/', '');
    const product = products.find((p) => p.slug === slug || p.id === slug);
    if (product) {
      return {
        title: `${product.name} | Bento Clay Tech`,
        description: product.inShort ? product.inShort.slice(0, 158) : product.desc,
        type: 'product',
        canonical: getCanonicalUrl(`/products/${product.slug}`),
        image: product.image ? `${BASE_URL}${product.image.split('?')[0]}` : `${BASE_URL}/assets/product-range.webp`,
        robots: 'index, follow, max-image-preview:large'
      };
    }
  }

  if (clean.startsWith('/blog/')) {
    const slug = clean.replace('/blog/', '');
    const article = blogArticles.find((a) => a.slug === slug);
    if (article) {
      return {
        title: `${article.title.slice(0, 52)} | Bentoclay Tech`,
        description: article.excerpt || `${article.title} technical article from Bentoclay Tech.`,
        type: 'article',
        canonical: getCanonicalUrl(`/blog/${article.slug}`),
        image: article.image ? `${BASE_URL}${article.image.split('?')[0]}` : `${BASE_URL}/assets/product-range.webp`,
        robots: 'index, follow, max-image-preview:large'
      };
    }
  }

  return {
    ...STATIC_PAGE_META['/404'],
    canonical: getCanonicalUrl(clean),
    image: `${BASE_URL}/assets/product-range.webp`,
    robots: 'noindex, follow'
  };
}
