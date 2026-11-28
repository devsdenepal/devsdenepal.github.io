import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const identity = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/identity.json'), 'utf8')
);
const projectsData = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/projects.json'), 'utf8')
);

const baseUrl = (identity.canonicalUrl || 'https://devsdenepal.xyz').replace(/\/+$/, '');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const entries = [
  { path: '/', changefreq: 'monthly', priority: '1.0' },
  { path: '/writing', changefreq: 'monthly', priority: '0.8' },
  ...projectsData.projects.map((p) => ({
    path: `/work/${p.slug}`,
    changefreq: 'monthly',
    priority: p.featured ? '0.9' : '0.7',
  })),
];

if (fs.existsSync(path.join(rootDir, 'public/resume.pdf'))) {
  entries.push({ path: '/resume.pdf', changefreq: 'yearly', priority: '0.6' });
}

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(
    (entry) => `  <url>
    <loc>${escapeXml(`${baseUrl}${entry.path}`)}</loc>
    <changefreq>${escapeXml(entry.changefreq)}</changefreq>
    <priority>${escapeXml(entry.priority)}</priority>
  </url>`
  ),
  '</urlset>',
  '',
];

const outPath = path.join(rootDir, 'public/sitemap.xml');
fs.writeFileSync(outPath, xmlLines.join('\n'), 'utf8');
console.log(`Generated ${path.relative(rootDir, outPath)} with ${entries.length} URLs.`);
