import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Bell,
  Bookmark,
  CalendarDays,
  CloudSun,
  Globe2,
  Heart,
  LayoutGrid,
  Leaf,
  MapPin,
  Menu,
  Moon,
  Search,
  ShieldAlert,
  Sun,
  TrendingUp,
  Wrench,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchModal } from './SearchModal';
import { useTheme } from '../hooks/useTheme';
import { useSavedTools } from '../hooks/useSavedTools';
import { COUNTRIES_CATALOG } from '../data/countries';
import { DISPLAY_CATEGORIES, getDisplayCategoryCount } from '../data/displayCategories';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';

const QUICK_NAV = [
  { to: '/tools/live-weather', label: 'Live Weather', icon: CloudSun, accent: 'from-[#38BDF8] to-[#2563EB]' },
  { to: '/tools/15-day-weather-forecast', label: 'Forecast', icon: CalendarDays, accent: 'from-[#A78BFA] to-[#7C3AED]' },
  { to: '/all-tools', label: 'Climate Tools', icon: Leaf, accent: 'from-[#4ADE80] to-[#16A34A]' },
  { to: '/tools/air-quality-index-checker', label: 'Air Quality', icon: WindIcon, accent: 'from-[#22D3EE] to-[#0284C7]' },
  { to: '/tools/climate-data-analyzer', label: 'Climate Data', icon: TrendingUp, accent: 'from-[#60A5FA] to-[#4F46E5]' },
  { to: '/category/maps-location-tools', label: 'Maps', icon: MapPin, accent: 'from-[#FB7185] to-[#E11D48]' },
  { to: '/categories', label: 'More Tools', icon: LayoutGrid, accent: 'from-[#C084FC] to-[#7C3AED]' },
];

function WindIcon({ className }: { className?: string }) {
  return <Leaf className={className} />;
}

export function Header() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { savedSlugs } = useSavedTools();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const alertsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDrawerOpen(false);
    setAlertsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setDrawerOpen(false);
        setAlertsOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (alertsRef.current && !alertsRef.current.contains(e.target as Node)) {
        setAlertsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/88 dark:bg-[#080E3B]/86 backdrop-blur-xl border-b border-[#CBD5E1]/75 dark:border-[#38BDF8]/22 shadow-[0_6px_28px_rgba(8,14,59,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
        {/* Main Single Header Row */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2">
          {/* Left: Hamburger Menu */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#F1F5F9] dark:bg-[#101B5C]/90 border border-[#CBD5E1] dark:border-[#38BDF8]/35 text-[#0F172A] dark:text-[#F8FAFF] hover:border-[#2563EB] dark:hover:border-[#00E5FF] hover:shadow-[0_0_14px_rgba(0,229,255,0.3)] transition-all cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Center: Single 3D Brand Logo + Subtitle */}
          <Link
            to="/"
            aria-label="RajClimateBox Home"
            className="flex items-center justify-center min-w-0 max-w-[60vw] sm:max-w-none shrink focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-xl"
          >
            <BrandLogo size="md" showTagline />
          </Link>

          {/* Right: Search, Saved Heart, Alerts Bell, Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search weather and climate tools"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#F1F5F9] dark:bg-[#101B5C]/90 border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-[#F8FAFF] hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition-all cursor-pointer"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>

            <Link
              to="/saved"
              aria-label={`Saved tools (${savedSlugs.length})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#F1F5F9] dark:bg-[#101B5C]/90 border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-[#F8FAFF] hover:border-rose-400 hover:text-rose-500 dark:hover:text-rose-400 transition-all"
            >
              <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill={savedSlugs.length > 0 ? 'currentColor' : 'none'} />
              {savedSlugs.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center shadow">
                  {savedSlugs.length > 9 ? '9+' : savedSlugs.length}
                </span>
              )}
            </Link>

            {/* Alerts Bell Popover */}
            <div className="relative hidden sm:block" ref={alertsRef}>
              <button
                type="button"
                onClick={() => setAlertsOpen((v) => !v)}
                aria-label="Weather alert checker"
                aria-expanded={alertsOpen}
                className="relative w-10 h-10 rounded-full flex items-center justify-center bg-[#F1F5F9] dark:bg-[#101B5C]/90 border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-[#F8FAFF] hover:border-[#FACC15] hover:text-[#FACC15] transition-all cursor-pointer"
              >
                <Bell className="w-[18px] h-[18px]" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FACC15] ring-2 ring-white dark:ring-[#101B5C]" />
              </button>

              {alertsOpen && (
                <div className="absolute right-0 mt-2.5 w-80 rounded-2xl bg-white dark:bg-[#101B5C] border border-[#CBD5E1] dark:border-[#38BDF8]/35 shadow-2xl p-4 z-50">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-500 flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                        Live Weather Alerts
                      </p>
                      <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1 leading-relaxed">
                        Screen any global city against heat, freeze, storm, heavy rain, wind gust, UV, and AQI thresholds using Open-Meteo data.
                      </p>
                      <div className="mt-3 flex flex-col gap-2">
                        <Link
                          to="/tools/weather-alert-checker"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-[#080E3B] bg-gradient-to-r from-[#FACC15] to-[#F59E0B] hover:brightness-105 transition"
                        >
                          Open Alert Checker
                        </Link>
                        <Link
                          to="/tools/air-quality-index-checker"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-[#0F172A] dark:text-white bg-[#F1F5F9] dark:bg-white/10 hover:bg-[#E2E8F0] dark:hover:bg-white/20 transition"
                        >
                          Check Live AQI
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#F1F5F9] dark:bg-[#101B5C]/90 border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#0F172A] dark:text-[#FACC15] hover:border-[#2563EB] dark:hover:border-[#FACC15] transition-all cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> : <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />}
            </button>
          </div>
        </div>

        {/* Top Quick Navigation Bar (Horizontally Scrollable & Touch-Swipeable) */}
        <div className="border-t border-[#CBD5E1]/60 dark:border-[#38BDF8]/18 bg-[#F8FAFC]/80 dark:bg-[#0B144A]/70">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2">
            <nav
              aria-label="Quick navigation bar"
              className="flex items-center lg:justify-center gap-2 overflow-x-auto no-scrollbar snap-x"
            >
              {QUICK_NAV.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`snap-start shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${
                      active
                        ? 'text-white bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] border-[#00E5FF]/70 shadow-[0_0_16px_rgba(0,229,255,0.4)]'
                        : 'text-[#1E293B] dark:text-[#F1F5F9] bg-white/90 dark:bg-[#101B5C]/80 border-[#CBD5E1] dark:border-[#38BDF8]/25 hover:border-[#2563EB] dark:hover:border-[#00E5FF] hover:text-[#2563EB] dark:hover:text-[#00E5FF]'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full bg-gradient-to-br ${item.accent} flex items-center justify-center text-white shrink-0`}>
                      <Icon className="w-3 h-3" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#040720]/75 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-[86vw] max-w-sm h-full bg-white dark:bg-[#080E3B] border-r border-[#CBD5E1] dark:border-[#38BDF8]/30 shadow-2xl flex flex-col overflow-hidden z-10">
            <div className="p-4 border-b border-[#CBD5E1] dark:border-[#38BDF8]/20 flex items-center justify-between">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[#F1F5F9] dark:bg-[#101B5C] text-[#0F172A] dark:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Primary Links */}
              <div className="space-y-1">
                <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#00E5FF]">
                  Explore
                </p>
                {[
                  { to: '/', label: 'Home', icon: CloudSun },
                  { to: '/all-tools', label: `All ${TOOLS_CATALOG.length} Tools`, icon: Wrench },
                  { to: '/categories', label: 'All 15 Categories', icon: LayoutGrid },
                  { to: '/countries', label: '10 Countries', icon: Globe2 },
                  { to: '/saved', label: `Saved Tools (${savedSlugs.length})`, icon: Bookmark },
                  { to: '/tools/weather-alert-checker', label: 'Weather Alert Checker', icon: ShieldAlert },
                  { to: '/climate-insights', label: 'Climate Data Observatory', icon: TrendingUp },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] hover:bg-[#EEF2FF] dark:hover:bg-[#101B5C] transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[#2563EB] dark:text-[#00E5FF]" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* 15 Categories */}
              <div>
                <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#00E5FF]">
                  Categories ({DISPLAY_CATEGORIES.length})
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {DISPLAY_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={cat.path}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-[#334155] dark:text-[#E2E8F0] hover:bg-[#EEF2FF] dark:hover:bg-[#101B5C] transition-colors"
                    >
                      <span className="truncate">{cat.name}</span>
                      <span className="ml-2 text-[10.5px] font-bold text-[#2563EB] dark:text-[#FACC15] shrink-0">
                        {getDisplayCategoryCount(cat.slug)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 10 Countries */}
              <div>
                <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#00E5FF]">
                  Countries (10)
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {COUNTRIES_CATALOG.map((c) => (
                    <Link
                      key={c.slug}
                      to={c.path}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#334155] dark:text-[#E2E8F0] bg-[#F8FAFC] dark:bg-[#101B5C]/70 border border-[#CBD5E1]/60 dark:border-[#38BDF8]/20 hover:border-[#2563EB] dark:hover:border-[#00E5FF]"
                    >
                      <span aria-hidden="true">{c.flag}</span>
                      <span className="truncate">{c.shortName}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Info Links */}
              <div className="pt-2 border-t border-[#CBD5E1]/70 dark:border-[#38BDF8]/20 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                <Link to="/about" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">About</Link>
                <Link to="/contact" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">Contact</Link>
                <Link to="/privacy-policy" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">Privacy</Link>
                <Link to="/terms-and-conditions" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">Terms</Link>
                <Link to="/disclaimer" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">Disclaimer</Link>
              </div>
            </div>
          </aside>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
