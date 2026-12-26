import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { PreviewViewport, WebsiteTemplate } from '../../types';
import { getCategoryName } from '../../data/categories';
import { buildProjectFromTemplate } from '../../storage/project-storage/projectStore';
import { buildPreviewHtml } from '../../engines/preview-engine/previewBuilder';
import { LivePreviewFrame } from '../../components/editor/LivePreviewFrame';

interface TemplatePreviewPageProps {
  template: WebsiteTemplate;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onBack: () => void;
  onSelectTemplate: (id: string) => void;
}

export const TemplatePreviewPage: React.FC<TemplatePreviewPageProps> = ({
  template,
  isFavourite,
  onToggleFavourite,
  onBack,
  onSelectTemplate,
}) => {
  const [viewport, setViewport] = useState<PreviewViewport>('desktop');
  const [fullPage, setFullPage] = useState(false);

  // Build ephemeral preview data only (never persists to IndexedDB)
  const previewHtml = useMemo(() => {
    const tempProject = buildProjectFromTemplate(template);
    return buildPreviewHtml(template, tempProject);
  }, [template]);

  const { manifest } = template;

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col bg-neutral-900">
        <div className="h-14 px-4 bg-white dark:bg-slate-900 border-b border-neutral-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setFullPage(false)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-slate-200 hover:text-neutral-900 cursor-pointer whitespace-nowrap"
            >
              <Minimize2 className="w-4 h-4" />
              Exit Full Page
            </button>
            <span className="text-neutral-300 dark:text-slate-700">|</span>
            <span className="text-sm font-semibold truncate">{manifest.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <ViewportToggle viewport={viewport} onChange={setViewport} />
            <button
              type="button"
              onClick={() => onSelectTemplate(manifest.id)}
              className="px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white dark:bg-blue-600 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              Select This Template
            </button>
          </div>
        </div>
        <div className="flex-1 min-h-0">
          <LivePreviewFrame html={previewHtml} viewport={viewport} title={manifest.name} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white cursor-pointer w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Library
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <ViewportToggle viewport={viewport} onChange={setViewport} />
          <button
            type="button"
            onClick={() => setFullPage(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Full Page
          </button>
          <button
            type="button"
            onClick={() => onToggleFavourite(manifest.id)}
            aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            className={`p-2 rounded-lg border cursor-pointer ${
              isFavourite
                ? 'border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400'
                : 'border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-neutral-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavourite ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => onSelectTemplate(manifest.id)}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer whitespace-nowrap"
          >
            Select This Template
          </button>
        </div>
      </div>

      {/* Main Split: Live Preview + Manifest Details */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-9 rounded-xl border border-neutral-200 dark:border-slate-800 overflow-hidden h-[calc(100vh-11rem)] min-h-[600px] bg-neutral-100 dark:bg-slate-900">
          <LivePreviewFrame html={previewHtml} viewport={viewport} title={`${manifest.name} preview`} />
        </div>

        <aside className="lg:col-span-3 rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div>
            <div className="text-xs text-neutral-500 dark:text-slate-400">
              {getCategoryName(manifest.category)}
            </div>
            <h1 className="mt-1 text-xl font-bold text-neutral-900 dark:text-slate-100">
              {manifest.name}
            </h1>
            <p className="mt-2 text-sm text-neutral-600 dark:text-slate-400 leading-relaxed">
              {manifest.description}
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-neutral-500 dark:text-slate-400">Style</span>
              <span className="font-medium capitalize">{manifest.style}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500 dark:text-slate-400">Layout</span>
              <span className="font-medium capitalize">{manifest.layout.replace('-', ' ')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500 dark:text-slate-400">Single HTML Export</span>
              <span className="font-medium">{manifest.supportsSingleHtml ? 'Supported' : 'ZIP Only'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500 dark:text-slate-400">Form Fields</span>
              <span className="font-mono tabular-nums font-medium">{manifest.fields.length}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-slate-800">
            <h2 className="text-xs font-semibold text-neutral-900 dark:text-slate-100 mb-2.5">
              Included Sections
            </h2>
            <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-slate-400">
              {manifest.sections.map((s) => (
                <li key={s.id} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{s.label}</span>
                  {s.optional && (
                    <span className="text-[11px] text-neutral-400">· Optional</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-neutral-100 dark:border-slate-800">
            <h2 className="text-xs font-semibold text-neutral-900 dark:text-slate-100 mb-2">
              Features
            </h2>
            <p className="text-xs text-neutral-600 dark:text-slate-400 capitalize leading-relaxed">
              {manifest.features.map((f) => f.replace(/-/g, ' ')).join(' · ')}
            </p>
          </div>

          <p className="text-[11px] text-neutral-500 dark:text-slate-500 pt-2 border-t border-neutral-100 dark:border-slate-800">
            Previewing does not create a project automatically.
          </p>
        </aside>
      </div>
    </div>
  );
};

const ViewportToggle: React.FC<{
  viewport: PreviewViewport;
  onChange: (vp: PreviewViewport) => void;
}> = ({ viewport, onChange }) => (
  <div className="inline-flex items-center p-1 rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900">
    {(
      [
        { id: 'desktop', label: 'Desktop', icon: Monitor },
        { id: 'tablet', label: 'Tablet', icon: Tablet },
        { id: 'mobile', label: 'Mobile', icon: Smartphone },
      ] as const
    ).map((item) => {
      const Icon = item.icon;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          aria-label={`${item.label} preview`}
          title={item.label}
          className={`p-1.5 rounded-md transition-colors cursor-pointer ${
            viewport === item.id
              ? 'bg-neutral-100 dark:bg-slate-800 text-neutral-900 dark:text-white'
              : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-slate-200'
          }`}
        >
          <Icon className="w-4 h-4" />
        </button>
      );
    })}
  </div>
);
