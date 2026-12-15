import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Ensures /sitemap.xml and /robots.txt always serve with exact Content-Type
      // in dev and preview servers without falling through to SPA index.html.
      {
        name: 'rajclimatebox-seo-files',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const urlPath = req.url?.split('?')[0];
            if (urlPath === '/sitemap.xml') {
              const sitemapFile = path.resolve(__dirname, 'public/sitemap.xml');
              if (fs.existsSync(sitemapFile)) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/xml; charset=utf-8');
                res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
                res.end(fs.readFileSync(sitemapFile, 'utf-8'));
                return;
              }
            }
            if (urlPath === '/robots.txt') {
              const robotsFile = path.resolve(__dirname, 'public/robots.txt');
              if (fs.existsSync(robotsFile)) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                res.end(fs.readFileSync(robotsFile, 'utf-8'));
                return;
              }
            }
            next();
          });
        },
        configurePreviewServer(server) {
          server.middlewares.use((req, res, next) => {
            const urlPath = req.url?.split('?')[0];
            if (urlPath === '/sitemap.xml') {
              const sitemapFile = path.resolve(__dirname, 'dist/sitemap.xml');
              if (fs.existsSync(sitemapFile)) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/xml; charset=utf-8');
                res.end(fs.readFileSync(sitemapFile, 'utf-8'));
                return;
              }
            }
            if (urlPath === '/robots.txt') {
              const robotsFile = path.resolve(__dirname, 'dist/robots.txt');
              if (fs.existsSync(robotsFile)) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                res.end(fs.readFileSync(robotsFile, 'utf-8'));
                return;
              }
            }
            next();
          });
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
