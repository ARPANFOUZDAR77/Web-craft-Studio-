import { ProjectRecord, WebsiteTemplate } from '../../types';
import { idbClear, idbDelete, idbGet, idbGetAll, idbPut, STORE_META, STORE_PROJECTS } from '../indexeddb/db';

interface MetaRecord<T = unknown> {
  key: string;
  value: T;
}

const KEY_FAVOURITES = 'favourite_templates';
const KEY_USAGE = 'template_usage_counts';
const KEY_ONBOARDED = 'onboarding_dismissed';

export function generateProjectId(): string {
  return `proj_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function buildProjectFromTemplate(template: WebsiteTemplate, customName?: string): ProjectRecord {
  const defaultData: Record<string, unknown> = {};
  for (const field of template.manifest.fields) {
    if (field.default !== undefined) {
      defaultData[field.name] = structuredClone(field.default);
    } else if (field.type === 'repeatable') {
      defaultData[field.name] = [];
    } else if (field.type === 'checkbox') {
      defaultData[field.name] = false;
    } else {
      defaultData[field.name] = '';
    }
  }

  const now = new Date().toISOString();
  return {
    id: generateProjectId(),
    name: customName?.trim() || `My ${template.manifest.name}`,
    templateId: template.manifest.id,
    templateVersion: template.manifest.version,
    category: template.manifest.category,
    data: defaultData,
    theme: structuredClone(template.manifest.defaultTheme),
    sections: template.manifest.sections.map((s, idx) => ({
      id: s.id,
      label: s.label,
      enabled: s.defaultEnabled !== false,
      order: idx,
      layout: s.defaultLayout || s.layouts?.[0]?.value || 'default',
      background: 'default',
    })),
    images: {},
    siteTitle: customName?.trim() || template.manifest.name,
    siteDescription: template.manifest.description,
    createdAt: now,
    updatedAt: now,
  };
}

export async function listProjects(): Promise<ProjectRecord[]> {
  const all = await idbGetAll<ProjectRecord>(STORE_PROJECTS);
  return all.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

export async function getProject(id: string): Promise<ProjectRecord | undefined> {
  return idbGet<ProjectRecord>(STORE_PROJECTS, id);
}

export async function saveProject(project: ProjectRecord): Promise<ProjectRecord> {
  const updated: ProjectRecord = {
    ...project,
    updatedAt: new Date().toISOString(),
  };
  await idbPut(STORE_PROJECTS, updated);
  return updated;
}

export async function duplicateProject(project: ProjectRecord): Promise<ProjectRecord> {
  const now = new Date().toISOString();
  const copy: ProjectRecord = {
    ...structuredClone(project),
    id: generateProjectId(),
    name: `${project.name} (Copy)`,
    createdAt: now,
    updatedAt: now,
  };
  await idbPut(STORE_PROJECTS, copy);
  return copy;
}

export async function deleteProject(id: string): Promise<void> {
  await idbDelete(STORE_PROJECTS, id);
}

export async function getFavourites(): Promise<string[]> {
  const rec = await idbGet<MetaRecord<string[]>>(STORE_META, KEY_FAVOURITES);
  return rec?.value ?? [];
}

export async function toggleFavourite(templateId: string): Promise<string[]> {
  const current = new Set(await getFavourites());
  if (current.has(templateId)) {
    current.delete(templateId);
  } else {
    current.add(templateId);
  }
  const next = Array.from(current);
  await idbPut<MetaRecord<string[]>>(STORE_META, { key: KEY_FAVOURITES, value: next });
  return next;
}

export async function getTemplateUsage(): Promise<Record<string, number>> {
  const rec = await idbGet<MetaRecord<Record<string, number>>>(STORE_META, KEY_USAGE);
  return rec?.value ?? {};
}

export async function incrementTemplateUsage(templateId: string): Promise<void> {
  const counts = await getTemplateUsage();
  counts[templateId] = (counts[templateId] ?? 0) + 1;
  await idbPut<MetaRecord<Record<string, number>>>(STORE_META, { key: KEY_USAGE, value: counts });
}

export async function getOnboardingDismissed(): Promise<boolean> {
  const rec = await idbGet<MetaRecord<boolean>>(STORE_META, KEY_ONBOARDED);
  return rec?.value === true;
}

export async function setOnboardingDismissed(value: boolean): Promise<void> {
  await idbPut<MetaRecord<boolean>>(STORE_META, { key: KEY_ONBOARDED, value });
}

export interface BackupBundle {
  app: 'WebCraft Studio';
  version: 1;
  exportedAt: string;
  projects: ProjectRecord[];
  favourites: string[];
}

export async function exportBackupJson(): Promise<string> {
  const [projects, favourites] = await Promise.all([listProjects(), getFavourites()]);
  const bundle: BackupBundle = {
    app: 'WebCraft Studio',
    version: 1,
    exportedAt: new Date().toISOString(),
    projects,
    favourites,
  };
  return JSON.stringify(bundle, null, 2);
}

export async function importBackupJson(jsonText: string): Promise<{ importedProjects: number }> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('The selected file is not valid JSON.');
  }
  const bundle = parsed as Partial<BackupBundle>;
  if (!bundle || !Array.isArray(bundle.projects)) {
    throw new Error('Invalid WebCraft Studio backup file.');
  }

  let count = 0;
  for (const proj of bundle.projects) {
    if (!proj || typeof proj !== 'object' || !proj.templateId || !proj.name) continue;
    const now = new Date().toISOString();
    const record: ProjectRecord = {
      ...proj,
      id: typeof proj.id === 'string' && proj.id ? proj.id : generateProjectId(),
      updatedAt: proj.updatedAt || now,
      createdAt: proj.createdAt || now,
      images: proj.images && typeof proj.images === 'object' ? proj.images : {},
      data: proj.data && typeof proj.data === 'object' ? proj.data : {},
      sections: Array.isArray(proj.sections) ? proj.sections : [],
    };
    await idbPut(STORE_PROJECTS, record);
    count += 1;
  }

  if (Array.isArray(bundle.favourites)) {
    const existing = new Set(await getFavourites());
    for (const f of bundle.favourites) {
      if (typeof f === 'string') existing.add(f);
    }
    await idbPut<MetaRecord<string[]>>(STORE_META, { key: KEY_FAVOURITES, value: Array.from(existing) });
  }

  return { importedProjects: count };
}

export async function clearAllStudioData(): Promise<void> {
  await Promise.all([idbClear(STORE_PROJECTS), idbClear(STORE_META)]);
}
