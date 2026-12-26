import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Edit3,
  FolderOpen,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ProjectRecord } from '../../types';
import { getTemplateById } from '../../templates';
import { formatDateShort } from '../../utils/date';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

interface ProjectManagerPageProps {
  projects: ProjectRecord[];
  searchQuery: string;
  onCreateNew: () => void;
  onOpenProject: (id: string) => void;
  onRenameProject: (id: string, nextName: string) => Promise<void>;
  onDuplicateProject: (project: ProjectRecord) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
  onExportProject: (project: ProjectRecord) => void;
  onBackupAll: () => Promise<void>;
  onRestoreBackup: (jsonText: string) => Promise<void>;
}

export const ProjectManagerPage: React.FC<ProjectManagerPageProps> = ({
  projects,
  searchQuery,
  onCreateNew,
  onOpenProject,
  onRenameProject,
  onDuplicateProject,
  onDeleteProject,
  onExportProject,
  onBackupAll,
  onRestoreBackup,
}) => {
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [pendingDelete, setPendingDelete] = useState<ProjectRecord | null>(null);
  const restoreInputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) => {
      const tpl = getTemplateById(p.templateId);
      return `${p.name} ${p.category} ${tpl?.manifest.name ?? ''}`.toLowerCase().includes(q);
    });
  }, [projects, searchQuery]);

  const startRename = (proj: ProjectRecord) => {
    setRenamingId(proj.id);
    setRenameValue(proj.name);
  };

  const commitRename = async () => {
    if (!renamingId) return;
    const trimmed = renameValue.trim();
    if (trimmed) {
      await onRenameProject(renamingId, trimmed);
    }
    setRenamingId(null);
  };

  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    await onRestoreBackup(text);
    e.target.value = '';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-slate-100">
            Projects
          </h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400 tabular-nums">
            {projects.length} {projects.length === 1 ? 'project' : 'projects'} saved locally in IndexedDB.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackupAll}
            disabled={projects.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-neutral-50 dark:hover:bg-slate-800 disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Backup JSON
          </button>
          <button
            type="button"
            onClick={() => restoreInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            Restore JSON
          </button>
          <input
            ref={restoreInputRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={handleRestoreFile}
          />
          <button
            type="button"
            onClick={onCreateNew}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            New Website
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center">
          <FolderOpen className="w-8 h-8 mx-auto text-neutral-400" />
          <h2 className="mt-3 text-base font-semibold text-neutral-900 dark:text-slate-100">
            {projects.length === 0 ? 'No saved projects yet' : 'No projects match your search'}
          </h2>
          <p className="mt-1 text-sm text-neutral-500 dark:text-slate-400">
            {projects.length === 0
              ? 'Choose a template to start building your website. Everything stays on your device.'
              : 'Try searching by a different name or template.'}
          </p>
          {projects.length === 0 && (
            <button
              type="button"
              onClick={onCreateNew}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white dark:bg-blue-600 cursor-pointer"
            >
              Browse Templates
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-slate-800 text-xs font-medium text-neutral-500 dark:text-slate-400">
                <th className="px-5 py-3">Project</th>
                <th className="px-4 py-3">Template</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3">Last Modified</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-slate-800 text-sm">
              {filtered.map((proj) => {
                const tpl = getTemplateById(proj.templateId);
                const isRenaming = renamingId === proj.id;
                return (
                  <tr
                    key={proj.id}
                    className="hover:bg-neutral-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      {isRenaming ? (
                        <div className="flex items-center gap-1.5 max-w-xs">
                          <input
                            type="text"
                            autoFocus
                            value={renameValue}
                            onChange={(e) => setRenameValue(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') commitRename();
                              if (e.key === 'Escape') setRenamingId(null);
                            }}
                            className="flex-1 px-2.5 py-1 text-sm rounded border border-blue-500 bg-white dark:bg-slate-800 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={commitRename}
                            aria-label="Save name"
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded cursor-pointer"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setRenamingId(null)}
                            aria-label="Cancel rename"
                            className="p-1 text-neutral-400 hover:bg-neutral-100 rounded cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenProject(proj.id)}
                          className="font-semibold text-neutral-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 text-left cursor-pointer"
                        >
                          {proj.name}
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-neutral-600 dark:text-slate-400">
                      {tpl?.manifest.name ?? proj.templateId}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-mono tabular-nums text-neutral-500 dark:text-slate-400">
                      {formatDateShort(proj.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-mono tabular-nums text-neutral-500 dark:text-slate-400">
                      {formatDateShort(proj.updatedAt)}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onOpenProject(proj.id)}
                          className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-neutral-200 dark:border-slate-700 hover:bg-neutral-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => startRename(proj)}
                          title="Rename"
                          aria-label={`Rename ${proj.name}`}
                          className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDuplicateProject(proj)}
                          title="Duplicate"
                          aria-label={`Duplicate ${proj.name}`}
                          className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onExportProject(proj)}
                          title="Export"
                          aria-label={`Export ${proj.name}`}
                          className="p-1.5 rounded-md text-neutral-500 hover:text-blue-600 hover:bg-neutral-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDelete(proj)}
                          title="Delete"
                          aria-label={`Delete ${proj.name}`}
                          className="p-1.5 rounded-md text-neutral-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete project?"
        description={`"${pendingDelete?.name ?? ''}" and all of its stored images will be permanently removed from this browser. Export a backup first if you want to keep a copy.`}
        confirmLabel="Delete Project"
        destructive
        onCancel={() => setPendingDelete(null)}
        onConfirm={async () => {
          if (pendingDelete) {
            await onDeleteProject(pendingDelete.id);
          }
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
