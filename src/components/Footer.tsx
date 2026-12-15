import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#DFEBEB] dark:border-[#1E3F4F] bg-white dark:bg-[#0C212C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#EDF5F5] dark:border-[#183847]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajClimateBox Home">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#556B73] dark:text-[#9BB5BF] max-w-sm">
              Explore Weather. Understand Climate. An international-quality platform for live atmospheric telemetry, published global climate datasets, and 25 transparent environmental calculators.
            </p>
            <p className="text-xs text-[#556B73] dark:text-[#8DA9B3]">
              Domain: <span className="font-data text-[#087F8C] dark:text-[#65C7A5]">https://rajclimatebox.online</span>
            </p>
          </div>

          {/* Weather & Utilities */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">Weather & Science Tools</h3>
            <ul className="space-y-2 text-sm text-[#556B73] dark:text-[#9BB5BF]">
              <li><Link to="/tools/live-weather" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Live Weather Checker</Link></li>
              <li><Link to="/tools/7-day-weather-forecast" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">7-Day Weather Forecast</Link></li>
              <li><Link to="/tools/temperature-converter" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Temperature Converter</Link></li>
              <li><Link to="/tools/heat-index-calculator" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Heat Index Calculator</Link></li>
              <li><Link to="/tools/uv-index-checker" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">UV Index Checker</Link></li>
              <li><Link to="/tools/weather-unit-converter" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Weather Unit Converter</Link></li>
            </ul>
          </div>

          {/* Climate & Environment */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">Climate & Environment</h3>
            <ul className="space-y-2 text-sm text-[#556B73] dark:text-[#9BB5BF]">
              <li><Link to="/tools/global-temperature-tracker" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Global Temperature Tracker</Link></li>
              <li><Link to="/tools/climate-comparison" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Climate Comparison Tool</Link></li>
              <li><Link to="/tools/sea-level-rise-explorer" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Sea Level Rise Explorer</Link></li>
              <li><Link to="/tools/carbon-footprint-calculator" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Carbon Footprint Calculator</Link></li>
              <li><Link to="/tools/solar-radiation-calculator" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Solar Radiation Calculator</Link></li>
              <li><Link to="/all-tools" className="font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline">View All 25 Tools</Link></li>
            </ul>
          </div>

          {/* Platform & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">Platform & Sitemap</h3>
            <ul className="space-y-2 text-sm text-[#556B73] dark:text-[#9BB5BF]">
              <li><Link to="/climate-insights" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Climate Insights</Link></li>
              <li><Link to="/guides" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Climate & Weather Guides</Link></li>
              <li><Link to="/about" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">Scientific Disclaimer</Link></li>
              <li><Link to="/sitemap" className="font-medium text-[#087F8C] dark:text-[#65C7A5] hover:underline">HTML Sitemap</Link></li>
              <li><a href="/sitemap.xml" className="hover:text-[#087F8C] dark:hover:text-[#65C7A5] transition-colors">XML Sitemap</a></li>
            </ul>
          </div>
        </div>

        {/* Exact Required Footer Branding */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#556B73] dark:text-[#9BB5BF]">
          <p className="font-medium text-[#172C35] dark:text-[#EAF5F6]">
            © RajClimateBox. All Rights Reserved.
          </p>
          <p>Made with ❤️ in India by Raj Singh.</p>
          <p className="font-medium text-[#087F8C] dark:text-[#65C7A5]">
            Part of RajToolBox Network.
          </p>
        </div>
      </div>
    </footer>
  );
}
