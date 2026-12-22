import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { SavedToolsProvider } from './hooks/useSavedTools';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BottomNav } from './components/BottomNav';
import { AdNetworkManager } from './components/ads/AdNetworkManager';
import { HomePage } from './pages/HomePage';

const ToolPage = lazy(() => import('./pages/ToolPage').then((m) => ({ default: m.ToolPage })));
const AllToolsPage = lazy(() => import('./pages/AllToolsPage').then((m) => ({ default: m.AllToolsPage })));
const CategoriesIndexPage = lazy(() => import('./pages/CategoriesIndexPage').then((m) => ({ default: m.CategoriesIndexPage })));
const CountriesIndexPage = lazy(() => import('./pages/CountriesIndexPage').then((m) => ({ default: m.CountriesIndexPage })));
const SavedToolsPage = lazy(() => import('./pages/SavedToolsPage').then((m) => ({ default: m.SavedToolsPage })));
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
      <div className="h-8 w-64 rounded-2xl bg-[#CBD5E1]/60 dark:bg-[#101B5C] animate-pulse" />
      <div className="h-64 rounded-3xl bg-[#CBD5E1]/50 dark:bg-[#101B5C]/70 animate-pulse" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SavedToolsProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AdNetworkManager />
          <div className="min-h-screen flex flex-col bg-[#EEF3FF] text-[#0F172A] dark:bg-[#080E3B] dark:text-[#F8FAFF] transition-colors duration-200 relative overflow-x-clip">
            <Header />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/tools/:slug" element={<ToolPage />} />
                  <Route path="/categories" element={<CategoriesIndexPage />} />
                  <Route path="/countries" element={<CountriesIndexPage />} />
                  <Route path="/saved" element={<SavedToolsPage />} />
                  <Route path="/country/:countrySlug" element={<CountryPage />} />

                  {/* Legacy category slug redirects mapped to new 15 display categories */}
                  <Route path="/category/weather-tools" element={<Navigate to="/category/live-weather-tools" replace />} />
                  <Route path="/category/climate-tools" element={<Navigate to="/category/climate-data-tools" replace />} />
                  <Route path="/category/temperature-climate-tools" element={<Navigate to="/category/temperature-calculators" replace />} />
                  <Route path="/category/carbon-footprint-tools" element={<Navigate to="/category/environmental-calculators" replace />} />
                  <Route path="/category/energy-sustainability-tools" element={<Navigate to="/category/solar-uv-index-tools" replace />} />
                  <Route path="/category/water-environment-tools" element={<Navigate to="/category/rainfall-precipitation-tools" replace />} />
                  <Route path="/category/weather-climate-calculators" element={<Navigate to="/category/live-weather-tools" replace />} />
                  <Route path="/category/science-utilities" element={<Navigate to="/category/wind-pressure-tools" replace />} />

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
            <BottomNav />
          </div>
        </BrowserRouter>
      </SavedToolsProvider>
    </ThemeProvider>
  );
}
