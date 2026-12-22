import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Globe2, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useSavedTools } from '../hooks/useSavedTools';

interface NavTab {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  match: (pathname: string) => boolean;
}

const TABS: NavTab[] = [
  { to: '/', label: 'Home', icon: Home, match: (p) => p === '/' },
  { to: '/all-tools', label: 'Tools', icon: Wrench, match: (p) => p === '/all-tools' || p.startsWith('/tools/') },
  { to: '/categories', label: 'Categories', icon: LayoutGrid, match: (p) => p === '/categories' || p.startsWith('/category/') },
  { to: '/countries', label: 'Countries', icon: Globe2, match: (p) => p === '/countries' || p.startsWith('/country/') },
  { to: '/saved', label: 'Saved', icon: Bookmark, match: (p) => p === '/saved' },
];

export function BottomNav() {
  const { pathname } = useLocation();
  const { savedSlugs } = useSavedTools();

  return (
    <nav
      aria-label="Primary bottom navigation"
      className="fixed bottom-2.5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.25rem)] max-w-2xl pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="flex items-center justify-between gap-1 p-1.5 rounded-full bg-white/90 dark:bg-[#0B144A]/88 backdrop-blur-xl border border-[#CBD5E1]/85 dark:border-[#38BDF8]/35 shadow-[0_12px_38px_rgba(8,14,59,0.28)] dark:shadow-[0_14px_42px_rgba(0,0,0,0.65)]">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.match(pathname);
          const showBadge = tab.to === '/saved' && savedSlugs.length > 0;

          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex-1 flex flex-col items-center justify-center gap-0.5 py-2 px-1.5 rounded-full transition-all duration-300 min-w-0 ${
                active
                  ? 'text-white bg-gradient-to-r from-[#00E5FF] via-[#2563EB] to-[#A855F7] shadow-[0_0_20px_rgba(0,229,255,0.45)]'
                  : 'text-[#475569] dark:text-[#E2E8F0]/85 hover:text-[#0F172A] dark:hover:text-[#00E5FF]'
              }`}
            >
              <span className="relative">
                <Icon className="w-5 h-5" />
                {showBadge && (
                  <span
                    className={`absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full text-[9.5px] font-extrabold flex items-center justify-center ${
                      active
                        ? 'bg-[#FACC15] text-[#080E3B]'
                        : 'bg-[#00E5FF] text-[#080E3B]'
                    }`}
                  >
                    {savedSlugs.length > 9 ? '9+' : savedSlugs.length}
                  </span>
                )}
              </span>
              <span className="text-[10.5px] sm:text-[11.5px] font-bold tracking-tight truncate max-w-full">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
