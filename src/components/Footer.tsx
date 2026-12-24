import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PARENT_NETWORK, RAJTOOLBOX_NETWORK } from '../data/network';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#CBD5E1] dark:border-[#38BDF8]/22 bg-[#E2E8F0]/55 dark:bg-[#050A2B]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pb-32 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3">
            <Link to="/" className="inline-block">
              <BrandLogo size="sm" />
            </Link>
            <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFF]">
              Weather, Climate, Air Quality &amp; Environment Tools.
            </p>
            <p className="text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]/85">
              Part of{' '}
              <a
                href={PARENT_NETWORK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline"
              >
                {PARENT_NETWORK.name}
              </a>
              . Founded by <strong className="text-[#0F172A] dark:text-white">{PARENT_NETWORK.founder}</strong> ({PARENT_NETWORK.qualification}).
            </p>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              {TOOLS_CATALOG.length} free browser-based tools • Live data via Open-Meteo &amp; CAMS • Historical records from NASA, NOAA &amp; CSIRO.
            </p>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF] mb-3">
              Platform
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              <li><Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Home</Link></li>
              <li><Link to="/all-tools" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Tools</Link></li>
              <li><Link to="/categories" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Categories</Link></li>
              <li><Link to="/guides" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Guides</Link></li>
              <li><Link to="/about" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">About</Link></li>
              <li><Link to="/saved" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Saved Tools</Link></li>
              <li><Link to="/sitemap" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">HTML Sitemap</Link></li>
            </ul>
          </div>

          {/* Founder */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF] mb-3">
              Founder
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              <li><Link to="/about-founder" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">About Founder</Link></li>
              <li><Link to="/about-founder" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Founder Profile</Link></li>
              <li>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <span>RajToolBox Network</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF] mt-5 mb-2">
              Contact
            </h3>
            <a
              href={`mailto:${PARENT_NETWORK.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#00E5FF] hover:underline break-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{PARENT_NETWORK.email}</span>
            </a>
          </div>

          {/* Legal */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF] mb-3">
              Legal
            </h3>
            <ul className="space-y-2 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
              <li><Link to="/privacy-policy" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Terms and Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Disclaimer</Link></li>
              <li><Link to="/contact" className="hover:text-[#2563EB] dark:hover:text-[#00E5FF] transition-colors">Contact</Link></li>
            </ul>

            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1">
                Parent Network
              </p>
              <a
                href={PARENT_NETWORK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline"
              >
                <span>www.rajtoolbox.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Our Network: All 26 Official Websites */}
        <div className="pt-8 border-t border-[#CBD5E1]/75 dark:border-[#38BDF8]/18 space-y-3">
          <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFF]">
            Our Network ({RAJTOOLBOX_NETWORK.length} Websites)
          </h3>
          <div className="flex flex-wrap gap-2">
            {RAJTOOLBOX_NETWORK.map((site) => {
              if (site.isCurrent) {
                return (
                  <span
                    key={site.id}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-[#2563EB]/15 dark:bg-[#00E5FF]/20 border border-[#2563EB]/50 dark:border-[#00E5FF]/60 text-[#2563EB] dark:text-[#00E5FF]"
                  >
                    {site.name}
                  </span>
                );
              }
              if (!site.url) {
                return (
                  <span
                    key={site.id}
                    title={site.note || 'URL pending verification'}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#F1F5F9] dark:bg-[#080E3B]/55 border border-dashed border-[#CBD5E1] dark:border-[#38BDF8]/25 text-[#64748B] dark:text-[#94A3B8]"
                  >
                    {site.name} (pending)
                  </span>
                );
              }
              return (
                <a
                  key={site.id}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/85 dark:bg-[#101B5C]/75 border border-[#CBD5E1] dark:border-[#38BDF8]/20 text-[#334155] dark:text-[#E2E8F0] hover:border-[#2563EB] dark:hover:border-[#00E5FF] transition-colors"
                >
                  {site.name}
                </a>
              );
            })}
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-[#CBD5E1]/75 dark:border-[#38BDF8]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <p>© 2026 RajClimateBox. Part of RajToolBox Network. All Rights Reserved.</p>
          <p>
            Official Domain:{' '}
            <a
              href="https://www.rajclimatebox.online/"
              className="font-semibold text-[#2563EB] dark:text-[#00E5FF] hover:underline"
            >
              www.rajclimatebox.online
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
