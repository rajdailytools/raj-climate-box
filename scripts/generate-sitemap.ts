import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSitemapXml, getIndexableSitemapEntries } from '../src/seo/siteRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

function resolveDynamicLastmod(routePath: string, fallbackDate: string): string {
  // Derive real file mtime for core pages so lastmod updates automatically when source content changes
  const fileMap: Record<string, string> = {
    '/': 'src/pages/HomePage.tsx',
    '/all-tools': 'src/pages/AllToolsPage.tsx',
    '/categories': 'src/pages/CategoriesIndexPage.tsx',
    '/guides': 'src/pages/GuidesPage.tsx',
    '/climate-insights': 'src/pages/ClimateInsightsPage.tsx',
    '/sitemap': 'src/pages/HtmlSitemapPage.tsx',
    '/about': 'src/pages/AboutPage.tsx',
    '/about-founder': 'src/pages/AboutFounderPage.tsx',
    '/contact': 'src/pages/ContactPage.tsx',
    '/privacy-policy': 'src/pages/LegalPages.tsx',
    '/terms-and-conditions': 'src/pages/LegalPages.tsx',
    '/disclaimer': 'src/pages/LegalPages.tsx',
  };

  let targetRel = fileMap[routePath];
  if (!targetRel && routePath.startsWith('/tools/')) targetRel = 'src/tools/toolsCatalog.ts';
  if (!targetRel && routePath.startsWith('/category/')) targetRel = 'src/data/displayCategories.ts';
  if (!targetRel && routePath.startsWith('/guides/')) targetRel = 'src/data/guides.ts';

  if (targetRel) {
    const absPath = path.join(projectRoot, targetRel);
    if (fs.existsSync(absPath)) {
      const stat = fs.statSync(absPath);
      return stat.mtime.toISOString().slice(0, 10);
    }
  }
  return fallbackDate;
}

function generate() {
  const entries = getIndexableSitemapEntries().map((entry) => ({
    ...entry,
    lastmod: resolveDynamicLastmod(entry.path, entry.lastmod),
  }));

  const xml = buildSitemapXml(entries);
  const publicDir = path.join(projectRoot, 'public');
  fs.mkdirSync(publicDir, { recursive: true });

  const publicOut = path.join(publicDir, 'sitemap.xml');
  fs.writeFileSync(publicOut, xml, 'utf-8');

  // If dist already exists, mirror to dist/sitemap.xml too
  const distDir = path.join(projectRoot, 'dist');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf-8');
  }

  console.log(`[sitemap] Generated ${publicOut} with ${entries.length} canonical URLs.`);
}

generate();
