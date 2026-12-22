import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, LayoutGrid, Search, X } from 'lucide-react';
import { TOOLS_CATALOG, type ToolDefinition } from '../tools/toolsCatalog';
import { DISPLAY_CATEGORIES, getDisplayCategoryCount, type DisplayCategory } from '../data/displayCategories';
import { COUNTRIES_CATALOG, type CountryProfile } from '../data/countries';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED = [
  'Live Weather',
  '15-Day Forecast',
  'AQI',
  'Weather Alerts',
  'Temperature',
  'Carbon Footprint',
  'Solar Savings',
  'India',
];

type SearchResultItem =
  | { type: 'category'; key: string; category: DisplayCategory }
  | { type: 'country'; key: string; country: CountryProfile }
  | { type: 'tool'; key: string; tool: ToolDefinition };

function scoreTool(tool: ToolDefinition, q: string): number {
  const name = tool.name.toLowerCase();
  const shortTitle = tool.shortTitle.toLowerCase();
  const cat = tool.categoryLabel.toLowerCase();
  const summary = tool.summary.toLowerCase();
  const keywords = tool.keywords.map((k) => k.toLowerCase());
  const countries = (tool.countryTags ?? []).map((c) => c.toLowerCase());

  if (name === q || shortTitle === q) return 100;
  if (name.startsWith(q) || shortTitle.startsWith(q)) return 80;
  if (name.includes(q)) return 60;
  if (keywords.some((k) => k.includes(q))) return 45;
  if (countries.some((c) => c.includes(q))) return 40;
  if (cat.includes(q)) return 35;
  if (summary.includes(q)) return 25;
  return 0;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  const { matchedCategories, matchedCountries, matchedTools, flatResults } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const popular = TOOLS_CATALOG.filter((t) => t.popular).slice(0, 7);
      return {
        matchedCategories: [] as DisplayCategory[],
        matchedCountries: [] as CountryProfile[],
        matchedTools: popular,
        flatResults: popular.map((tool): SearchResultItem => ({
          type: 'tool',
          key: `tool-${tool.slug}`,
          tool,
        })),
      };
    }

    const catMatches = DISPLAY_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    ).slice(0, 4);

    const cMatches = COUNTRIES_CATALOG.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.currencyCode.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 4);

    const tMatches = TOOLS_CATALOG.map((tool) => ({ tool, score: scoreTool(tool, q) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name))
      .map((entry) => entry.tool);

    const flat: SearchResultItem[] = [
      ...catMatches.map((category): SearchResultItem => ({
        type: 'category',
        key: `cat-${category.slug}`,
        category,
      })),
      ...cMatches.map((country): SearchResultItem => ({
        type: 'country',
        key: `country-${country.slug}`,
        country,
      })),
      ...tMatches.map((tool): SearchResultItem => ({
        type: 'tool',
        key: `tool-${tool.slug}`,
        tool,
      })),
    ];

    return {
      matchedCategories: catMatches,
      matchedCountries: cMatches,
      matchedTools: tMatches,
      flatResults: flat,
    };
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown' && flatResults.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % flatResults.length);
      } else if (e.key === 'ArrowUp' && flatResults.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length);
      } else if (e.key === 'Enter' && flatResults.length > 0) {
        e.preventDefault();
        const chosen = flatResults[activeIndex] ?? flatResults[0];
        if (chosen) {
          const targetPath =
            chosen.type === 'tool'
              ? chosen.tool.path
              : chosen.type === 'category'
                ? chosen.category.path
                : chosen.country.path;
          onClose();
          navigate(targetPath);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, flatResults, activeIndex, navigate]);

  if (!open) return null;

  const handleSelect = (path: string) => {
    onClose();
    navigate(path);
  };

  const totalCount = matchedCategories.length + matchedCountries.length + matchedTools.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search RajClimateBox tools, categories, and countries"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-12 sm:pt-20 bg-[#040720]/78 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0D164E] border border-[#CBD5E1] dark:border-[#38BDF8]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#CBD5E1] dark:border-[#38BDF8]/20">
          <Search className="w-5 h-5 text-[#2563EB] dark:text-[#00E5FF] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${TOOLS_CATALOG.length} tools, ${DISPLAY_CATEGORIES.length} categories, or 10 countries...`}
            aria-label="Search weather tools, climate tools or categories"
            className="flex-1 bg-transparent text-sm text-[#0F172A] dark:text-[#F8FAFF] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="px-2 py-1 rounded-lg text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-white/10 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Suggested */}
        {!query.trim() && (
          <div className="px-4 py-3 border-b border-[#CBD5E1]/70 dark:border-[#38BDF8]/15 flex flex-wrap items-center gap-2 bg-[#F8FAFC] dark:bg-[#080E3B]/60">
            <span className="text-[11px] font-bold text-[#64748B] dark:text-[#00E5FF]">Popular:</span>
            {SUGGESTED.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 rounded-full bg-white dark:bg-[#101B5C] border border-[#CBD5E1] dark:border-[#38BDF8]/25 text-xs font-semibold text-[#1E293B] dark:text-[#F1F5F9] hover:border-[#2563EB] dark:hover:border-[#00E5FF] cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto p-3 space-y-3">
          {query.trim() && totalCount === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                No results found for “{query}”
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Try Live Weather, AQI, 15-Day Forecast, Temperature, Carbon, Solar, or a country name.
              </p>
            </div>
          ) : (
            <>
              {matchedCategories.length > 0 && (
                <div>
                  <p className="px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#00E5FF]">
                    Categories ({matchedCategories.length})
                  </p>
                  <ul className="space-y-1">
                    {matchedCategories.map((cat, idx) => {
                      const active = activeIndex === idx;
                      return (
                        <li key={cat.slug}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => handleSelect(cat.path)}
                            className={`w-full px-3 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              active ? 'bg-[#EEF2FF] dark:bg-[#2563EB]/30' : 'hover:bg-[#F8FAFC] dark:hover:bg-white/5'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0"
                                style={{ background: `linear-gradient(135deg, ${cat.orbFrom}, ${cat.orbTo})` }}
                              >
                                <LayoutGrid className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{cat.name}</p>
                                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]/80 truncate">
                                  {getDisplayCategoryCount(cat.slug)} tools • {cat.description}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {matchedCountries.length > 0 && (
                <div>
                  <p className="px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#00E5FF]">
                    Countries ({matchedCountries.length})
                  </p>
                  <ul className="space-y-1">
                    {matchedCountries.map((country, idx) => {
                      const gIdx = matchedCategories.length + idx;
                      const active = activeIndex === gIdx;
                      return (
                        <li key={country.slug}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(gIdx)}
                            onClick={() => handleSelect(country.path)}
                            className={`w-full px-3 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              active ? 'bg-[#EEF2FF] dark:bg-[#2563EB]/30' : 'hover:bg-[#F8FAFC] dark:hover:bg-white/5'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-xl leading-none shrink-0" aria-hidden="true">{country.flag}</span>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{country.name} Weather &amp; Climate Tools</p>
                                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]/80 truncate">
                                  {country.unitSystem} · {country.temperatureUnit} · {country.currencyCode}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#2563EB] dark:text-[#FACC15] shrink-0" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div>
                <p className="px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#00E5FF]">
                  {query.trim() ? `Matching Tools (${matchedTools.length})` : 'Popular Tools'}
                </p>
                <ul className="space-y-1">
                  {matchedTools.map((tool, tIdx) => {
                    const globalIdx = matchedCategories.length + matchedCountries.length + tIdx;
                    const active = activeIndex === globalIdx;
                    return (
                      <li key={tool.slug}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(globalIdx)}
                          onClick={() => handleSelect(tool.path)}
                          className={`w-full px-3 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                            active ? 'bg-[#EEF2FF] dark:bg-[#2563EB]/30' : 'hover:bg-[#F8FAFC] dark:hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#EEF2FF] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-[#2563EB] dark:text-[#00E5FF] shrink-0">
                              <ToolIcon name={tool.icon} className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{tool.name}</p>
                              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]/80 truncate">{tool.summary}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#64748B] dark:text-[#FACC15] shrink-0" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-[#CBD5E1]/70 dark:border-[#38BDF8]/15 bg-[#F8FAFC] dark:bg-[#080E3B]/70 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span>↑↓ Navigate · Enter Open · ESC Close</span>
          <button
            type="button"
            onClick={() =>
              handleSelect(query.trim() ? `/all-tools?q=${encodeURIComponent(query.trim())}` : '/all-tools')
            }
            className="font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline cursor-pointer"
          >
            {query.trim() ? `View all results for “${query.trim()}”` : `Browse all ${TOOLS_CATALOG.length} tools`}
          </button>
        </div>
      </div>
    </div>
  );
}
