import React from 'react';
import {
  ArrowRight,
  Clock,
  Code2,
  FolderOpen,
  MonitorSmartphone,
  Plus,
  ShieldCheck,
  WifiOff,
  X,
} from 'lucide-react';
import { ProjectRecord, WebsiteTemplate } from '../../types';
import { WEBSITE_CATEGORIES } from '../../data/categories';
import { getTemplateById, getTemplateCountByCategory } from '../../templates';
import { formatRelativeTime } from '../../utils/date';
import { TemplateCard } from '../../components/templates/TemplateCard';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

interface DashboardPageProps {
  templates: WebsiteTemplate[];
  projects: ProjectRecord[];
  favourites: string[];
  usageCounts: Record<string, number>;
  showOnboarding: boolean;
  onDismissOnboarding: () => void;
  onCreateNew: () => void;
  onBrowseCategory: (categoryId: string) => void;
  onPreviewTemplate: (id: string) => void;
  onSelectTemplate: (id: string) => void;
  onToggleFavourite: (id: string) => void;
  onOpenProject: (projectId: string) => void;
  onViewAllProjects: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  templates,
  projects,
  favourites,
  usageCounts,
  showOnboarding,
  onDismissOnboarding,
  onCreateNew,
  onBrowseCategory,
  onPreviewTemplate,
  onSelectTemplate,
  onToggleFavourite,
  onOpenProject,
  onViewAllProjects,
}) => {
  const isOnline = useOnlineStatus();
  const recentProjects = projects.slice(0, 4);

  const recentlyAdded = [...templates]
    .sort((a, b) => b.manifest.addedAt.localeCompare(a.manifest.addedAt))
    .slice(0, 3);

  const hasGenuineUsage = Object.values(usageCounts).some((v) => v > 0);
  const diverseFallbackIds = ['wedding-elegant-001', 'editorial-journal-001', 'saas-launch-001'];
  const featuredTemplates = hasGenuineUsage
    ? [...templates]
        .sort((a, b) => (usageCounts[b.manifest.id] ?? 0) - (usageCounts[a.manifest.id] ?? 0))
        .slice(0, 3)
    : diverseFallbackIds
        .map((id) => templates.find((t) => t.manifest.id === id))
        .filter((t): t is WebsiteTemplate => Boolean(t));

  const populatedCategories = WEBSITE_CATEGORIES.filter(
    (c) => getTemplateCountByCategory(c.id) > 0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Hero / Workspace Greeting */}
      <section className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-neutral-200 dark:border-slate-800">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-slate-100">
            Build websites locally, export anywhere.
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-slate-400">
            Your ideas. Your website. Your way. Choose a template, customize content and design in real time, and download portable HTML files completely offline.
          </p>
        </div>
        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create New Website
        </button>
      </section>

      {/* Workspace Summary Metrics (flat single-row hairline divider style) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <button
          type="button"
          onClick={onCreateNew}
          className="text-left rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 hover:border-neutral-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
        >
          <div className="text-xs text-neutral-500 dark:text-slate-400">Available Templates</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums font-mono text-neutral-900 dark:text-slate-100">
            {templates.length}
          </div>
          <div className="mt-1 text-xs text-neutral-500 dark:text-slate-500">
            Across {populatedCategories.length} active categories
          </div>
        </button>
        <button
          type="button"
          onClick={onViewAllProjects}
          className="text-left rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 hover:border-neutral-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
        >
          <div className="text-xs text-neutral-500 dark:text-slate-400">Saved Projects</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums font-mono text-neutral-900 dark:text-slate-100">
            {projects.length}
          </div>
          <div className="mt-1 text-xs text-neutral-500 dark:text-slate-500">Stored in IndexedDB</div>
        </button>
        <button
          type="button"
          onClick={onCreateNew}
          className="text-left rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 hover:border-neutral-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
        >
          <div className="text-xs text-neutral-500 dark:text-slate-400">Favourites</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums font-mono text-neutral-900 dark:text-slate-100">
            {favourites.length}
          </div>
          <div className="mt-1 text-xs text-neutral-500 dark:text-slate-500">Bookmarked designs</div>
        </button>
        <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <div className="text-xs text-neutral-500 dark:text-slate-400">Connectivity</div>
          <div className="mt-1.5 text-2xl font-bold text-neutral-900 dark:text-slate-100">
            {isOnline ? 'Online' : 'Offline'}
          </div>
          <div className="mt-1 text-xs text-neutral-500 dark:text-slate-500">
            Local engine ready
          </div>
        </div>
      </section>

      {/* First-Time Quick-Start Guide */}
      {showOnboarding && projects.length === 0 && (
        <section className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-neutral-900 dark:text-slate-100">
                Quick Start Guide
              </h2>
              <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400">
                Go from idea to a downloadable, host-ready website in three simple steps.
              </p>
            </div>
            <button
              type="button"
              onClick={onDismissOnboarding}
              aria-label="Dismiss quick start"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-5 grid md:grid-cols-3 gap-5 pt-5 border-t border-neutral-100 dark:border-slate-800">
            <div>
              <div className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium">01</div>
              <h3 className="mt-1 text-sm font-semibold">Pick a template</h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
                Preview portfolios, invitations, restaurants, business pages, events, and more on desktop or mobile.
              </p>
            </div>
            <div>
              <div className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium">02</div>
              <h3 className="mt-1 text-sm font-semibold">Fill details &amp; style</h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
                Edit dynamic forms, upload local photos, toggle sections, and adjust fonts and colors with live preview.
              </p>
            </div>
            <div>
              <div className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium">03</div>
              <h3 className="mt-1 text-sm font-semibold">Export ZIP or HTML</h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
                Download your standalone site with hosting instructions for GitHub Pages, Netlify, or Vercel.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Recently Edited Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-slate-100">
            Recently Edited Projects
          </h2>
          {projects.length > 0 && (
            <button
              type="button"
              onClick={onViewAllProjects}
              className="inline-flex items-center gap-1 text-sm font-medium text-neutral-600 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-slate-100 cursor-pointer"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {recentProjects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-neutral-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-8 text-center">
            <FolderOpen className="w-7 h-7 mx-auto text-neutral-400" />
            <p className="mt-3 text-sm font-medium text-neutral-900 dark:text-slate-100">
              No projects saved yet
            </p>
            <p className="mt-1 text-xs text-neutral-500 dark:text-slate-400">
              Select any template below to create your first website. Everything saves automatically to this device.
            </p>
            <button
              type="button"
              onClick={onCreateNew}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 cursor-pointer"
            >
              Browse Templates
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentProjects.map((proj) => {
              const tpl = getTemplateById(proj.templateId);
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onOpenProject(proj.id)}
                  className="text-left rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-500/60 transition-colors cursor-pointer"
                >
                  <div
                    className="h-2 w-10 rounded-full mb-3"
                    style={{ backgroundColor: proj.theme.primaryColor }}
                  />
                  <div className="font-semibold text-sm text-neutral-900 dark:text-slate-100 truncate">
                    {proj.name}
                  </div>
                  <div className="mt-1 text-xs text-neutral-500 dark:text-slate-400 truncate">
                    {tpl?.manifest.name ?? proj.templateId}
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 text-[11px] text-neutral-400 dark:text-slate-500 tabular-nums">
                    <Clock className="w-3 h-3" />
                    <span>Edited {formatRelativeTime(proj.updatedAt)}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Browse Categories */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-slate-100">
            Browse Categories
          </h2>
          <button
            type="button"
            onClick={onCreateNew}
            className="text-sm font-medium text-neutral-600 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-slate-100 cursor-pointer"
          >
            All templates
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {WEBSITE_CATEGORIES.map((cat) => {
            const count = getTemplateCountByCategory(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onBrowseCategory(cat.id)}
                className="text-left rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-neutral-400 dark:hover:border-slate-600 transition-colors cursor-pointer"
              >
                <div className="text-sm font-semibold text-neutral-900 dark:text-slate-100 truncate">
                  {cat.shortName}
                </div>
                <div className="mt-1 text-xs text-neutral-500 dark:text-slate-400 tabular-nums">
                  {count} {count === 1 ? 'template' : 'templates'}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured / Popular Templates */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-slate-100">
          {hasGenuineUsage ? 'Most Used Templates' : 'Featured Templates'}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTemplates.map((tpl) => (
            <TemplateCard
              key={tpl.manifest.id}
              template={tpl}
              isFavourite={favourites.includes(tpl.manifest.id)}
              onToggleFavourite={onToggleFavourite}
              onPreview={onPreviewTemplate}
              onSelect={onSelectTemplate}
            />
          ))}
        </div>
      </section>

      {/* Recently Added */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-slate-100">
          Recently Added
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {recentlyAdded.map((tpl) => (
            <TemplateCard
              key={tpl.manifest.id}
              template={tpl}
              isFavourite={favourites.includes(tpl.manifest.id)}
              onToggleFavourite={onToggleFavourite}
              onPreview={onPreviewTemplate}
              onSelect={onSelectTemplate}
            />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="pt-8 border-t border-neutral-200 dark:border-slate-800 space-y-5">
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-slate-100">
            How It Works
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400">
            A straightforward workflow that turns structured content into clean, host-ready websites with zero coding required.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
              01
            </div>
            <h3 className="mt-2 text-sm font-semibold text-neutral-900 dark:text-slate-100">
              Pick a Template
            </h3>
            <p className="mt-1.5 text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
              Browse designs for weddings, portfolios, restaurants, businesses, events, and more—and preview every layout before starting.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
              02
            </div>
            <h3 className="mt-2 text-sm font-semibold text-neutral-900 dark:text-slate-100">
              Customize Visually
            </h3>
            <p className="mt-1.5 text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
              Fill in guided forms, upload local photographs, adjust color palettes and typography, toggle sections, and watch every edit live.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
              03
            </div>
            <h3 className="mt-2 text-sm font-semibold text-neutral-900 dark:text-slate-100">
              Export &amp; Host Anywhere
            </h3>
            <p className="mt-1.5 text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
              Download a standalone HTML file or a complete ZIP archive with assets and deploy freely on Netlify, GitHub Pages, Vercel, or any web host.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Highlights */}
      <section className="space-y-5">
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-slate-100">
            Built for Privacy, Speed &amp; Ownership
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400">
            Every generated site and project stays under your control—fast to edit, lightweight to ship, and free from recurring lock-in.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <WifiOff className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-slate-100">
              Offline-First Engine
            </h3>
            <p className="text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
              Runs entirely in your browser with local caching and IndexedDB persistence—no internet required once loaded.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <MonitorSmartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-slate-100">
              Live Responsive Preview
            </h3>
            <p className="text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
              Test desktop, tablet, and mobile layouts instantly inside the studio before downloading a single file.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-slate-100">
              Clean Portable Code
            </h3>
            <p className="text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
              Exports semantic HTML, modern CSS, and lightweight vanilla JavaScript with smooth scroll animations built in.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
            <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-slate-100">
              Zero Accounts or Lock-In
            </h3>
            <p className="text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
              No sign-ups, subscriptions, tracking, or proprietary servers. Your photos and drafts never leave your device.
            </p>
          </div>
        </div>
      </section>

      {/* About WebCraft Studio */}
      <section className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
              About WebCraft Studio
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-slate-100">
              Crafted to make professional web publishing effortless.
            </h2>
            <p className="text-sm text-neutral-600 dark:text-slate-400 leading-relaxed">
              WebCraft Studio is an independent, offline-first website generator designed for creators, families, freelancers, and small businesses who want polished, responsive websites without wrestling with code editors, bloated builders, or monthly hosting fees.
            </p>
            <p className="text-sm text-neutral-600 dark:text-slate-400 leading-relaxed">
              Whether you are publishing a richly animated wedding invitation—including Hindu, Bengali, South Indian, and botanical editions—launching a portfolio, or building a restaurant or business landing page, every project exports clean, self-contained files you own forever.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onCreateNew}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-sm font-medium transition-colors cursor-pointer"
              >
                Browse All Templates
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-neutral-500 dark:text-slate-400">
                Created by <span className="font-semibold text-neutral-800 dark:text-slate-200">Arpan Fouzdar</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-neutral-200 dark:border-slate-800 lg:pl-8">
            <div>
              <div className="text-xs text-neutral-500 dark:text-slate-400">Templates</div>
              <div className="mt-1 text-lg font-semibold text-neutral-900 dark:text-slate-100 tabular-nums font-mono">
                {templates.length} Ready
              </div>
              <div className="mt-0.5 text-xs text-neutral-500 dark:text-slate-500">
                Multi-purpose &amp; animated
              </div>
            </div>
            <div>
              <div className="text-xs text-neutral-500 dark:text-slate-400">Categories</div>
              <div className="mt-1 text-lg font-semibold text-neutral-900 dark:text-slate-100 tabular-nums font-mono">
                {populatedCategories.length} Active
              </div>
              <div className="mt-0.5 text-xs text-neutral-500 dark:text-slate-500">
                Events, business &amp; personal
              </div>
            </div>
            <div>
              <div className="text-xs text-neutral-500 dark:text-slate-400">Storage</div>
              <div className="mt-1 text-lg font-semibold text-neutral-900 dark:text-slate-100">
                IndexedDB
              </div>
              <div className="mt-0.5 text-xs text-neutral-500 dark:text-slate-500">
                Private on-device saves
              </div>
            </div>
            <div>
              <div className="text-xs text-neutral-500 dark:text-slate-400">Export Format</div>
              <div className="mt-1 text-lg font-semibold text-neutral-900 dark:text-slate-100">
                ZIP &amp; HTML
              </div>
              <div className="mt-0.5 text-xs text-neutral-500 dark:text-slate-500">
                Zero external dependencies
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
