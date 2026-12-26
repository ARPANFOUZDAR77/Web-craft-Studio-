import React from 'react';
import { Eye, Heart } from 'lucide-react';
import { WebsiteTemplate } from '../../types';
import { getCategoryShortName } from '../../data/categories';
import { TemplateThumbnail } from '../common/TemplateThumbnail';

interface TemplateCardProps {
  template: WebsiteTemplate;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onPreview: (id: string) => void;
  onSelect: (id: string) => void;
  viewMode?: 'grid' | 'list';
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  isFavourite,
  onToggleFavourite,
  onPreview,
  onSelect,
  viewMode = 'grid',
}) => {
  const { manifest } = template;
  const catLabel = getCategoryShortName(manifest.category);

  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-neutral-300 dark:hover:border-slate-700 transition-colors">
        <button
          type="button"
          onClick={() => onPreview(manifest.id)}
          className="w-full sm:w-44 h-28 rounded-lg overflow-hidden border border-neutral-200/80 dark:border-slate-800 shrink-0 text-left cursor-pointer"
        >
          <TemplateThumbnail template={template} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-slate-400">
            <span>{catLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{manifest.sections.length} sections</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{manifest.style}</span>
            {manifest.threejs && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-blue-600 dark:text-sky-400">3D WebGL</span>
              </>
            )}
          </div>
          <h3 className="mt-1 text-base font-semibold text-neutral-900 dark:text-slate-100 truncate">
            {manifest.name}
          </h3>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400 line-clamp-2">
            {manifest.description}
          </p>
          <div className="mt-2 text-xs text-neutral-500 dark:text-slate-500 truncate">
            Responsive · {manifest.features.filter((f) => f !== 'responsive').map((f) => f.replace(/-/g, ' ')).join(' · ') || 'Clean layout'}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleFavourite(manifest.id)}
            aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              isFavourite
                ? 'border-red-200 bg-red-50 text-red-600 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-400'
                : 'border-neutral-200 dark:border-slate-700 text-neutral-500 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-slate-100'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavourite ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => onPreview(manifest.id)}
            className="px-3.5 py-2 text-sm font-medium rounded-lg border border-neutral-200 dark:border-slate-700 text-neutral-700 dark:text-slate-200 hover:bg-neutral-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Preview
          </button>
          <button
            type="button"
            onClick={() => onSelect(manifest.id)}
            className="px-3.5 py-2 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Use Template
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:border-neutral-300 dark:hover:border-slate-700 hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-900/5 dark:hover:shadow-black/35 transition-all duration-300 ease-out">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-neutral-200/80 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onPreview(manifest.id)}
          className="w-full h-full block text-left cursor-pointer"
          aria-label={`Preview ${manifest.name}`}
        >
          <TemplateThumbnail template={template} />
        </button>
        <button
          type="button"
          onClick={() => onToggleFavourite(manifest.id)}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className={`absolute top-2.5 right-2.5 p-2 rounded-lg border backdrop-blur-sm transition-colors cursor-pointer ${
            isFavourite
              ? 'border-red-200 bg-white/95 text-red-600 dark:border-red-800 dark:bg-slate-900/95 dark:text-red-400'
              : 'border-neutral-200/80 bg-white/90 text-neutral-600 hover:text-neutral-900 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isFavourite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-slate-400">
          <span>{catLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{manifest.sections.length} sections</span>
          <span aria-hidden="true">·</span>
          <span>{manifest.threejs ? '3D WebGL' : 'Responsive'}</span>
        </div>

        <h3 className="mt-1.5 text-base font-semibold text-neutral-900 dark:text-slate-100 leading-snug">
          {manifest.name}
        </h3>

        <p className="mt-1.5 text-sm text-neutral-600 dark:text-slate-400 line-clamp-2 flex-1">
          {manifest.description}
        </p>

        <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-slate-800 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPreview(manifest.id)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-slate-700 text-neutral-700 dark:text-slate-200 hover:bg-neutral-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => onSelect(manifest.id)}
            className="flex-1 px-3 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap cursor-pointer"
          >
            Use Template
          </button>
        </div>
      </div>
    </article>
  );
};
