import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { COUNTRIES_CATALOG } from '../data/countries';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#D2E7DC] dark:border-[#214034] bg-white dark:bg-[#0E1E17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#E3F0E8] dark:border-[#1B352A]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajClimateBox Home">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#4F6B5D] dark:text-[#9DB8A9] max-w-sm">
              Understand Climate. Measure Impact. Act Smarter. An international tools-only platform with {TOOLS_CATALOG.length} free climate, carbon footprint, energy, water, recycling, and weather calculators.
            </p>
            <p className="text-xs text-[#5A7567] dark:text-[#8AA697]">
              Domain: <span className="font-data text-[#15803D] dark:text-[#84CC16]">https://rajclimatebox.online</span>
            </p>
          </div>

          {/* Tool Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">Tool Categories</h3>
            <ul className="space-y-2 text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
              <li><Link to="/category/temperature-climate-tools" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Temperature & Climate Tools</Link></li>
              <li><Link to="/category/carbon-footprint-tools" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Carbon Footprint Tools</Link></li>
              <li><Link to="/category/energy-sustainability-tools" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Energy & Sustainability Tools</Link></li>
              <li><Link to="/category/water-environment-tools" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Water & Environment Tools</Link></li>
              <li><Link to="/category/weather-climate-calculators" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Climate & Weather Calculators</Link></li>
              <li><Link to="/all-tools" className="font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline">View All {TOOLS_CATALOG.length} Tools</Link></li>
            </ul>
          </div>

          {/* Countries */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">10 Country Editions</h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
              {COUNTRIES_CATALOG.map((country) => (
                <li key={country.slug}>
                  <Link
                    to={country.path}
                    className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span aria-hidden="true">{country.flag}</span>
                    <span>{country.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">Platform & Legal</h3>
            <ul className="space-y-2 text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
              <li><Link to="/climate-insights" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Climate Insights</Link></li>
              <li><Link to="/about" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">Disclaimer</Link></li>
              <li><Link to="/sitemap" className="font-medium text-[#15803D] dark:text-[#84CC16] hover:underline">HTML Sitemap</Link></li>
              <li><a href="/sitemap.xml" className="hover:text-[#15803D] dark:hover:text-[#84CC16] transition-colors">XML Sitemap</a></li>
            </ul>
          </div>
        </div>

        {/* Exact Required Footer Branding */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
          <p className="font-medium text-[#163326] dark:text-[#E8F4ED]">
            © RajClimateBox. All Rights Reserved.
          </p>
          <p>Founded and owned by Raj Singh Sengar.</p>
          <p className="font-medium text-[#15803D] dark:text-[#84CC16]">
            Part of RajToolBox Network.
          </p>
        </div>
      </div>
    </footer>
  );
}
