import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  FileText,
  Image,
  Layers,
  LayoutTemplate,
  Loader2,
  Maximize2,
  Minimize2,
  Monitor,
  Palette,
  Redo2,
  Save,
  Send,
  Settings2,
  SlidersHorizontal,
  Smartphone,
  Tablet,
  Type,
  Undo2,
} from 'lucide-react';
import {
  FormActionConfig,
  PreviewViewport,
  ProjectRecord,
  SectionConfig,
  StoredImage,
  ThemeSettings,
  WebsiteTemplate,
} from '../../types';
import { buildPreviewHtml } from '../../engines/preview-engine/previewBuilder';
import { templateHasForms } from '../../engines/template-engine/renderer';
import { DynamicForm } from '../../components/editor/DynamicForm';
import { ThemePanel } from '../../components/editor/ThemePanel';
import { SectionsPanel } from '../../components/editor/SectionsPanel';
import { ImagesPanel } from '../../components/editor/ImagesPanel';
import { FormsPanel } from '../../components/editor/FormsPanel';
import { LivePreviewFrame } from '../../components/editor/LivePreviewFrame';
import { ExportModal } from '../../components/editor/ExportModal';

interface ProjectEditorPageProps {
  project: ProjectRecord;
  template: WebsiteTemplate;
  onSave: (project: ProjectRecord) => Promise<void>;
  onBack: () => void;
  onToast: (type: 'success' | 'error' | 'info', text: string) => void;
  initialExportOpen?: boolean;
}

type LeftTab = 'sections' | 'content' | 'images' | 'forms' | 'theme' | 'typography' | 'layout' | 'settings';

const LEFT_TABS: Array<{
  id: LeftTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'sections', label: 'Sections', icon: Layers },
  { id: 'content', label: 'Content', icon: FileText },
  { id: 'images', label: 'Images', icon: Image },
  { id: 'forms', label: 'Forms', icon: Send },
  { id: 'theme', label: 'Theme', icon: Palette },
  { id: 'typography', label: 'Type', icon: Type },
  { id: 'layout', label: 'Layout', icon: LayoutTemplate },
  { id: 'settings', label: 'Settings', icon: Settings2 },
];

export const ProjectEditorPage: React.FC<ProjectEditorPageProps> = ({
  project: initialProject,
  template,
  onSave,
  onBack,
  onToast,
  initialExportOpen = false,
}) => {
  const [draft, setDraft] = useState<ProjectRecord>(initialProject);
  const [leftTab, setLeftTab] = useState<LeftTab>('content');
  const [viewport, setViewport] = useState<PreviewViewport>('desktop');
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(
    initialProject.sections[0]?.id ?? null
  );
  const [exportOpen, setExportOpen] = useState(initialExportOpen);
  const [fullPreview, setFullPreview] = useState(false);
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'dirty'>('saved');
  const [mobilePane, setMobilePane] = useState<'editor' | 'preview' | 'inspector'>('editor');
  const [past, setPast] = useState<ProjectRecord[]>([]);
  const [future, setFuture] = useState<ProjectRecord[]>([]);

  const saveTimerRef = useRef<number | null>(null);
  const firstRenderRef = useRef(true);
  const mountedRef = useRef(true);
  const activeIdRef = useRef(initialProject.id);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, []);

  // Sync if user switches to a different project
  useEffect(() => {
    activeIdRef.current = initialProject.id;
    setDraft(initialProject);
    setPast([]);
    setFuture([]);
    setSelectedSectionId(initialProject.sections[0]?.id ?? null);
    setSaveState('saved');
    firstRenderRef.current = true;
  }, [initialProject.id]);

  // Debounced autosave to IndexedDB
  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    if (draft.id !== activeIdRef.current) return;
    setSaveState('dirty');
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(async () => {
      if (!mountedRef.current) return;
      setSaveState('saving');
      try {
        await onSave(draft);
        if (mountedRef.current) setSaveState('saved');
      } catch (err) {
        if (mountedRef.current) {
          onToast('error', err instanceof Error ? err.message : 'Autosave failed.');
          setSaveState('dirty');
        }
      }
    }, 650);
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [draft]);

  const applyDraftUpdate = (updater: (prev: ProjectRecord) => ProjectRecord) => {
    setDraft((prev) => {
      const next = updater(prev);
      if (next === prev) return prev;
      setPast((h) => [...h.slice(-24), prev]);
      setFuture([]);
      return next;
    });
  };

  const handleUndo = () => {
    setPast((h) => {
      if (h.length === 0) return h;
      const previous = h[h.length - 1];
      setFuture((f) => [draft, ...f.slice(0, 24)]);
      setDraft(previous);
      return h.slice(0, -1);
    });
  };

  const handleRedo = () => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0];
      setPast((h) => [...h.slice(-24), draft]);
      setDraft(next);
      return f.slice(1);
    });
  };

  const previewHtml = useMemo(() => buildPreviewHtml(template, draft), [template, draft]);
  const hasForms = useMemo(() => templateHasForms(template, draft), [template, draft]);
  const suggestedEmail = useMemo(() => {
    const emailField = template.manifest.fields.find((f) => f.type === 'email');
    if (!emailField) return undefined;
    const raw = draft.data[emailField.name];
    return typeof raw === 'string' && raw.trim() ? raw.trim() : undefined;
  }, [template, draft.data]);
  const formsNeedSetup = hasForms && (!draft.formConfig || draft.formConfig.mode === 'demo');

  const handleManualSave = async () => {
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    setSaveState('saving');
    try {
      await onSave(draft);
      if (mountedRef.current) {
        setSaveState('saved');
        onToast('success', 'Project saved locally.');
      }
    } catch (err) {
      if (mountedRef.current) {
        onToast('error', err instanceof Error ? err.message : 'Failed to save project.');
        setSaveState('dirty');
      }
    }
  };

  // Keyboard shortcuts: Ctrl/Cmd+S, Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z, Escape for fullscreen
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleManualSave();
      } else if (e.key === 'Escape' && fullPreview) {
        setFullPreview(false);
      } else if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea') {
          e.preventDefault();
          handleUndo();
        }
      } else if (mod && (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))) {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea') {
          e.preventDefault();
          handleRedo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleFieldChange = (name: string, value: unknown) => {
    applyDraftUpdate((prev) => ({
      ...prev,
      data: { ...prev.data, [name]: value },
    }));
  };

  const handleThemeChange = (nextTheme: ThemeSettings) => {
    applyDraftUpdate((prev) => ({ ...prev, theme: nextTheme }));
  };

  const handleImageUpload = (imgId: string, image: StoredImage) => {
    applyDraftUpdate((prev) => ({
      ...prev,
      images: { ...prev.images, [imgId]: image },
    }));
  };

  const handleImageRemove = (imgId: string) => {
    applyDraftUpdate((prev) => {
      const nextImages = { ...prev.images };
      delete nextImages[imgId];
      return { ...prev, images: nextImages };
    });
  };

  const handleToggleSection = (id: string) => {
    applyDraftUpdate((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    }));
  };

  const handleReorderSection = (id: string, dir: -1 | 1) => {
    applyDraftUpdate((prev) => {
      const ordered = [...prev.sections].sort((a, b) => a.order - b.order);
      const idx = ordered.findIndex((s) => s.id === id);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= ordered.length) return prev;
      [ordered[idx], ordered[target]] = [ordered[target], ordered[idx]];
      return {
        ...prev,
        sections: ordered.map((s, i) => ({ ...s, order: i })),
      };
    });
  };

  const handleUpdateSection = (id: string, patch: Partial<SectionConfig>) => {
    applyDraftUpdate((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const handleFormConfigChange = (nextConfig: FormActionConfig) => {
    applyDraftUpdate((prev) => ({
      ...prev,
      formConfig: nextConfig,
    }));
  };

  const selectedSection = draft.sections.find((s) => s.id === selectedSectionId) ?? null;

  return (
    <div className="h-screen flex flex-col bg-neutral-100 dark:bg-slate-950 text-neutral-900 dark:text-slate-100 overflow-hidden">
      {/* Studio Editor Top Bar */}
      <header className="h-14 px-3 sm:px-4 border-b border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-neutral-600 dark:text-slate-300 hover:bg-neutral-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <span className="text-neutral-200 dark:text-slate-700">|</span>
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
            aria-label="Project name"
            className="text-sm font-semibold bg-transparent border border-transparent hover:border-neutral-200 dark:hover:border-slate-700 focus:border-blue-500 rounded px-2 py-1 min-w-0 max-w-[200px] sm:max-w-[280px] truncate focus:outline-none"
          />
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-neutral-400 dark:text-slate-500 whitespace-nowrap">
            {saveState === 'saving' ? (
              <>
                <Loader2 className="w-3 h-3 animate-spin" />
                Saving...
              </>
            ) : saveState === 'dirty' ? (
              'Unsaved changes'
            ) : (
              <>
                <Check className="w-3 h-3 text-emerald-500" />
                Saved locally
              </>
            )}
          </span>
        </div>

        {/* Viewport switcher (Desktop) */}
        <div className="hidden md:inline-flex items-center gap-2">
          <div className="inline-flex items-center p-1 rounded-lg border border-neutral-200 dark:border-slate-700 bg-neutral-50 dark:bg-slate-800/70">
            {(
              [
                { id: 'desktop', icon: Monitor, label: 'Desktop' },
                { id: 'tablet', icon: Tablet, label: 'Tablet' },
                { id: 'mobile', icon: Smartphone, label: 'Mobile' },
              ] as const
            ).map((vp) => {
              const Icon = vp.icon;
              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setViewport(vp.id)}
                  title={`${vp.label} preview`}
                  aria-label={`${vp.label} preview`}
                  className={`p-1.5 rounded-md cursor-pointer ${
                    viewport === vp.id
                      ? 'bg-white dark:bg-slate-700 text-neutral-900 dark:text-white shadow-sm'
                      : 'text-neutral-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setFullPreview((v) => !v)}
            title={fullPreview ? 'Exit full preview' : 'Full-screen preview'}
            aria-label={fullPreview ? 'Exit full preview' : 'Full-screen preview'}
            className="p-2 rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-neutral-600 dark:text-slate-300 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {fullPreview ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handleUndo}
            disabled={past.length === 0}
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
            className="hidden sm:inline-flex p-1.5 rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-neutral-600 dark:text-slate-300 hover:bg-neutral-50 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={future.length === 0}
            title="Redo (Ctrl+Shift+Z)"
            aria-label="Redo"
            className="hidden sm:inline-flex p-1.5 rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-neutral-600 dark:text-slate-300 hover:bg-neutral-50 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleManualSave}
            title="Save (Ctrl+S)"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Save</span>
          </button>
          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </div>
      </header>

      {/* Mobile Pane Switcher */}
      <div className="lg:hidden flex border-b border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
        {(
          [
            { id: 'editor', label: 'Edit' },
            { id: 'preview', label: 'Preview' },
            { id: 'inspector', label: 'Section' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobilePane(tab.id)}
            className={`flex-1 py-2.5 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
              mobilePane === tab.id
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-neutral-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3-Pane Workspace */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* LEFT SIDEBAR: Tool Rail + Active Panel */}
        {!fullPreview && (
        <aside
          className={`${
            mobilePane === 'editor' ? 'flex' : 'hidden'
          } lg:flex w-full lg:w-[360px] shrink-0 border-r border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 min-h-0`}
        >
          {/* Icon Rail */}
          <div className="w-16 shrink-0 border-r border-neutral-200 dark:border-slate-800 flex flex-col items-center py-2 gap-1 overflow-y-auto bg-neutral-50/60 dark:bg-slate-950/40">
            {LEFT_TABS.map((t) => {
              const Icon = t.icon;
              const active = leftTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLeftTab(t.id)}
                  className={`relative w-13 py-2 rounded-lg flex flex-col items-center gap-1 text-[10px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-neutral-200/80 dark:bg-slate-800 text-neutral-900 dark:text-white'
                      : 'text-neutral-500 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t.label}</span>
                  {t.id === 'forms' && formsNeedSetup && (
                    <span
                      className="absolute top-1.5 right-2.5 w-1.5 h-1.5 rounded-full bg-amber-500"
                      title="Form destination not configured yet"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Control Panel */}
          <div className="flex-1 overflow-y-auto p-4 min-w-0">
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-slate-100 mb-4 capitalize">
              {leftTab === 'typography'
                ? 'Typography'
                : leftTab === 'forms'
                ? 'Forms & Bookings'
                : leftTab}
            </h2>

            {leftTab === 'sections' && (
              <SectionsPanel
                sections={draft.sections}
                selectedSectionId={selectedSectionId}
                onSelectSection={(id) => {
                  setSelectedSectionId(id);
                  setMobilePane('inspector');
                }}
                onToggleSection={handleToggleSection}
                onReorder={handleReorderSection}
              />
            )}

            {leftTab === 'content' && (
              <DynamicForm
                fields={template.manifest.fields}
                data={draft.data}
                images={draft.images}
                onChange={handleFieldChange}
                onImageUpload={handleImageUpload}
                onImageRemove={handleImageRemove}
                onError={(msg) => onToast('error', msg)}
              />
            )}

            {leftTab === 'images' && (
              <ImagesPanel
                images={draft.images}
                onUpload={(img) => {
                  handleImageUpload(img.id, img);
                  onToast('success', 'Image added to project library.');
                }}
                onUpdateAlt={(id, alt) => {
                  setDraft((prev) => ({
                    ...prev,
                    images: {
                      ...prev.images,
                      [id]: { ...prev.images[id], alt },
                    },
                  }));
                }}
                onRemove={handleImageRemove}
                onError={(msg) => onToast('error', msg)}
              />
            )}

            {leftTab === 'forms' && (
              <FormsPanel
                hasForms={hasForms}
                config={draft.formConfig}
                suggestedEmail={suggestedEmail}
                onChange={handleFormConfigChange}
              />
            )}

            {leftTab === 'theme' && (
              <ThemePanel
                theme={draft.theme}
                defaultTheme={template.manifest.defaultTheme}
                mode="colors"
                onChange={handleThemeChange}
              />
            )}

            {leftTab === 'typography' && (
              <ThemePanel
                theme={draft.theme}
                defaultTheme={template.manifest.defaultTheme}
                mode="typography"
                onChange={handleThemeChange}
              />
            )}

            {leftTab === 'layout' && (
              <ThemePanel
                theme={draft.theme}
                defaultTheme={template.manifest.defaultTheme}
                mode="layout"
                onChange={handleThemeChange}
              />
            )}

            {leftTab === 'settings' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
                    Website Title (&lt;title&gt;)
                  </label>
                  <input
                    type="text"
                    value={draft.siteTitle ?? draft.name}
                    onChange={(e) => setDraft((prev) => ({ ...prev, siteTitle: e.target.value }))}
                    className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={draft.siteDescription ?? ''}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, siteDescription: e.target.value }))
                    }
                    className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm"
                  />
                </div>
                <div className="pt-3 border-t border-neutral-100 dark:border-slate-800 text-xs text-neutral-500 dark:text-slate-400 space-y-1">
                  <p>Template: {template.manifest.name}</p>
                  <p className="font-mono">Version: {template.manifest.version}</p>
                  <p>Export format: {template.manifest.supportsSingleHtml ? 'ZIP or Single HTML' : 'ZIP only'}</p>
                </div>
              </div>
            )}
          </div>
        </aside>
        )}

        {/* CENTER: Live Sandboxed Preview */}
        <section
          className={`${
            fullPreview || mobilePane === 'preview' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col min-w-0 min-h-0`}
        >
          <div className="flex-1 min-h-0">
            <LivePreviewFrame html={previewHtml} viewport={viewport} title={`${draft.name} live preview`} />
          </div>
        </section>

        {/* RIGHT SIDEBAR: Selected Section Inspector */}
        {!fullPreview && (
        <aside
          className={`${
            mobilePane === 'inspector' ? 'flex' : 'hidden'
          } lg:flex w-full lg:w-[300px] shrink-0 border-l border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex-col min-h-0`}
        >
          <div className="px-4 py-3 border-b border-neutral-200 dark:border-slate-800 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-neutral-500" />
            <h2 className="text-xs font-semibold text-neutral-900 dark:text-slate-100">
              {selectedSection ? `${selectedSection.label} Properties` : 'Section Properties'}
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {!selectedSection ? (
              <p className="text-xs text-neutral-500 dark:text-slate-400">
                Select a section from the Sections panel to customize its visibility, background, and content.
              </p>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <label htmlFor={`sec-vis-${selectedSection.id}`} className="text-xs font-medium text-neutral-700 dark:text-slate-300 cursor-pointer">
                    Visible on page
                  </label>
                  <input
                    id={`sec-vis-${selectedSection.id}`}
                    type="checkbox"
                    checked={selectedSection.enabled}
                    onChange={() => handleToggleSection(selectedSection.id)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
                    Section Background
                  </label>
                  <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-slate-800">
                    {(['default', 'surface', 'accent'] as const).map((bg) => (
                      <button
                        key={bg}
                        type="button"
                        onClick={() => handleUpdateSection(selectedSection.id, { background: bg })}
                        className={`py-1.5 text-[11px] font-medium rounded-md capitalize cursor-pointer ${
                          (selectedSection.background ?? 'default') === bg
                            ? 'bg-white dark:bg-slate-700 text-neutral-900 dark:text-white shadow-sm'
                            : 'text-neutral-500'
                        }`}
                      >
                        {bg}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 dark:border-slate-800">
                  <h3 className="text-xs font-semibold text-neutral-900 dark:text-slate-100 mb-3">
                    Section Content
                  </h3>
                  <DynamicForm
                    fields={template.manifest.fields}
                    data={draft.data}
                    images={draft.images}
                    filterSection={selectedSection.id}
                    onChange={handleFieldChange}
                    onImageUpload={handleImageUpload}
                    onImageRemove={handleImageRemove}
                    onError={(msg) => onToast('error', msg)}
                  />
                </div>
              </>
            )}
          </div>
        </aside>
        )}
      </div>

      <ExportModal
        open={exportOpen}
        template={template}
        project={draft}
        onClose={() => setExportOpen(false)}
        onSuccess={(msg) => onToast('success', msg)}
        onError={(msg) => onToast('error', msg)}
      />
    </div>
  );
};
