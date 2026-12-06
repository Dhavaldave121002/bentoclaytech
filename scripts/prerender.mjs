import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrOutDir = path.resolve(rootDir, '.ssr-tmp');

function escapeHtmlAttr(val = '') {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(val = '') {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectHeadAndApp(template, { appHtml, meta, urlPath, jsonLd }) {
  let html = template;

  // Replace root markup and strip crawler-redundant <noscript> block once pre-rendered
  html = html.replace(/<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`);
  html = html.replace(/<!-- Fallback for Crawlers Without JavaScript -->[\s\S]*?<\/noscript>\s*/i, '');

  // Replace server-rendered JSON-LD placeholder
  const jsonLdScript = jsonLd
    ? `<script id="dynamic-page-jsonld" type="application/ld+json">${jsonLd}</script>`
    : '';
  html = html.replace(/<!--PAGE_JSONLD-->/, jsonLdScript);

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(meta.title)}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  // Replace canonical
  if (urlPath === '/404') {
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, '');
  } else {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(meta.canonical)}" />`
    );
  }

  // Replace robots
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots || 'index, follow, max-image-preview:large')}" />`
  );

  // Replace Open Graph tags
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.type || 'website')}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(meta.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  if (meta.image) {
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtmlAttr(meta.image)}" />`
    );
  }

  // Replace Twitter tags
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  if (meta.image) {
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtmlAttr(meta.image)}" />`
    );
  }

  return html;
}

async function run() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html missing. Run `vite build` before pre-rendering.');
  }

  const template = fs.readFileSync(indexHtmlPath, 'utf8');

  if (fs.existsSync(ssrOutDir)) {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }

  await build({
    plugins: [react()],
    logLevel: 'silent',
    build: {
      ssr: path.resolve(rootDir, 'src/entry-server.jsx'),
      outDir: ssrOutDir,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: 'entry-server.mjs',
          format: 'es'
        }
      }
    }
  });

  const ssrEntryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href;
  const { render } = await import(ssrEntryUrl);
  const { CANONICAL_ROUTES, getRouteMeta } = await import(
    pathToFileURL(path.resolve(rootDir, 'src/utils/routeMeta.js')).href
  );
  const { buildPageJsonLdString } = await import(
    pathToFileURL(path.resolve(rootDir, 'src/utils/schemaBuilder.js')).href
  );

  const routesToRender = [...CANONICAL_ROUTES, '/404'];
  let count = 0;

  for (const urlPath of routesToRender) {
    const appHtml = render(urlPath);
    const meta = getRouteMeta(urlPath);
    const jsonLd = urlPath === '/404' ? '' : buildPageJsonLdString(urlPath);
    const fullHtml = injectHeadAndApp(template, { appHtml, meta, urlPath, jsonLd });

    let outFile;
    if (urlPath === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (urlPath === '/404') {
      outFile = path.join(distDir, '404.html');
    } else {
      const cleanRel = urlPath.replace(/^\/+/, '');
      outFile = path.join(distDir, `${cleanRel}.html`);
    }

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, fullHtml, 'utf8');
    count += 1;
  }

  // Cleanup legacy public/products directory inside dist if present and remove SSR temp build
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  console.log(`✓ Pre-rendered ${count} routes (${CANONICAL_ROUTES.length} canonical pages + 404.html) into dist/`);
}

run().catch((err) => {
  if (fs.existsSync(ssrOutDir)) {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
  console.error('Pre-render failed:', err);
  process.exit(1);
});
