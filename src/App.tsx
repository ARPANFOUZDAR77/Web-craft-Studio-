import { useCallback, useEffect, useState } from 'react';
import { AppPage, ProjectRecord } from './types';
import { TEMPLATE_REGISTRY, getTemplateById } from './templates';
import {
  buildProjectFromTemplate,
  clearAllStudioData,
  deleteProject,
  duplicateProject,
  exportBackupJson,
  getFavourites,
  getOnboardingDismissed,
  getTemplateUsage,
  importBackupJson,
  incrementTemplateUsage,
  listProjects,
  saveProject,
  setOnboardingDismissed,
  toggleFavourite,
} from './storage/project-storage/projectStore';
import { triggerBlobDownload } from './engines/export-engine/exporter';
import { useTheme } from './hooks/useTheme';
import { AppShell } from './components/layout/AppShell';
import { ToastContainer, ToastMessage } from './components/common/Toast';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { TemplateLibraryPage } from './pages/TemplateLibrary/TemplateLibraryPage';
import { TemplatePreviewPage } from './pages/TemplatePreview/TemplatePreviewPage';
import { ProjectManagerPage } from './pages/ProjectManager/ProjectManagerPage';
import { ProjectEditorPage } from './pages/ProjectEditor/ProjectEditorPage';
import { SettingsPage } from './pages/Settings/SettingsPage';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [page, setPage] = useState<AppPage>('dashboard');
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [usageCounts, setUsageCounts] = useState<Record<string, number>>({});
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [loading, setLoading] = useState(true);

  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [openExportOnEdit, setOpenExportOnEdit] = useState(false);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((type: ToastMessage['type'], text: string) => {
    const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, text }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const loadWorkspace = useCallback(async () => {
    try {
      const [projs, favs, usage, dismissed] = await Promise.all([
        listProjects(),
        getFavourites(),
        getTemplateUsage(),
        getOnboardingDismissed(),
      ]);
      setProjects(projs);
      setFavourites(favs);
      setUsageCounts(usage);
      setShowOnboarding(!dismissed);
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Failed to load local workspace.');
    } finally {
      setLoading(false);
    }
  }, [pushToast]);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  const handleDismissOnboarding = async () => {
    setShowOnboarding(false);
    await setOnboardingDismissed(true).catch(() => {});
  };

  const handleToggleFavourite = async (templateId: string) => {
    try {
      const next = await toggleFavourite(templateId);
      setFavourites(next);
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Could not update favourites.');
    }
  };

  const handlePreviewTemplate = (templateId: string) => {
    setPreviewTemplateId(templateId);
    setPage('preview');
  };

  const handleSelectTemplate = async (templateId: string) => {
    const tpl = getTemplateById(templateId);
    if (!tpl) {
      pushToast('error', 'Template could not be found.');
      return;
    }
    try {
      const fresh = buildProjectFromTemplate(tpl);
      const saved = await saveProject(fresh);
      await incrementTemplateUsage(templateId);
      setProjects((prev) => [saved, ...prev]);
      setUsageCounts((prev) => ({ ...prev, [templateId]: (prev[templateId] ?? 0) + 1 }));
      setActiveProjectId(saved.id);
      setOpenExportOnEdit(false);
      setPage('editor');
      pushToast('success', `Created "${saved.name}".`);
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Could not create project.');
    }
  };

  const handleOpenProject = (projectId: string, exportImmediately = false) => {
    setActiveProjectId(projectId);
    setOpenExportOnEdit(exportImmediately);
    setPage('editor');
  };

  const handleSaveProject = async (updated: ProjectRecord) => {
    const saved = await saveProject(updated);
    setProjects((prev) =>
      prev
        .map((p) => (p.id === saved.id ? saved : p))
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    );
  };

  const handleRenameProject = async (id: string, nextName: string) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    await handleSaveProject({ ...target, name: nextName });
    pushToast('success', 'Project renamed.');
  };

  const handleDuplicateProject = async (project: ProjectRecord) => {
    try {
      const copy = await duplicateProject(project);
      setProjects((prev) => [copy, ...prev]);
      pushToast('success', `Duplicated as "${copy.name}".`);
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Could not duplicate project.');
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      if (activeProjectId === id) {
        setActiveProjectId(null);
      }
      pushToast('info', 'Project deleted.');
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Could not delete project.');
    }
  };

  const handleBackupAll = async () => {
    try {
      const json = await exportBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const dateStr = new Date().toISOString().slice(0, 10);
      triggerBlobDownload(blob, `webcraft-studio-backup-${dateStr}.json`);
      pushToast('success', 'Backup file downloaded.');
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Backup export failed.');
    }
  };

  const handleRestoreBackup = async (jsonText: string) => {
    try {
      const { importedProjects } = await importBackupJson(jsonText);
      await loadWorkspace();
      pushToast('success', `Restored ${importedProjects} project(s) from backup.`);
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Could not restore backup.');
    }
  };

  const handleClearAllData = async () => {
    try {
      await clearAllStudioData();
      setProjects([]);
      setFavourites([]);
      setUsageCounts({});
      setShowOnboarding(true);
      setGlobalSearch('');
      setSelectedCategory('all');
      setActiveProjectId(null);
      setPage('dashboard');
      pushToast('info', 'All local data cleared.');
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Could not clear local data.');
    }
  };

  // Dedicated full-viewport editor workspace
  if (page === 'editor' && activeProjectId) {
    const project = projects.find((p) => p.id === activeProjectId);
    const tpl = project ? getTemplateById(project.templateId) : undefined;
    if (project && tpl) {
      return (
        <>
          <ProjectEditorPage
            project={project}
            template={tpl}
            onSave={handleSaveProject}
            onBack={() => {
              setOpenExportOnEdit(false);
              setPage('projects');
            }}
            onToast={pushToast}
            initialExportOpen={openExportOnEdit}
          />
          <ToastContainer toasts={toasts} onDismiss={dismissToast} />
        </>
      );
    }
  }

  return (
    <AppShell
      activePage={page}
      onNavigate={(next) => {
        setPage(next);
        if (next === 'templates' && page !== 'preview') {
          setSelectedCategory('all');
        }
      }}
      theme={theme}
      onToggleTheme={toggleTheme}
      globalSearch={globalSearch}
      onGlobalSearch={setGlobalSearch}
      projectCount={projects.length}
    >
      {loading ? (
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-6 animate-pulse">
          <div className="h-8 w-64 rounded bg-neutral-200 dark:bg-slate-800" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded-xl bg-neutral-200 dark:bg-slate-800" />
            ))}
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-64 rounded-xl bg-neutral-200 dark:bg-slate-800" />
            ))}
          </div>
        </div>
      ) : (
        <>
          {page === 'dashboard' && (
            <DashboardPage
              templates={TEMPLATE_REGISTRY}
              projects={projects}
              favourites={favourites}
              usageCounts={usageCounts}
              showOnboarding={showOnboarding}
              onDismissOnboarding={handleDismissOnboarding}
              onCreateNew={() => {
                setGlobalSearch('');
                setSelectedCategory('all');
                setPage('templates');
              }}
              onBrowseCategory={(catId) => {
                setGlobalSearch('');
                setSelectedCategory(catId);
                setPage('templates');
              }}
              onPreviewTemplate={handlePreviewTemplate}
              onSelectTemplate={handleSelectTemplate}
              onToggleFavourite={handleToggleFavourite}
              onOpenProject={(id) => handleOpenProject(id)}
              onViewAllProjects={() => setPage('projects')}
            />
          )}

          {page === 'templates' && (
            <TemplateLibraryPage
              templates={TEMPLATE_REGISTRY}
              searchQuery={globalSearch}
              initialCategory={selectedCategory}
              favourites={favourites}
              usageCounts={usageCounts}
              onSearchChange={setGlobalSearch}
              onCategoryChange={setSelectedCategory}
              onToggleFavourite={handleToggleFavourite}
              onPreviewTemplate={handlePreviewTemplate}
              onSelectTemplate={handleSelectTemplate}
            />
          )}

          {page === 'preview' && (() => {
            const tpl = previewTemplateId ? getTemplateById(previewTemplateId) : undefined;
            if (!tpl) {
              return (
                <TemplateLibraryPage
                  templates={TEMPLATE_REGISTRY}
                  searchQuery={globalSearch}
                  initialCategory={selectedCategory}
                  favourites={favourites}
                  usageCounts={usageCounts}
                  onSearchChange={setGlobalSearch}
                  onCategoryChange={setSelectedCategory}
                  onToggleFavourite={handleToggleFavourite}
                  onPreviewTemplate={handlePreviewTemplate}
                  onSelectTemplate={handleSelectTemplate}
                />
              );
            }
            return (
              <TemplatePreviewPage
                template={tpl}
                isFavourite={favourites.includes(tpl.manifest.id)}
                onToggleFavourite={handleToggleFavourite}
                onBack={() => setPage('templates')}
                onSelectTemplate={handleSelectTemplate}
              />
            );
          })()}

          {page === 'projects' && (
            <ProjectManagerPage
              projects={projects}
              searchQuery={globalSearch}
              onCreateNew={() => setPage('templates')}
              onOpenProject={(id) => handleOpenProject(id)}
              onRenameProject={handleRenameProject}
              onDuplicateProject={handleDuplicateProject}
              onDeleteProject={handleDeleteProject}
              onExportProject={(proj) => handleOpenProject(proj.id, true)}
              onBackupAll={handleBackupAll}
              onRestoreBackup={handleRestoreBackup}
            />
          )}

          {page === 'settings' && (
            <SettingsPage
              templates={TEMPLATE_REGISTRY}
              theme={theme}
              onToggleTheme={toggleTheme}
              onBackupAll={handleBackupAll}
              onRestoreBackup={handleRestoreBackup}
              onClearAllData={handleClearAllData}
            />
          )}
        </>
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </AppShell>
  );
}
