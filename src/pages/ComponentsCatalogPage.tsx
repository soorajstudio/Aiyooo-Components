import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bookmark, Search } from 'lucide-react';
import { COMPONENTS_REGISTRY } from '../data/componentsRegistry';
import { COMPONENT_CATEGORIES, filterComponents } from '../utils/catalog';
import type { ComponentCategory } from '../types/component';
import { ComponentPreviewRenderer } from '../components/registry/ComponentPreviewRenderer';
import { useSavedComponents } from '../context/SavedComponentsContext';

export function ComponentsCatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { savedSlugs, isSaved, toggleSaved } = useSavedComponents();

  const savedOnly = searchParams.get('saved') === '1';
  const paramCategory = searchParams.get('category') as
    | ComponentCategory
    | 'All'
    | null;
  const selectedCategory: ComponentCategory | 'All' =
    paramCategory && COMPONENT_CATEGORIES.includes(paramCategory as ComponentCategory)
      ? paramCategory
      : 'All';

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'name'>('featured');

  useEffect(() => {
    document.title = savedOnly
      ? 'Saved Components — AIYOOO Components'
      : 'Components Catalogue — AIYOOO Components';
  }, [savedOnly]);

  const handleCategoryChange = (cat: ComponentCategory | 'All') => {
    const next = new URLSearchParams();
    if (savedOnly) next.set('saved', '1');
    if (cat !== 'All') next.set('category', cat);
    setSearchParams(next);
  };

  const filtered = filterComponents(COMPONENTS_REGISTRY, {
    query,
    category: selectedCategory,
    savedOnly,
    savedSlugs,
    sortBy,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-zinc-200 dark:border-zinc-800 pb-7 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
            {savedOnly ? 'Your Collection' : 'Component Library'}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            {savedOnly ? 'Saved Components' : 'Good interfaces start here.'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            {savedOnly
              ? 'Components bookmarked for your current project. Bookmark or unbookmark any primitive below.'
              : 'Thoughtful interactive React components ready to preview, customize, and copy directly into your codebase.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] px-4 py-3 text-right">
            <p className="font-mono text-xl font-bold text-zinc-950 dark:text-white tabular-nums">
              {String(filtered.length).padStart(2, '0')}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {savedOnly ? 'saved items' : 'curated components'}
            </p>
          </div>
        </div>
      </div>

      {/* Inline Search + Sort + Filter Bar */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <label htmlFor="catalog-search" className="sr-only">
            Search components
          </label>
          <input
            id="catalog-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search components..."
            className="h-10 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] pl-9 pr-3 text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
            {String(filtered.length).padStart(2, '0')} components
          </span>
          <label htmlFor="catalog-sort" className="sr-only">
            Sort components
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'name')
            }
            className="h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300 focus:border-violet-500 focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="group"
        aria-label="Filter by category"
        className="mt-4 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={() => handleCategoryChange('All')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            selectedCategory === 'All'
              ? 'bg-violet-600 text-white'
              : 'border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
        >
          All
        </button>
        {COMPONENT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => handleCategoryChange(category)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === category
                ? 'bg-violet-600 text-white'
                : 'border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-white/50 dark:bg-[#111116]/60 px-6 py-16 text-center">
          <p className="font-display text-base font-semibold text-zinc-950 dark:text-white">
            No components found
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {savedOnly
              ? 'Bookmark components with the save icon, or explore the full library.'
              : 'Try another search term or explore a different category.'}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            {savedOnly ? (
              <Link
                to="/components"
                className="inline-flex items-center rounded-lg bg-violet-600 px-4 py-2 text-xs font-medium text-white hover:bg-violet-500 transition-colors"
              >
                Browse All Components
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('All');
                }}
                className="inline-flex items-center rounded-lg bg-violet-600 px-4 py-2 text-xs font-medium text-white hover:bg-violet-500 transition-colors"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => {
            const saved = isSaved(item.slug);
            return (
              <div
                key={item.slug}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111116]"
              >
                <div className="relative flex min-h-[200px] items-center justify-center border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0B0B10] p-6">
                  <button
                    type="button"
                    onClick={() => toggleSaved(item.slug)}
                    aria-label={
                      saved
                        ? `Remove ${item.name} from saved`
                        : `Save ${item.name} to collection`
                    }
                    aria-pressed={saved}
                    className={`absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                      saved
                        ? 'border-violet-500/40 bg-violet-600/15 text-violet-600 dark:text-violet-300'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                    />
                  </button>
                  <ComponentPreviewRenderer slug={item.slug} compact />
                </div>

                <div className="flex items-end justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {item.category}
                    </p>
                    <h2 className="mt-1 font-display text-base font-semibold text-zinc-950 dark:text-white">
                      {item.name}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-600 dark:text-zinc-400">
                      {item.summary}
                    </p>
                  </div>
                  <Link
                    to={`/components/${item.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Docs</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
