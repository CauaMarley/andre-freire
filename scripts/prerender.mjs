// Build-time pre-render: turns every page into real HTML (with its own title and description)
// so Google and AI search tools can read the content without running JavaScript.
// Safe by design: if anything fails, the normal site build is kept and the deploy continues.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function setTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html.replace('</head>', `    ${replacement}\n  </head>`);
}

function applyHead(template, meta) {
  const t = escapeHtml(meta.title);
  const d = escapeHtml(meta.description);
  const c = escapeHtml(meta.canonicalUrl);
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`);
  html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${c}" />`);
  html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`);
  html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`);
  html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${c}" />`);
  html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}" />`);
  html = setTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${d}" />`);
  if (meta.index === false) {
    html = setTag(html, /<meta name="robots"[^>]*>/, `<meta name="robots" content="noindex, follow" />`);
  }
  return html;
}

function withTimeout(promise, ms, label) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`timeout rendering ${label}`)), ms)),
  ]);
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.warn('[prerender] dist/index.html not found, skipping.');
    return;
  }
  const template = fs.readFileSync(templatePath, 'utf8');

  const {build} = await import('vite');
  await build({
    logLevel: 'warn',
    build: {ssr: 'src/entry-server.tsx', outDir: 'dist-ssr', emptyOutDir: true, copyPublicDir: false},
  });

  const entry = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
  const {ROUTE_META, getRouteMeta} = entry;
  if (!ROUTE_META || !getRouteMeta) throw new Error('route meta not exported from entry-server');

  let ok = 0;
  for (const route of Object.keys(ROUTE_META)) {
    try {
      const appHtml = await withTimeout(entry.render(route), 20000, route);
      if (!appHtml || appHtml.length < 200) throw new Error('empty render');
      const page = applyHead(template, getRouteMeta(route)).replace(
        '<div id="root"></div>',
        `<div id="root">${appHtml}</div>`
      );
      const file = route === '/' ? 'index.html' : `${route.replace(/^\//, '')}.html`;
      fs.writeFileSync(path.join(distDir, file), page);
      ok++;
    } catch (err) {
      console.warn(`[prerender] skipped ${route}: ${err && err.message}`);
    }
  }
  console.log(`[prerender] ${ok}/${Object.keys(ROUTE_META).length} pages pre-rendered.`);
}

try {
  await main();
} catch (err) {
  console.warn('[prerender] failed, keeping the normal build:', err && err.message);
} finally {
  fs.rmSync(ssrDir, {recursive: true, force: true});
}
