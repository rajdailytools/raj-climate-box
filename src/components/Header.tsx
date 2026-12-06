import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useTheme } from '../hooks/useTheme';
import { SearchModal } from './SearchModal';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Live Weather', to: '/tools/live-weather' },
  { label: 'Climate Tools', to: '/all-tools' },
  { label: 'Climate Insights', to: '/climate-insights' },
  { label: 'Environment', to: '/all-tools?category=environment' },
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
  }, [location.pathname, location.search]);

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
      <header className="sticky top-0 z-40 h-16 bg-white/92 dark:bg-[#091D27]/92 backdrop-blur-md border-b border-[#DFEBEB] dark:border-[#1E3F4F]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link to="/" aria-label="RajClimateBox Home" className="shrink-0">
            <span className="hidden sm:inline-flex">
              <BrandLogo />
            </span>
            <span className="inline-flex sm:hidden items-center gap-2">
              <BrandLogo compact />
              <span className="text-base font-bold tracking-tight text-[#172C35] dark:text-[#EAF5F6] whitespace-nowrap">
                Raj<span className="text-[#087F8C] dark:text-[#65C7A5]">Climate</span>Box
              </span>
            </span>
          </Link>

          {/* Zone 2: Clean Single-Line Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isEnv = item.to.includes('category=environment');
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => {
                    const active = isEnv
                      ? location.pathname === '/all-tools' && location.search.includes('environment')
                      : isActive && !(item.to === '/all-tools' && location.search.includes('environment'));
                    return `text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 ${
                      active
                        ? 'text-[#087F8C] dark:text-[#65C7A5] border-[#087F8C] dark:border-[#65C7A5]'
                        : 'text-[#556B73] dark:text-[#9BB5BF] border-transparent hover:text-[#172C35] dark:hover:text-[#EAF5F6]'
                    }`;
                  }}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: Utility Controls (Search, Theme, Mobile Menu) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search climate and weather tools"
              className="inline-flex items-center gap-2 h-10 px-3 rounded-lg border border-[#DFEBEB] dark:border-[#1E3F4F] bg-[#F4FAFA] dark:bg-[#102B37] text-xs font-medium text-[#556B73] dark:text-[#9BB5BF] hover:border-[#087F8C] dark:hover:border-[#65C7A5] hover:text-[#172C35] dark:hover:text-[#EAF5F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#087F8C] dark:text-[#65C7A5]" aria-hidden="true" />
              <span className="hidden md:inline">Search Tools</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DFEBEB] dark:border-[#1E3F4F] bg-[#F4FAFA] dark:bg-[#102B37] text-[#172C35] dark:text-[#F5C76B] hover:border-[#087F8C] dark:hover:border-[#65C7A5] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DFEBEB] dark:border-[#1E3F4F] bg-[#F4FAFA] dark:bg-[#102B37] text-[#172C35] dark:text-[#EAF5F6] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Down Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-white dark:bg-[#091D27] border-t border-[#DFEBEB] dark:border-[#1E3F4F] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="p-5 flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="px-4 py-3 rounded-xl text-base font-medium text-[#172C35] dark:text-[#EAF5F6] hover:bg-[#F4FAFA] dark:hover:bg-[#102B37] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-[#DFEBEB] dark:border-[#1E3F4F] flex items-center justify-between px-4">
              <span className="text-xs text-[#556B73] dark:text-[#8DA9B3]">Explore Weather. Understand Climate.</span>
              <Link
                to="/all-tools"
                className="text-xs font-semibold text-[#087F8C] dark:text-[#65C7A5]"
              >
                All 25 Tools
              </Link>
            </div>
          </nav>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
