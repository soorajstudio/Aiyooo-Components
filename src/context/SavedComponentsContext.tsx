import React, { createContext, useContext, useEffect, useState } from 'react';
import { toggleSavedSlug } from '../utils/catalog';

const STORAGE_KEY = 'aiyooo-saved-components';

interface SavedComponentsContextValue {
  savedSlugs: string[];
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
}

const SavedComponentsContext = createContext<
  SavedComponentsContextValue | undefined
>(undefined);

export function SavedComponentsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter((x): x is string => typeof x === 'string');
        }
      }
    } catch {
      // ignore storage errors
    }
    return ['spotlight-card', 'animated-button'];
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
    setSavedSlugs((prev) => toggleSavedSlug(prev, slug));
  };

  return (
    <SavedComponentsContext.Provider
      value={{ savedSlugs, isSaved, toggleSaved }}
    >
      {children}
    </SavedComponentsContext.Provider>
  );
}

export function useSavedComponents() {
  const ctx = useContext(SavedComponentsContext);
  if (!ctx) {
    throw new Error(
      'useSavedComponents must be used inside SavedComponentsProvider'
    );
  }
  return ctx;
}
