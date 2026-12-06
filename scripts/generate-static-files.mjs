import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { SITE_CONFIG } from '../src/data/site.config.js';
import { products } from '../src/data/products.js';
import { blogArticles } from '../src/data/blogData.js';
import { videoList } from '../src/data/videoData.js';
import { faqs } from '../src/data/faqs.js';
import { CANONICAL_ROUTES, getCanonicalUrl, getRouteMeta } from '../src/utils/routeMeta.js';

const rootDir = process.cwd();
const publicDir = path.resolve(rootDir, 'public');

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getDirtyFileSet() {
  try {
    const out = execFileSync('git', ['status', '--porcelain'], { cwd: rootDir, encoding: 'utf8' });
    const set = new Set();
    for (const line of out.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const rel = line.slice(3).trim().replace(/^"|"$/g, '').replace(/\\/g, '/');
      if (rel) set.add(rel);
    }
    return set;
  } catch {
    return new Set();
  }
}

const dirtyFiles = getDirtyFileSet();

function getRouteFiles(route) {
  if (route === '/') {
    return [
      'src/pages/HomePage.jsx',
      'src/components/BentoclayHeroSlider.jsx',
      'src/components/HeroClayShowcase.jsx',
      'src/components/TeamVideoSection.jsx'
    ];
  }
  if (route === '/products') {
    return ['src/pages/ProductsPage.jsx', 'src/components/GradeComparisonTable.jsx', 'src/data/products.js'];
  }
  if (route === '/why-us') return ['src/pages/WhyUsPage.jsx'];
  if (route === '/applications') return ['src/pages/ApplicationsPage.jsx', 'src/data/industries.js'];
  if (route === '/about') return ['src/pages/AboutPage.jsx'];
  if (route === '/contact') return ['src/pages/ContactPage.jsx', 'src/components/RfqForm.jsx'];
  if (route === '/blog') return ['src/pages/BlogPage.jsx', 'src/data/blogData.js'];
  if (route === '/faq') return ['src/pages/FAQPage.jsx', 'src/data/faqs.js'];
  if (route === '/terms-conditions') return ['src/pages/TermsConditionsPage.jsx'];
  if (route === '/videos') return ['src/pages/VideoHubPage.jsx', 'src/data/videoData.js'];
  if (route.startsWith('/videos/')) {
    return ['src/pages/VideoWatchPage.jsx', 'src/data/videoData.js'];
  }
  if (route.startsWith('/products/')) {
    return ['src/pages/ProductDetailPage.jsx', 'src/components/GradeCustomizer.jsx', 'src/data/products.js'];
  }
  if (route.startsWith('/blog/')) {
    return ['src/pages/BlogDetailPage.jsx', 'src/data/blogData.js'];
  }
  return ['src/utils/routeMeta.js'];
}

function resolveLastModIso(route) {
  const files = getRouteFiles(route);
  let latestMs = 0;

  for (const rel of files) {
    const abs = path.resolve(rootDir, rel);
    if (!fs.existsSync(abs)) continue;

    if (dirtyFiles.has(rel)) {
      const mtimeMs = fs.statSync(abs).mtimeMs;
      if (mtimeMs > latestMs) latestMs = mtimeMs;
      continue;
    }

    try {
      const gitIso = execFileSync('git', ['log', '-1', '--format=%cI', '--', rel], {
        cwd: rootDir,
        encoding: 'utf8'
      }).trim();
      if (gitIso) {
        const parsed = Date.parse(gitIso);
        if (!Number.isNaN(parsed) && parsed > latestMs) {
          latestMs = parsed;
          continue;
        }
      }
    } catch {
      // Fallback to file mtime
    }

    const mtimeMs = fs.statSync(abs).mtimeMs;
    if (mtimeMs > latestMs) latestMs = mtimeMs;
  }

  const dt = latestMs > 0 ? new Date(latestMs) : new Date();
  return dt.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function getRouteImages(route) {
  const candidates = [];

  if (route === '/') {
    candidates.push({
      src: '/assets/optimized/banner-attapulgite-mines-1376.jpg',
      title: `${SITE_CONFIG.BRAND_NAME} attapulgite mineral processing and sample bowl`
    });
    for (const p of products) {
      candidates.push({ src: p.image, title: `${p.name} — ${SITE_CONFIG.BRAND_NAME}` });
    }
  } else if (route === '/products') {
    for (const p of products) {
      candidates.push({ src: p.image, title: `${p.name} — ${SITE_CONFIG.BRAND_NAME}` });
    }
  } else if (route === '/why-us') {
    candidates.push({
      src: '/assets/why-quality-lab.webp',
      title: `Attapulgite quality control and testing — ${SITE_CONFIG.BRAND_NAME}`
    });
  } else if (route === '/applications') {
    candidates.push({
      src: '/assets/applications-industries.webp',
      title: `Attapulgite industrial applications — ${SITE_CONFIG.BRAND_NAME}`
    });
  } else if (route === '/about') {
    candidates.push({
      src: '/assets/about-processing-plant.webp',
      title: `${SITE_CONFIG.BRAND_NAME} processing works in ${SITE_CONFIG.ADDRESS.short}`
    });
  } else if (route === '/contact') {
    candidates.push({
      src: '/assets/contect.webp',
      title: `Contact ${SITE_CONFIG.BRAND_NAME} for attapulgite quotation`
    });
  } else if (route === '/blog') {
    const seen = new Set();
    for (const art of blogArticles) {
      if (art.image && !seen.has(art.image)) {
        seen.add(art.image);
        candidates.push({ src: art.image, title: art.imageAlt || art.title });
      }
    }
  } else if (route.startsWith('/products/')) {
    const slug = route.replace('/products/', '');
    const prod = products.find((p) => p.slug === slug);
    if (prod && prod.image) {
      candidates.push({ src: prod.image, title: `${prod.name} — ${SITE_CONFIG.BRAND_NAME}` });
    }
  } else if (route === '/videos') {
    candidates.push({
      src: '/videos/video2-poster.jpg',
      title: `Attapulgite mining and processing operations video — ${SITE_CONFIG.BRAND_NAME}`
    });
  } else if (route.startsWith('/videos/')) {
    const slug = route.replace('/videos/', '');
    const vid = videoList.find((v) => v.slug === slug);
    if (vid && vid.posterJpg) {
      candidates.push({ src: vid.posterJpg, title: `${vid.title} — ${SITE_CONFIG.BRAND_NAME}` });
    }
  } else if (route.startsWith('/blog/')) {
    const slug = route.replace('/blog/', '');
    const art = blogArticles.find((a) => a.slug === slug);
    if (art && art.image) {
      candidates.push({ src: art.image, title: art.imageAlt || art.title });
    }
  }

  // Keep only images that physically exist in public/assets
  const verified = [];
  const seenUrls = new Set();
  for (const item of candidates) {
    const cleanRel = item.src.replace(/^\/+/, '');
    const abs = path.resolve(publicDir, cleanRel);
    if (!fs.existsSync(abs)) continue;
    const loc = `${SITE_CONFIG.BASE_URL}${encodeURI(item.src)}`;
    if (seenUrls.has(loc)) continue;
    seenUrls.add(loc);
    verified.push({ loc, title: item.title });
  }
  return verified;
}

function buildSitemapXml() {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
    '        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">'
  ];

  for (const route of CANONICAL_ROUTES) {
    const loc = getCanonicalUrl(route);
    const lastmod = resolveLastModIso(route);
    const images = getRouteImages(route);

    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(loc)}</loc>`);
    lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
    for (const img of images) {
      lines.push('    <image:image>');
      lines.push(`      <image:loc>${escapeXml(img.loc)}</image:loc>`);
      lines.push(`      <image:title>${escapeXml(img.title)}</image:title>`);
      lines.push('    </image:image>');
    }

    if (route.startsWith('/videos/')) {
      const slug = route.replace('/videos/', '');
      const vid = videoList.find((v) => v.slug === slug);
      if (vid) {
        lines.push('    <video:video>');
        lines.push(`      <video:thumbnail_loc>${escapeXml(SITE_CONFIG.BASE_URL + vid.posterJpg)}</video:thumbnail_loc>`);
        lines.push(`      <video:title>${escapeXml(vid.title)}</video:title>`);
        lines.push(`      <video:description>${escapeXml(vid.desc)}</video:description>`);
        lines.push(`      <video:content_loc>${escapeXml(SITE_CONFIG.BASE_URL + vid.src)}</video:content_loc>`);
        lines.push(`      <video:duration>${vid.durationSec}</video:duration>`);
        lines.push(`      <video:publication_date>${vid.uploadDate}</video:publication_date>`);
        lines.push('      <video:family_friendly>yes</video:family_friendly>');
        lines.push('      <video:requires_subscription>no</video:requires_subscription>');
        lines.push('    </video:video>');
      }
    }

    lines.push('  </url>');
  }

  lines.push('</urlset>');
  return `${lines.join('\n')}\n`;
}

function formatSpecLine(row) {
  return row.result
    ? `${row.parameter}: ${row.requirement} (PDS reported: ${row.result})`
    : `${row.parameter}: ${row.requirement}`;
}

function buildLlmsTxt() {
  const lines = [
    `# ${SITE_CONFIG.BRAND_NAME} — Factual Company & Product Summary`,
    `> ${SITE_CONFIG.BRAND_NAME} (${SITE_CONFIG.LEGAL_NAME}) manufactures and supplies attapulgite (palygorskite) powder and granule grades from ${SITE_CONFIG.ADDRESS.full}.`,
    '',
    '## Company Facts',
    `- Brand Name: ${SITE_CONFIG.BRAND_NAME}`,
    `- Legal Entity: ${SITE_CONFIG.LEGAL_NAME}`,
    `- Known Name Variants: ${SITE_CONFIG.ALT_NAMES.join(', ')}`,
    `- Plant Location: ${SITE_CONFIG.ADDRESS.full}`,
    `- Website: ${SITE_CONFIG.BASE_URL}/`,
    `- Phone / WhatsApp: ${SITE_CONFIG.PHONE_E164} (${SITE_CONFIG.WHATSAPP_URL})`,
    `- Email: ${SITE_CONFIG.EMAIL} / ${SITE_CONFIG.SECONDARY_EMAIL}`,
    `- Mineral Identification: ${SITE_CONFIG.CHEMICAL_NAME}, CAS ${SITE_CONFIG.CAS_NUMBER}, HS Code ${SITE_CONFIG.HS_CODE}`,
    `- Chemical Formula: ${SITE_CONFIG.CHEMICAL_FORMULA}`,
    `- Ports & MOQ: ${SITE_CONFIG.PORTS_NOTE} MOQ and pallet configuration are confirmed per enquiry.`,
    '',
    '## Product Portfolio'
  ];

  SITE_CONFIG.PRODUCTS.forEach((p, idx) => {
    const fullProd = products.find((item) => item.id === p.id);
    const keySpecs = (fullProd?.specs || p.specs || [])
      .slice(0, 4)
      .map(formatSpecLine)
      .join('; ');

    lines.push('');
    lines.push(`### ${idx + 1}. ${p.name}`);
    lines.push(`- Product page: [${p.name}](${p.url})`);
    lines.push(`- Data sheet: [Download PDF](${p.pdsUrl})`);
    lines.push(`- Summary: ${fullProd?.desc || ''}`);
    lines.push(`- Key Specifications: ${keySpecs}`);
    if (p.id === 'api-13a') {
      lines.push(
        '- Specification Note: Manufactured to meet API Specification 13A, Section 12 requirements. Tested per API RP 13B-1. Does not imply an API Monogram license. API 13A specifies max 16.0% moisture while PDS specifies max 10.0%; batch moisture is confirmed on lot COA.'
      );
    }
    lines.push(`- Packaging & Terms: ${p.packaging} MOQ: ${p.moq} ${p.incoterms}`);
  });

  lines.push('');
  lines.push('## Key Pages');
  for (const route of CANONICAL_ROUTES) {
    if (route.startsWith('/products/') || route.startsWith('/blog/') || route.startsWith('/videos/')) continue;
    const meta = getRouteMeta(route);
    lines.push(`- [${meta.h1}](${getCanonicalUrl(route)})`);
  }

  lines.push('');
  lines.push('## Product Pages');
  for (const product of products) {
    lines.push(`- [${product.name}](${getCanonicalUrl(`/products/${product.slug}`)})`);
  }

  lines.push('');
  lines.push('## Additional Resources');
  lines.push(`- [Complete factual reference](${SITE_CONFIG.BASE_URL}/llms-full.txt)`);
  lines.push(`- [Homepage in Markdown](${SITE_CONFIG.BASE_URL}/homepage.md)`);

  lines.push('');
  return `${lines.join('\n')}`;
}

function buildLlmsFullTxt() {
  const lines = [
    `# ${SITE_CONFIG.BRAND_NAME} — Complete Factual Reference (llms-full.txt)`,
    `> Source-of-truth technical reference for ${SITE_CONFIG.BRAND_NAME} (${SITE_CONFIG.LEGAL_NAME}), attapulgite (palygorskite) mineral manufacturer in ${SITE_CONFIG.ADDRESS.full}.`,
    '',
    '## 1. Corporate Identity & Logistics',
    `- Public Brand Name: ${SITE_CONFIG.BRAND_NAME}`,
    `- Legal Entity: ${SITE_CONFIG.LEGAL_NAME}`,
    `- Alternate Entity Strings: ${SITE_CONFIG.ALT_NAMES.join(', ')}`,
    `- Processing Location: ${SITE_CONFIG.ADDRESS.full}`,
    `- Website URL: ${SITE_CONFIG.BASE_URL}/`,
    `- Phone / WhatsApp: ${SITE_CONFIG.PHONE_E164} (${SITE_CONFIG.WHATSAPP_URL})`,
    `- Email Contacts: ${SITE_CONFIG.EMAIL}, ${SITE_CONFIG.SECONDARY_EMAIL}`,
    `- Social Profiles: ${SITE_CONFIG.SOCIALS.linkedinUrl}, ${SITE_CONFIG.SOCIALS.twitterUrl}`,
    `- Ports Supported: ${SITE_CONFIG.PORTS.join(', ')} — ${SITE_CONFIG.PORTS_NOTE}`,
    '- Domestic & International Dispatch: Domestic truckload deliveries and containerized FCL export shipments arranged upon quotation and order scheduling.',
    '',
    '## 2. Mineral Chemistry & Standards',
    `- Mineral Name: ${SITE_CONFIG.CHEMICAL_NAME}`,
    `- CAS Registry Number: ${SITE_CONFIG.CAS_NUMBER}`,
    `- Harmonized System (HS) Code: ${SITE_CONFIG.HS_CODE}`,
    `- Chemical Formula: ${SITE_CONFIG.CHEMICAL_FORMULA}`,
    '- Drilling Grade Statement: API 13A Section 12 covers drilling-grade attapulgite for saltwater-based muds (whereas Section 9 covers sodium bentonite). Bento Clay Tech API 13A Section 12 Attapulgite Powder: Manufactured to meet API Specification 13A, Section 12 requirements. Tested per API RP 13B-1 on composite daily production samples. Does not imply an API Monogram license.',
    '',
    '## 3. Complete Product Specifications'
  ];

  products.forEach((p, idx) => {
    lines.push('');
    lines.push(`### ${idx + 1}. ${p.h1}`);
    lines.push(`- Product Name: ${p.name} (${p.shortName})`);
    lines.push(`- Canonical URL: ${SITE_CONFIG.BASE_URL}/products/${p.slug}`);
    lines.push(`- Technical Data Sheet PDF: ${SITE_CONFIG.BASE_URL}/pds/${p.pdsName}`);
    lines.push(`- Related Technical Article: ${SITE_CONFIG.BASE_URL}/blog/${p.blogSlug}`);
    lines.push(`- Summary: ${p.inShort}`);
    lines.push('- Specification Table:');
    for (const row of p.specs) {
      lines.push(`  - ${formatSpecLine(row)}`);
    }
    lines.push(`- Specification Note: ${p.specNote}`);
    lines.push(`- Applications: ${p.apps.join('; ')}`);
    lines.push(`- Packaging: ${p.packagingDetails?.packing || p.packing}`);
    lines.push(`- MOQ & Lead Time: ${p.packagingDetails?.moq} Lead time: ${p.packagingDetails?.leadTime}`);
    lines.push(`- Ports & Incoterms: ${p.packagingDetails?.ports} Terms: ${p.packagingDetails?.incoterms}`);
  });

  lines.push('');
  lines.push('## 4. Technical Guides & Articles');
  for (const art of blogArticles) {
    lines.push(`- ${art.title} (${art.date}): ${SITE_CONFIG.BASE_URL}/blog/${art.slug}`);
  }

  lines.push('');
  lines.push('## 5. Operations & Processing Videos');
  for (const v of videoList) {
    lines.push(`- ${v.stage}: ${v.title} (${v.durationFormatted}): ${SITE_CONFIG.BASE_URL}/videos/${v.slug}`);
  }

  lines.push('');
  lines.push('## 6. Frequently Asked Questions');
  faqs.forEach((item, idx) => {
    const answerText = item.points && item.points.length > 0
      ? `${item.summary} ${item.points.map((pt) => `${pt.title}: ${pt.desc}`).join('; ')}`
      : item.summary;
    lines.push(`- Q${idx + 1}: ${item.question}`);
    lines.push(`  A: ${answerText}`);
  });

  lines.push('');
  return `${lines.join('\n')}`;
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), buildSitemapXml(), 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms.txt'), buildLlmsTxt(), 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), buildLlmsFullTxt(), 'utf8');

console.log(`✓ Generated sitemap.xml (${CANONICAL_ROUTES.length} URLs), llms.txt, and llms-full.txt in public/`);
