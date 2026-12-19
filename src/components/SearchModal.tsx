import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { TOOLS_CATALOG, ToolDefinition } from '../tools/toolsCatalog';
import { COUNTRIES_CATALOG, CountryProfile } from '../data/countries';
import { ToolIcon } from './ToolCard';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_SEARCHES = [
  'Celsius to Fahrenheit',
  'Carbon Footprint',
  'Solar Savings',
  'Rainwater Harvesting',
  'Heat Index',
  'Electricity Cost',
  'Recycling',
  'India',
];

type SearchResultItem =
  | { type: 'tool'; key: string; tool: ToolDefinition }
  | { type: 'country'; key: string; country: CountryProfile };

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

  const { matchedCountries, matchedTools, flatResults } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const popular = TOOLS_CATALOG.filter((t) => t.popular).slice(0, 7);
      return {
        matchedCountries: [] as CountryProfile[],
        matchedTools: popular,
        flatResults: popular.map((tool): SearchResultItem => ({
          type: 'tool',
          key: `tool-${tool.slug}`,
          tool,
        })),
      };
    }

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

    return { matchedCountries: cMatches, matchedTools: tMatches, flatResults: flat };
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
          const targetPath = chosen.type === 'tool' ? chosen.tool.path : chosen.country.path;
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

  const totalCount = matchedTools.length + matchedCountries.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search RajClimateBox tools and countries"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-14 sm:pt-20 bg-[#0B1712]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Row */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#D2E7DC] dark:border-[#214034]">
          <Search className="w-4 h-4 text-[#15803D] dark:text-[#84CC16] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search all ${TOOLS_CATALOG.length} tools, climate terms, or 10 countries...`}
            aria-label="Search tools and countries"
            className="flex-1 bg-transparent text-sm text-[#163326] dark:text-[#E8F4ED] placeholder:text-[#6B8778] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="px-2 py-1 rounded-md text-xs font-medium text-[#5A7567] dark:text-[#9DB8A9] hover:bg-[#F3FAF6] dark:hover:bg-[#0B1712] cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#5A7567] dark:text-[#9DB8A9] hover:bg-[#F3FAF6] dark:hover:bg-[#0B1712] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Suggested Searches */}
        {!query.trim() && (
          <div className="px-4 py-3 border-b border-[#E3F0E8] dark:border-[#1B352A] flex flex-wrap items-center gap-2 bg-[#F8FCF9] dark:bg-[#0F2019]">
            <span className="text-[11px] font-semibold text-[#5A7567] dark:text-[#8AA697]">Suggested:</span>
            {SUGGESTED_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] text-xs font-medium text-[#163326] dark:text-[#D5EAE0] hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors cursor-pointer"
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
              <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED]">
                No tools or countries found for “{query}”
              </p>
              <p className="text-xs text-[#5A7567] dark:text-[#9DB8A9]">
                Try keywords like temperature, CO₂, car emissions, solar savings, rainwater tank, LED, or a country name.
              </p>
            </div>
          ) : (
            <>
              {matchedCountries.length > 0 && (
                <div>
                  <p className="px-2.5 pb-1.5 text-[11px] font-semibold text-[#5A7567] dark:text-[#8AA697]">
                    Country Editions ({matchedCountries.length})
                  </p>
                  <ul className="space-y-1">
                    {matchedCountries.map((country, idx) => {
                      const active = activeIndex === idx;
                      return (
                        <li key={country.slug}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => handleSelect(country.path)}
                            className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#EAF5EE] dark:bg-[#1B372B]'
                                : 'hover:bg-[#F3FAF6] dark:hover:bg-[#0B1712]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-xl leading-none shrink-0" aria-hidden="true">
                                {country.flag}
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED] truncate">
                                  {country.name} Climate Tools
                                </p>
                                <p className="text-xs text-[#5A7567] dark:text-[#9DB8A9] truncate">
                                  {country.unitSystem} · {country.temperatureUnit} · {country.currencyCode}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#15803D] dark:text-[#84CC16] shrink-0" aria-hidden="true" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div>
                <p className="px-2.5 pb-1.5 text-[11px] font-semibold text-[#5A7567] dark:text-[#8AA697]">
                  {query.trim()
                    ? `Matching Tools (${matchedTools.length})`
                    : 'Popular Climate & Environmental Tools'}
                </p>
                <ul className="space-y-1">
                  {matchedTools.map((tool, tIdx) => {
                    const globalIdx = matchedCountries.length + tIdx;
                    const active = activeIndex === globalIdx;
                    return (
                      <li key={tool.slug}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(globalIdx)}
                          onClick={() => handleSelect(tool.path)}
                          className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#EAF5EE] dark:bg-[#1B372B]'
                              : 'hover:bg-[#F3FAF6] dark:hover:bg-[#0B1712]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-[#15803D] dark:text-[#84CC16] shrink-0">
                              <ToolIcon name={tool.icon} className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#163326] dark:text-[#E8F4ED] truncate">
                                {tool.name}
                              </p>
                              <p className="text-xs text-[#5A7567] dark:text-[#9DB8A9] truncate">
                                {tool.categoryLabel} · {tool.summary}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#6B8778] shrink-0" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-[#E3F0E8] dark:border-[#1B352A] bg-[#F8FCF9] dark:bg-[#0F2019] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A7567] dark:text-[#8AA697]">
          <span>↑↓ Navigate · Enter Open · ESC Close</span>
          <button
            type="button"
            onClick={() =>
              handleSelect(query.trim() ? `/all-tools?q=${encodeURIComponent(query.trim())}` : '/all-tools')
            }
            className="font-semibold text-[#15803D] dark:text-[#84CC16] hover:underline cursor-pointer"
          >
            {query.trim() ? `View all results for “${query.trim()}”` : `Browse all ${TOOLS_CATALOG.length} tools`}
          </button>
        </div>
      </div>
    </div>
  );
}
