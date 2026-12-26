import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Download, Moon, Sun, Trash2, Upload, Wifi, WifiOff } from 'lucide-react';
import { WebsiteTemplate } from '../../types';
import { validateTemplateRegistry } from '../../engines/template-engine/validator';
import { estimateStorageUsage } from '../../storage/indexeddb/db';
import { formatBytes } from '../../utils/sanitize';
import { StudioTheme } from '../../hooks/useTheme';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

interface SettingsPageProps {
  templates: WebsiteTemplate[];
  theme: StudioTheme;
  onToggleTheme: () => void;
  onBackupAll: () => Promise<void>;
  onRestoreBackup: (jsonText: string) => Promise<void>;
  onClearAllData: () => Promise<void>;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  templates,
  theme,
  onToggleTheme,
  onBackupAll,
  onRestoreBackup,
  onClearAllData,
}) => {
  const isOnline = useOnlineStatus();
  const [storage, setStorage] = useState<{ usage: number; quota: number } | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const validation = useMemo(() => validateTemplateRegistry(templates), [templates]);

  useEffect(() => {
    estimateStorageUsage().then(setStorage);
  }, []);

  const handleRestore = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    await onRestoreBackup(text);
    e.target.value = '';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-slate-100">
          Settings
        </h1>
        <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400">
          Manage appearance, local backups, template integrity checks, and offline storage.
        </p>
      </div>

      {/* Appearance */}
      <section className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-neutral-900 dark:text-slate-100">
            Studio Appearance
          </h2>
          <p className="text-sm text-neutral-600 dark:text-slate-400 mt-0.5">
            Switch between light and dark workspace themes.
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-neutral-200 dark:border-slate-700 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </section>

      {/* Backup & Restore */}
      <section className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-neutral-900 dark:text-slate-100">
            Local Storage &amp; Backups
          </h2>
          <p className="text-sm text-neutral-600 dark:text-slate-400 mt-0.5">
            All projects, favourites, and uploaded images live locally in your browser&rsquo;s IndexedDB. Export a JSON backup anytime to move projects across devices.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-neutral-100 dark:border-slate-800 text-sm">
          <div>
            <div className="text-xs text-neutral-500 dark:text-slate-400">Connectivity</div>
            <div className="mt-1 inline-flex items-center gap-2 font-medium">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <WifiOff className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              )}
              <span>{isOnline ? 'Online (offline assets cached)' : 'Offline Mode active'}</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-neutral-500 dark:text-slate-400">Browser Storage Used</div>
            <div className="mt-1 font-mono tabular-nums font-medium">
              {storage ? `${formatBytes(storage.usage)} / ${formatBytes(storage.quota)}` : 'Unavailable in this browser'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={onBackupAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-slate-700 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export All Projects (.json)
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-slate-700 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            Import Backup (.json)
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" onChange={handleRestore} />
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 sm:ml-auto cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Local Data
          </button>
        </div>
      </section>

      {/* Template Registry Validator */}
      <section className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-neutral-900 dark:text-slate-100">
              Template Validation Report
            </h2>
            <p className="text-sm text-neutral-600 dark:text-slate-400 mt-0.5 tabular-nums">
              {validation.validCount} of {validation.total} manifests validated with zero duplicate IDs.
            </p>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
        </div>

        <div className="overflow-x-auto border-t border-neutral-100 dark:border-slate-800 pt-3">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-neutral-500 dark:text-slate-400">
                <th className="py-2 pr-3 font-medium">Template</th>
                <th className="py-2 px-3 font-medium">ID</th>
                <th className="py-2 pl-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-slate-800">
              {validation.items.map((item) => (
                <tr key={item.templateId}>
                  <td className="py-2 pr-3 font-medium text-neutral-900 dark:text-slate-100">
                    {item.name}
                  </td>
                  <td className="py-2 px-3 font-mono text-neutral-500">{item.templateId}</td>
                  <td className="py-2 pl-3 text-right">
                    <span className={item.valid ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-red-600 font-medium'}>
                      {item.valid ? 'Valid' : `${item.errors.length} error(s)`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* About & Credits */}
      <section className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2">
        <h2 className="text-base font-semibold text-neutral-900 dark:text-slate-100">
          About &amp; Credits
        </h2>
        <p className="text-sm text-neutral-600 dark:text-slate-400 leading-relaxed">
          WebCraft Studio was created and designed by{' '}
          <strong className="font-semibold text-neutral-900 dark:text-slate-100">Arpan Fouzdar</strong>{' '}
          as an offline-first, no-code website studio for generating fast, responsive, self-contained HTML websites with zero backend dependencies.
        </p>
      </section>

      <ConfirmDialog
        open={confirmClear}
        title="Clear all local data?"
        description="This permanently deletes all saved projects, uploaded images, and favourite bookmarks from IndexedDB in this browser. This action cannot be undone."
        confirmLabel="Clear Everything"
        destructive
        onCancel={() => setConfirmClear(false)}
        onConfirm={async () => {
          await onClearAllData();
          setConfirmClear(false);
        }}
      />
    </div>
  );
};
