import React from 'react';
import { RotateCcw } from 'lucide-react';
import { ThemeSettings } from '../../types';
import { AVAILABLE_FONTS } from '../../engines/template-engine/renderer';

interface ThemePanelProps {
  theme: ThemeSettings;
  defaultTheme: ThemeSettings;
  mode: 'colors' | 'typography' | 'layout';
  onChange: (next: ThemeSettings) => void;
}

const COLOR_FIELDS: Array<{ key: keyof ThemeSettings; label: string }> = [
  { key: 'primaryColor', label: 'Primary Color' },
  { key: 'secondaryColor', label: 'Secondary / Accent' },
  { key: 'backgroundColor', label: 'Page Background' },
  { key: 'surfaceColor', label: 'Surface / Card Fill' },
  { key: 'textColor', label: 'Heading & Body Text' },
  { key: 'mutedTextColor', label: 'Muted Text' },
  { key: 'buttonTextColor', label: 'Button Label' },
];

export const ThemePanel: React.FC<ThemePanelProps> = ({
  theme,
  defaultTheme,
  mode,
  onChange,
}) => {
  const update = <K extends keyof ThemeSettings>(key: K, value: ThemeSettings[K]) => {
    onChange({ ...theme, [key]: value });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold text-neutral-900 dark:text-slate-100">
          {mode === 'colors' ? 'Color Palette' : mode === 'typography' ? 'Typography' : 'Layout & Spacing'}
        </h4>
        <button
          type="button"
          onClick={() => onChange(structuredClone(defaultTheme))}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-slate-100 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {mode === 'colors' && (
        <div className="space-y-3">
          {COLOR_FIELDS.map(({ key, label }) => {
            const val = String(theme[key] ?? '#0f172a');
            return (
              <div key={key} className="flex items-center justify-between gap-3">
                <label className="text-xs text-neutral-700 dark:text-slate-300">{label}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(val) ? val : '#0f172a'}
                    onChange={(e) => update(key, e.target.value as never)}
                    className="w-8 h-7 rounded border border-neutral-200 dark:border-slate-700 cursor-pointer bg-transparent p-0.5"
                  />
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => update(key, e.target.value as never)}
                    className="w-20 rounded border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-xs font-mono text-neutral-900 dark:text-slate-100"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {mode === 'typography' && (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
              Heading Font (Local Stack)
            </label>
            <select
              value={theme.headingFont}
              onChange={(e) => update('headingFont', e.target.value)}
              className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-neutral-900 dark:text-slate-100"
            >
              {AVAILABLE_FONTS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
              Body Font (Local Stack)
            </label>
            <select
              value={theme.bodyFont}
              onChange={(e) => update('bodyFont', e.target.value)}
              className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-neutral-900 dark:text-slate-100"
            >
              {AVAILABLE_FONTS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-slate-500">
            All font stacks use local bundled or native system typography so exported websites load instantly offline.
          </p>
        </div>
      )}

      {mode === 'layout' && (
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label className="font-medium text-neutral-700 dark:text-slate-300">Corner Radius</label>
              <span className="font-mono tabular-nums text-neutral-500">{theme.borderRadius}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={24}
              value={theme.borderRadius}
              onChange={(e) => update('borderRadius', Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
              Section Spacing
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-slate-800">
              {(['compact', 'normal', 'relaxed'] as const).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => update('sectionSpacing', sp)}
                  className={`py-1.5 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer ${
                    theme.sectionSpacing === sp
                      ? 'bg-white dark:bg-slate-700 text-neutral-900 dark:text-white shadow-sm'
                      : 'text-neutral-600 dark:text-slate-400'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
