import React, { useMemo, useState } from 'react';
import { Grid2x2, Heart, List, SearchX } from 'lucide-react';
import { DesignStyle, LayoutType, WebsiteTemplate } from '../../types';
import { WEBSITE_CATEGORIES } from '../../data/categories';
import { getAvailableFeatures } from '../../templates';
import { TemplateCard } from '../../components/templates/TemplateCard';

interface TemplateLibraryPageProps {
  templates: WebsiteTemplate[];
  searchQuery: string;
  initialCategory?: string;
  favourites: string[];
  usageCounts: Record<string, number>;
  onSearchChange: (q: string) => void;
  onCategoryChange: (cat: string) => void;
  onToggleFavourite: (id: string) => void;
  onPreviewTemplate: (id: string) => void;
  onSelectTemplate: (id: string) => void;
}

type SortOption = 'newest' | 'alpha' | 'popular';

export const TemplateLibraryPage: React.FC<TemplateLibraryPageProps> = ({
  templates,
  searchQuery,
  initialCategory = 'all',
  favourites,
  usageCounts,
  onSearchChange,
  onCategoryChange,
  onToggleFavourite,
  onPreviewTemplate,
  onSelectTemplate,
}) => {
  const [styleFilter, setStyleFilter] = useState<'all' | DesignStyle>('all');
  const [layoutFilter, setLayoutFilter] = useState<'all' | LayoutType>('all');
  const [featureFilter, setFeatureFilter] = useState<string>('all');
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const features = useMemo(() => getAvailableFeatures(), []);
  const hasUsageData = Object.values(usageCounts).some((v) => v > 0);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const result = templates.filter((tpl) => {
      const m = tpl.manifest;
      if (initialCategory !== 'all' && m.category !== initialCategory) return false;
      if (styleFilter !== 'all' && m.style !== styleFilter) return false;
      if (layoutFilter !== 'all' && m.layout !== layoutFilter) return false;
      if (featureFilter !== 'all' && !m.features.includes(featureFilter)) return false;
      if (onlyFavourites && !favourites.includes(m.id)) return false;
      if (q) {
        const hay = `${m.name} ${m.description} ${m.category} ${m.style} ${m.features.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'alpha') {
      result.sort((a, b) => a.manifest.name.localeCompare(b.manifest.name));
    } else if (sortBy === 'popular' && hasUsageData) {
      result.sort((a, b) => (usageCounts[b.manifest.id] ?? 0) - (usageCounts[a.manifest.id] ?? 0));
    } else {
      result.sort((a, b) => b.manifest.addedAt.localeCompare(a.manifest.addedAt));
    }
    return result;
  }, [
    templates,
    initialCategory,
    styleFilter,
    layoutFilter,
    featureFilter,
    onlyFavourites,
    favourites,
    searchQuery,
    sortBy,
    usageCounts,
    hasUsageData,
  ]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    initialCategory !== 'all' ||
    styleFilter !== 'all' ||
    layoutFilter !== 'all' ||
    featureFilter !== 'all' ||
    onlyFavourites;

  const resetFilters = () => {
    onSearchChange('');
    onCategoryChange('all');
    setStyleFilter('all');
    setLayoutFilter('all');
    setFeatureFilter('all');
    setOnlyFavourites(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-slate-100">
            Template Library
          </h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400 tabular-nums">
            Showing {filtered.length} of {templates.length} responsive website templates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlyFavourites((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              onlyFavourites
                ? 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300'
                : 'border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-neutral-700 dark:text-slate-300'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${onlyFavourites ? 'fill-current' : ''}`} />
            Favourites
          </button>

          <div className="flex items-center p-1 rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-1.5 rounded-md cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-neutral-100 dark:bg-slate-800 text-neutral-900 dark:text-white'
                  : 'text-neutral-500'
              }`}
            >
              <Grid2x2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-1.5 rounded-md cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-neutral-100 dark:bg-slate-800 text-neutral-900 dark:text-white'
                  : 'text-neutral-500'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => onCategoryChange('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            initialCategory === 'all'
              ? 'bg-slate-900 text-white dark:bg-blue-600'
              : 'bg-white dark:bg-slate-900 border border-neutral-200 dark:border-slate-800 text-neutral-600 dark:text-slate-300 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          All Categories
        </button>
        {WEBSITE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onCategoryChange(cat.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              initialCategory === cat.id
                ? 'bg-slate-900 text-white dark:bg-blue-600'
                : 'bg-white dark:bg-slate-900 border border-neutral-200 dark:border-slate-800 text-neutral-600 dark:text-slate-300 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      {/* Secondary Facets & Sort */}
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          value={styleFilter}
          onChange={(e) => setStyleFilter(e.target.value as 'all' | DesignStyle)}
          aria-label="Filter by design style"
          className="rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-neutral-800 dark:text-slate-200"
        >
          <option value="all">Style: All</option>
          <option value="editorial">Editorial</option>
          <option value="minimal">Minimal</option>
          <option value="bold">Bold</option>
          <option value="classic">Classic</option>
          <option value="dark">Dark</option>
          <option value="warm">Warm</option>
        </select>

        <select
          value={layoutFilter}
          onChange={(e) => setLayoutFilter(e.target.value as 'all' | LayoutType)}
          aria-label="Filter by layout"
          className="rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-neutral-800 dark:text-slate-200"
        >
          <option value="all">Layout: All</option>
          <option value="single-page">Single Page</option>
          <option value="split-hero">Split Hero</option>
          <option value="centered">Centered</option>
          <option value="gallery-grid">Gallery Grid</option>
          <option value="magazine">Magazine</option>
        </select>

        <select
          value={featureFilter}
          onChange={(e) => setFeatureFilter(e.target.value)}
          aria-label="Filter by functionality"
          className="rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-neutral-800 dark:text-slate-200"
        >
          <option value="all">Feature: All</option>
          {features.map((f) => (
            <option key={f} value={f} className="capitalize">
              {f.replace(/-/g, ' ')}
            </option>
          ))}
        </select>

        <div className="sm:ml-auto flex items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-3 py-2 text-xs font-medium text-neutral-600 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              Clear filters
            </button>
          )}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort templates"
            className="rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-neutral-800 dark:text-slate-200"
          >
            <option value="newest">Sort: Newest</option>
            <option value="alpha">Sort: Alphabetical</option>
            {hasUsageData && <option value="popular">Sort: Most Used</option>}
          </select>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center">
          <SearchX className="w-8 h-8 mx-auto text-neutral-400" />
          <h3 className="mt-3 text-base font-semibold text-neutral-900 dark:text-slate-100">
            No matching templates found
          </h3>
          <p className="mt-1 text-sm text-neutral-500 dark:text-slate-400">
            Try clearing your filters or choosing a different category.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-4 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-slate-700 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((tpl) => (
            <TemplateCard
              key={tpl.manifest.id}
              template={tpl}
              isFavourite={favourites.includes(tpl.manifest.id)}
              onToggleFavourite={onToggleFavourite}
              onPreview={onPreviewTemplate}
              onSelect={onSelectTemplate}
              viewMode="grid"
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((tpl) => (
            <TemplateCard
              key={tpl.manifest.id}
              template={tpl}
              isFavourite={favourites.includes(tpl.manifest.id)}
              onToggleFavourite={onToggleFavourite}
              onPreview={onPreviewTemplate}
              onSelect={onSelectTemplate}
              viewMode="list"
            />
          ))}
        </div>
      )}
    </div>
  );
};
