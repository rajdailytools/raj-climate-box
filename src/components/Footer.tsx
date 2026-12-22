import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { COUNTRIES_CATALOG } from '../data/countries';
import { DISPLAY_CATEGORIES } from '../data/displayCategories';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#CBD5E1] dark:border-[#38BDF8]/22 bg-[#E2E8F0]/55 dark:bg-[#050A2B]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-3">
            <Link to="/" className="inline-block">
              <BrandLogo size="sm" />
            </Link>
            <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFF]">
              Weather, Climate, Air Quality &amp; Environment Tools.
            </p>
            <p className="text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]/85">
              Part of <strong className="text-[#0F172A] dark:text-white">RajToolBox Network</strong>.
              <br />
              Owner / Founder:{' '}
              <strong className="text-[#0F172A] dark:text-white">Raj Singh Sengar</strong>.
            </p>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              {TOOLS_CATALOG.length} free browser-based tools • Live data via Open-Meteo &amp; CAMS • Historical records from NASA, NOAA &amp; CSIRO.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF] mb-3">
              Platform
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              <li><Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Home</Link></li>
              <li><Link to="/all-tools" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Tools ({TOOLS_CATALOG.length})</Link></li>
              <li><Link to="/categories" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Categories ({DISPLAY_CATEGORIES.length})</Link></li>
              <li><Link to="/countries" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Countries (10)</Link></li>
              <li><Link to="/saved" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Saved Tools</Link></li>
              <li><Link to="/climate-insights" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Climate Insights</Link></li>
              <li><Link to="/sitemap" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">HTML Sitemap</Link></li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF] mb-3">
              Categories
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              {DISPLAY_CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.slug}>
                  <Link to={cat.path} className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/categories" className="font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline">
                  View all 15 categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Countries & Legal */}
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF] mb-3">
                Countries
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {COUNTRIES_CATALOG.map((country) => (
                  <Link
                    key={country.slug}
                    to={country.path}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-white/80 dark:bg-[#101B5C]/75 border border-[#CBD5E1] dark:border-[#38BDF8]/20 text-[#334155] dark:text-[#E2E8F0] hover:border-[#2563EB] dark:hover:border-[#00E5FF]"
                  >
                    <span aria-hidden="true">{country.flag}</span>
                    <span>{country.shortName}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF] mb-2">
                Company &amp; Legal
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                <li><Link to="/about" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">About</Link></li>
                <li><Link to="/contact" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">Contact</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">Privacy Policy</Link></li>
                <li><Link to="/terms-and-conditions" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">Terms and Conditions</Link></li>
                <li><Link to="/disclaimer" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF]">Disclaimer</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#CBD5E1]/75 dark:border-[#38BDF8]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <p>© {new Date().getFullYear()} RajClimateBox.online • Part of RajToolBox Network.</p>
          <p>Founded by Raj Singh Sengar • Tools-only platform (no articles/blogs).</p>
        </div>
      </div>
    </footer>
  );
}
