import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { TOOLS_CATALOG } from '../tools/toolsCatalog';
import { ToolIcon } from './ToolCard';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS_CATALOG.filter((t) => t.popular).slice(0, 6);
    return TOOLS_CATALOG.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  if (!open) return null;

  const handleSelect = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search RajClimateBox tools"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24 bg-[#091D27]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#102B37] border border-[#DFEBEB] dark:border-[#1E3F4F] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DFEBEB] dark:border-[#1E3F4F]">
          <Search className="w-4 h-4 text-[#087F8C] dark:text-[#65C7A5] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 25 climate, weather, and environmental tools..."
            className="flex-1 bg-transparent text-sm text-[#172C35] dark:text-[#EAF5F6] placeholder:text-[#71838A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#556B73] dark:text-[#9BB5BF] hover:bg-[#F4FAFA] dark:hover:bg-[#091D27] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          <p className="px-2.5 pb-2 text-xs font-medium text-[#556B73] dark:text-[#8DA9B3]">
            {query.trim() ? `${matches.length} matching tool${matches.length === 1 ? '' : 's'}` : 'Popular Climate & Weather Tools'}
          </p>

          {matches.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6]">No tools found for “{query}”</p>
              <p className="text-xs text-[#556B73] dark:text-[#9BB5BF]">
                Try searching for temperature, UV index, carbon footprint, sea level, or sunrise.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {matches.map((tool) => (
                <li key={tool.slug}>
                  <button
                    type="button"
                    onClick={() => handleSelect(tool.path)}
                    className="w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left hover:bg-[#F4FAFA] dark:hover:bg-[#091D27] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#F4FAFA] dark:bg-[#091D27] border border-[#DFEBEB] dark:border-[#1E3F4F] text-[#087F8C] dark:text-[#65C7A5] shrink-0">
                        <ToolIcon name={tool.icon} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#172C35] dark:text-[#EAF5F6] truncate">{tool.name}</p>
                        <p className="text-xs text-[#556B73] dark:text-[#9BB5BF] truncate">{tool.categoryLabel} · {tool.summary}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#71838A] shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[#EDF5F5] dark:border-[#183847] bg-[#FAFDFD] dark:bg-[#0C222D] flex items-center justify-between text-xs text-[#556B73] dark:text-[#8DA9B3]">
          <span>Press ESC to close</span>
          <button
            type="button"
            onClick={() => handleSelect('/all-tools')}
            className="font-semibold text-[#087F8C] dark:text-[#65C7A5] hover:underline cursor-pointer"
          >
            Browse all 25 tools
          </button>
        </div>
      </div>
    </div>
  );
}
