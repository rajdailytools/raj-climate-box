import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdNetworkManager } from './components/ads/AdNetworkManager';
import { HomePage } from './pages/HomePage';

const ToolPage = lazy(() => import('./pages/ToolPage').then((m) => ({ default: m.ToolPage })));
const AllToolsPage = lazy(() => import('./pages/AllToolsPage').then((m) => ({ default: m.AllToolsPage })));
const ClimateInsightsPage = lazy(() => import('./pages/ClimateInsightsPage').then((m) => ({ default: m.ClimateInsightsPage })));
const CategoryPage = lazy(() => import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const CountryPage = lazy(() => import('./pages/CountryPage').then((m) => ({ default: m.CountryPage })));
const HtmlSitemapPage = lazy(() => import('./pages/HtmlSitemapPage').then((m) => ({ default: m.HtmlSitemapPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.TermsPage })));
const DisclaimerPage = lazy(() => import('./pages/LegalPages').then((m) => ({ default: m.DisclaimerPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function PageLoader() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6" aria-busy="true">
      <div className="h-8 w-64 rounded-lg bg-[#E3F0E8] dark:bg-[#173227] animate-pulse" />
      <div className="h-64 rounded-2xl bg-[#E3F0E8] dark:bg-[#173227] animate-pulse" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AdNetworkManager />
        <div className="min-h-screen flex flex-col bg-[#F3FAF6] text-[#163326] dark:bg-[#0B1712] dark:text-[#E8F4ED] transition-colors duration-200">
          <Header />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/tools/:slug" element={<ToolPage />} />
                <Route path="/country/:countrySlug" element={<CountryPage />} />

                {/* Legacy category slug redirects so old bookmarks keep working */}
                <Route path="/category/weather-tools" element={<Navigate to="/category/weather-climate-calculators" replace />} />
                <Route path="/category/climate-tools" element={<Navigate to="/category/temperature-climate-tools" replace />} />
                <Route path="/category/environmental-calculators" element={<Navigate to="/category/carbon-footprint-tools" replace />} />
                <Route path="/category/science-utilities" element={<Navigate to="/category/weather-climate-calculators" replace />} />

                <Route path="/category/:categorySlug" element={<CategoryPage />} />
                <Route path="/sitemap" element={<HtmlSitemapPage />} />
                <Route path="/all-tools" element={<AllToolsPage />} />
                <Route path="/climate-insights" element={<ClimateInsightsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/disclaimer" element={<DisclaimerPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
