import React, { createContext, useContext, useEffect, useState } from 'react';

interface SavedToolsContextValue {
  savedSlugs: string[];
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
  clearSaved: () => void;
}

const SavedToolsContext = createContext<SavedToolsContextValue | null>(null);
const STORAGE_KEY = 'rajclimatebox-saved-tools';

export function SavedToolsProvider({ children }: { children: React.ReactNode }) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // ignore storage errors
    }
  }, [savedSlugs]);

  const isSaved = (slug: string) => savedSlugs.includes(slug);

  const toggleSaved = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [slug, ...prev]
    );
  };

  const clearSaved = () => setSavedSlugs([]);

  return (
    <SavedToolsContext.Provider value={{ savedSlugs, isSaved, toggleSaved, clearSaved }}>
      {children}
    </SavedToolsContext.Provider>
  );
}

export function useSavedTools() {
  const ctx = useContext(SavedToolsContext);
  if (!ctx) throw new Error('useSavedTools must be used within SavedToolsProvider');
  return ctx;
}
