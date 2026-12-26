import { WebsiteTemplate } from '../../types';

export interface TemplateValidationItem {
  templateId: string;
  name: string;
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateTemplateRegistry(templates: WebsiteTemplate[]): {
  total: number;
  validCount: number;
  items: TemplateValidationItem[];
  duplicateIds: string[];
} {
  const seenIds = new Set<string>();
  const duplicateIds: string[] = [];
  const items: TemplateValidationItem[] = [];

  for (const tpl of templates) {
    const errors: string[] = [];
    const warnings: string[] = [];
    const m = tpl.manifest;

    if (!m.id || !/^[a-z0-9-]+$/.test(m.id)) {
      errors.push('Manifest id is missing or contains invalid characters.');
    } else if (seenIds.has(m.id)) {
      errors.push(`Duplicate template id: ${m.id}`);
      duplicateIds.push(m.id);
    } else {
      seenIds.add(m.id);
    }

    if (!m.name?.trim()) errors.push('Template name is missing.');
    if (!m.category?.trim()) errors.push('Template category is missing.');
    if (!m.version?.trim()) warnings.push('Template version is missing.');
    if (!Array.isArray(m.fields) || m.fields.length === 0) {
      warnings.push('No form fields defined in manifest.');
    }
    if (!Array.isArray(m.sections) || m.sections.length === 0) {
      errors.push('Manifest must declare at least one section.');
    }

    const fieldNames = new Set<string>();
    for (const f of m.fields) {
      if (!f.name?.trim()) errors.push('Field with empty name found.');
      if (fieldNames.has(f.name)) errors.push(`Duplicate field name: ${f.name}`);
      fieldNames.add(f.name);
      if (f.type === 'repeatable' && (!f.itemFields || f.itemFields.length === 0)) {
        errors.push(`Repeatable field "${f.name}" is missing itemFields.`);
      }
    }

    if (typeof tpl.renderHtml !== 'function') {
      errors.push('renderHtml function is missing.');
    }
    if (!tpl.css?.trim()) {
      warnings.push('Template CSS is empty.');
    }

    items.push({
      templateId: m.id || 'unknown',
      name: m.name || 'Unnamed Template',
      valid: errors.length === 0,
      errors,
      warnings,
    });
  }

  return {
    total: templates.length,
    validCount: items.filter((i) => i.valid).length,
    items,
    duplicateIds,
  };
}
