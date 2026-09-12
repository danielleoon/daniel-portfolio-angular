import { readFile, writeFile } from 'node:fs/promises';

const INDEX = 'dist/portfolio_daniel_leon/browser/index.html';
const PLACEHOLDER = '__SITE_URL__';

// Open Graph exige URLs absolutas, pero el dominio no se conoce hasta el
// deploy. Vercel expone el dominio de producción en todas las builds
// (incluidas las previews), así que la tarjeta del enlace siempre apunta a la
// URL canónica y no a la del deploy efímero. SITE_URL permite probar en local.
const host =
  process.env.SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL;

if (!host) {
  console.error(
    `[site-url] No hay dominio para sustituir ${PLACEHOLDER}. Fuera de Vercel, ` +
      'ejecuta: SITE_URL=https://tu-dominio/ npm run build:vercel',
  );
  process.exit(1);
}

// Las variables de Vercel llegan sin protocolo, y el placeholder se concatena
// con rutas relativas (`__SITE_URL__assets/...`), así que la barra final importa.
const siteUrl = `${host.startsWith('http') ? host : `https://${host}`}`.replace(/\/*$/, '/');

const html = await readFile(INDEX, 'utf8');

if (!html.includes(PLACEHOLDER)) {
  console.warn(`[site-url] index.html ya no contiene ${PLACEHOLDER}; no hay nada que sustituir.`);
  process.exit(0);
}

await writeFile(INDEX, html.replaceAll(PLACEHOLDER, siteUrl));
console.log(`[site-url] ${PLACEHOLDER} -> ${siteUrl}`);
