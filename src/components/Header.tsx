import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useTheme } from '../hooks/useTheme';
import { SearchModal } from './SearchModal';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/all-tools' },
  { label: 'Countries', to: '/#countries' },
  { label: 'Live Weather', to: '/tools/live-weather' },
  { label: 'Climate Insights', to: '/climate-insights' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-white/92 dark:bg-[#0B1712]/92 backdrop-blur-md border-b border-[#D2E7DC] dark:border-[#214034]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link to="/" aria-label="RajClimateBox Home" className="shrink-0">
            <span className="hidden sm:inline-flex">
              <BrandLogo />
            </span>
            <span className="inline-flex sm:hidden items-center gap-2">
              <BrandLogo compact />
              <span className="text-base font-bold tracking-tight text-[#163326] dark:text-[#E8F4ED] whitespace-nowrap">
                Raj<span className="text-[#15803D] dark:text-[#84CC16]">Climate</span>Box
              </span>
            </span>
          </Link>

          {/* Zone 2: Clean Single-Line Navigation (Tools-Only) */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
            {NAV_ITEMS.map((item) =>
              item.to.includes('#') ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 border-transparent text-[#4F6B5D] dark:text-[#9DB8A9] hover:text-[#163326] dark:hover:text-[#E8F4ED]"
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 ${
                      isActive
                        ? 'text-[#15803D] dark:text-[#84CC16] border-[#15803D] dark:border-[#84CC16]'
                        : 'text-[#4F6B5D] dark:text-[#9DB8A9] border-transparent hover:text-[#163326] dark:hover:text-[#E8F4ED]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Zone 3: Utility Controls (Search, Theme, Mobile Menu) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search climate and environmental tools"
              className="inline-flex items-center gap-2 h-10 px-3 rounded-lg border border-[#D2E7DC] dark:border-[#214034] bg-[#F3FAF6] dark:bg-[#12261E] text-xs font-medium text-[#4F6B5D] dark:text-[#9DB8A9] hover:border-[#15803D] dark:hover:border-[#84CC16] hover:text-[#163326] dark:hover:text-[#E8F4ED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#15803D] dark:text-[#84CC16]" aria-hidden="true" />
              <span className="hidden md:inline">Search Tools</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D2E7DC] dark:border-[#214034] bg-[#F3FAF6] dark:bg-[#12261E] text-[#163326] dark:text-[#F5C76B] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D2E7DC] dark:border-[#214034] bg-[#F3FAF6] dark:bg-[#12261E] text-[#163326] dark:text-[#E8F4ED] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Down Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-white dark:bg-[#0B1712] border-t border-[#D2E7DC] dark:border-[#214034] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="p-5 flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="px-4 py-3 rounded-xl text-base font-medium text-[#163326] dark:text-[#E8F4ED] hover:bg-[#F3FAF6] dark:hover:bg-[#12261E] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-[#D2E7DC] dark:border-[#214034] flex items-center justify-between gap-3 px-4">
              <span className="text-xs text-[#5A7567] dark:text-[#8AA697]">
                Understand Climate. Measure Impact. Act Smarter.
              </span>
              <Link
                to="/all-tools"
                className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16] whitespace-nowrap shrink-0"
              >
                All {TOOLS_CATALOG.length} Tools
              </Link>
            </div>
          </nav>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
