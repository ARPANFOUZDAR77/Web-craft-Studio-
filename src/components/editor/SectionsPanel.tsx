import React from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff } from 'lucide-react';
import { SectionConfig } from '../../types';

interface SectionsPanelProps {
  sections: SectionConfig[];
  selectedSectionId: string | null;
  onSelectSection: (id: string) => void;
  onToggleSection: (id: string) => void;
  onReorder: (id: string, direction: -1 | 1) => void;
}

export const SectionsPanel: React.FC<SectionsPanelProps> = ({
  sections,
  selectedSectionId,
  onSelectSection,
  onToggleSection,
  onReorder,
}) => {
  const ordered = [...sections].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-2">
      <p className="text-xs text-neutral-500 dark:text-slate-400 mb-3">
        Click a section to edit its properties, toggle visibility, or reorder.
      </p>
      {ordered.map((sec, idx) => {
        const isSelected = selectedSectionId === sec.id;
        return (
          <div
            key={sec.id}
            className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg border transition-colors ${
              isSelected
                ? 'border-blue-500 bg-blue-50/60 dark:bg-blue-950/30 dark:border-blue-500/70'
                : 'border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-neutral-300 dark:hover:border-slate-600'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectSection(sec.id)}
              className={`flex-1 text-left text-xs font-medium truncate cursor-pointer ${
                sec.enabled
                  ? 'text-neutral-900 dark:text-slate-100'
                  : 'text-neutral-400 dark:text-slate-500 line-through'
              }`}
            >
              {sec.label}
            </button>

            <button
              type="button"
              onClick={() => onReorder(sec.id, -1)}
              disabled={idx === 0}
              aria-label={`Move ${sec.label} up`}
              className="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white disabled:opacity-25 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onReorder(sec.id, 1)}
              disabled={idx === ordered.length - 1}
              aria-label={`Move ${sec.label} down`}
              className="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white disabled:opacity-25 cursor-pointer"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onToggleSection(sec.id)}
              aria-label={sec.enabled ? `Hide ${sec.label}` : `Show ${sec.label}`}
              className={`p-1 rounded transition-colors cursor-pointer ${
                sec.enabled
                  ? 'text-neutral-600 hover:text-neutral-900 dark:text-slate-300'
                  : 'text-neutral-400 hover:text-neutral-700'
              }`}
            >
              {sec.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>
          </div>
        );
      })}
    </div>
  );
};
