import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ImagePlus, Plus, Trash2, X } from 'lucide-react';
import { FieldDefinition, ProjectDataMap, StoredImage } from '../../types';
import { processImageUpload } from '../../utils/sanitize';

interface DynamicFormProps {
  fields: FieldDefinition[];
  data: ProjectDataMap;
  images: Record<string, StoredImage>;
  onChange: (name: string, value: unknown) => void;
  onImageUpload: (fieldKey: string, image: StoredImage) => void;
  onImageRemove: (fieldKey: string) => void;
  onError?: (message: string) => void;
  filterSection?: string;
}

export const DynamicForm: React.FC<DynamicFormProps> = ({
  fields,
  data,
  images,
  onChange,
  onImageUpload,
  onImageRemove,
  onError,
  filterSection,
}) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const visibleFields = fields.filter((field) => {
    if (filterSection && field.section !== filterSection) return false;
    if (field.condition) {
      return data[field.condition.field] === field.condition.equals;
    }
    return true;
  });

  if (visibleFields.length === 0) {
    return (
      <p className="text-sm text-neutral-500 dark:text-slate-400 py-4">
        No editable content fields for this section. Use Theme or Layout controls to adjust its appearance.
      </p>
    );
  }

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    targetKey: string,
    onDone: (imgId: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const id = `img_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const processed = await processImageUpload(file, id, file.name.replace(/\.[^.]+$/, ''));
      onImageUpload(processed.id, processed);
      onDone(processed.id);
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      e.target.value = '';
    }
  };

  const renderInput = (
    field: FieldDefinition,
    value: unknown,
    update: (next: unknown) => void,
    keyPrefix: string
  ) => {
    const inputCls =
      'w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-neutral-900 dark:text-slate-100 placeholder:text-neutral-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/35 focus:border-blue-500';
    const isMissingRequired =
      field.required && (value === undefined || value === null || (typeof value === 'string' && !value.trim()));

    switch (field.type) {
      case 'textarea':
        return (
          <>
            <textarea
              rows={3}
              value={typeof value === 'string' ? value : ''}
              onChange={(e) => update(e.target.value)}
              placeholder={field.placeholder}
              className={`${inputCls} resize-y min-h-[76px]`}
            />
            {isMissingRequired && (
              <p className="text-xs text-red-600 dark:text-red-400">This field is required.</p>
            )}
          </>
        );
      case 'select':
        return (
          <select
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => update(e.target.value)}
            className={inputCls}
          >
            {(field.options ?? []).map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      case 'checkbox':
        return (
          <label className="inline-flex items-center gap-2.5 text-sm text-neutral-800 dark:text-slate-200 cursor-pointer py-1">
            <input
              type="checkbox"
              checked={Boolean(value)}
              onChange={(e) => update(e.target.checked)}
              className="w-4 h-4 rounded border-neutral-300 text-blue-600 focus:ring-blue-500"
            />
            <span>{field.label}</span>
          </label>
        );
      case 'color':
        return (
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={typeof value === 'string' && /^#/.test(value) ? value : '#0f172a'}
              onChange={(e) => update(e.target.value)}
              className="w-10 h-9 rounded border border-neutral-200 dark:border-slate-700 cursor-pointer bg-transparent p-0.5"
            />
            <input
              type="text"
              value={typeof value === 'string' ? value : ''}
              onChange={(e) => update(e.target.value)}
              className={`${inputCls} font-mono`}
            />
          </div>
        );
      case 'image': {
        const valStr = typeof value === 'string' ? value : '';
        const resolved = images[valStr]?.dataUrl || (valStr.startsWith('/') || valStr.startsWith('data:') ? valStr : '');
        return (
          <div className="space-y-2">
            {resolved ? (
              <div className="relative rounded-lg overflow-hidden border border-neutral-200 dark:border-slate-700 bg-neutral-100 dark:bg-slate-800 aspect-[16/9] max-h-36">
                <img src={resolved} alt={field.label} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    if (images[valStr]) onImageRemove(valStr);
                    update('');
                  }}
                  aria-label="Remove image"
                  className="absolute top-2 right-2 p-1.5 rounded-md bg-slate-900/80 text-white hover:bg-red-600 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : null}
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-neutral-300 dark:border-slate-600 text-xs font-medium text-neutral-700 dark:text-slate-200 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
              <ImagePlus className="w-4 h-4" />
              <span>{resolved ? 'Replace Image' : 'Upload Image'}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="sr-only"
                onChange={(e) =>
                  handleFileChange(e, keyPrefix, (imgId) => {
                    if (valStr && images[valStr] && valStr !== imgId) {
                      onImageRemove(valStr);
                    }
                    update(imgId);
                  })
                }
              />
            </label>
          </div>
        );
      }
      case 'repeatable': {
        const items = Array.isArray(value) ? (value as Array<Record<string, unknown>>) : [];
        const itemFields = field.itemFields ?? [];
        const itemLabel = field.itemLabel ?? 'Item';

        const addItem = () => {
          const fresh: Record<string, unknown> = {};
          for (const sub of itemFields) {
            fresh[sub.name] = sub.default ?? '';
          }
          const next = [...items, fresh];
          update(next);
          setExpandedItems((prev) => ({ ...prev, [`${keyPrefix}_${next.length - 1}`]: true }));
        };

        const updateItem = (idx: number, subName: string, subVal: unknown) => {
          const next = items.map((it, i) => (i === idx ? { ...it, [subName]: subVal } : it));
          update(next);
        };

        const removeItem = (idx: number) => {
          update(items.filter((_, i) => i !== idx));
        };

        const moveItem = (idx: number, dir: -1 | 1) => {
          const target = idx + dir;
          if (target < 0 || target >= items.length) return;
          const next = [...items];
          [next[idx], next[target]] = [next[target], next[idx]];
          update(next);
        };

        return (
          <div className="space-y-2">
            {items.map((item, idx) => {
              const rowKey = `${keyPrefix}_${idx}`;
              const isOpen = expandedItems[rowKey] ?? idx === 0;
              const previewText =
                String(item[itemFields[0]?.name ?? 'title'] || `${itemLabel} ${idx + 1}`);
              return (
                <div
                  key={rowKey}
                  className="rounded-lg border border-neutral-200 dark:border-slate-700 bg-neutral-50/70 dark:bg-slate-800/50 overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setExpandedItems((prev) => ({ ...prev, [rowKey]: !isOpen }))}
                      className="flex-1 text-left text-xs font-medium text-neutral-800 dark:text-slate-100 truncate cursor-pointer"
                    >
                      {previewText}
                    </button>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveItem(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move item up"
                        className="p-1 text-neutral-500 hover:text-neutral-900 disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItem(idx, 1)}
                        disabled={idx === items.length - 1}
                        aria-label="Move item down"
                        className="p-1 text-neutral-500 hover:text-neutral-900 disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        aria-label={`Remove ${itemLabel}`}
                        className="p-1 text-neutral-500 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  {isOpen && (
                    <div className="p-3 pt-2 border-t border-neutral-200 dark:border-slate-700 space-y-3 bg-white dark:bg-slate-900">
                      {itemFields.map((sub) => (
                        <div key={sub.name} className="space-y-1">
                          {sub.type !== 'checkbox' && (
                            <label className="block text-xs font-medium text-neutral-600 dark:text-slate-400">
                              {sub.label}
                              {sub.required && <span className="text-red-500 ml-0.5">*</span>}
                            </label>
                          )}
                          {renderInput(
                            sub,
                            item[sub.name],
                            (nextVal) => updateItem(idx, sub.name, nextVal),
                            `${rowKey}_${sub.name}`
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <button
              type="button"
              onClick={addItem}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-dashed border-neutral-300 dark:border-slate-600 text-xs font-medium text-neutral-700 dark:text-slate-200 hover:bg-neutral-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add {itemLabel}
            </button>
          </div>
        );
      }
      default: {
        const htmlType =
          field.type === 'social' ? 'url' : field.type;
        return (
          <>
            <input
              type={htmlType}
              value={value === undefined || value === null ? '' : String(value)}
              min={field.min}
              max={field.max}
              onChange={(e) => update(e.target.value)}
              placeholder={field.placeholder}
              className={inputCls}
            />
            {isMissingRequired && (
              <p className="text-xs text-red-600 dark:text-red-400">This field is required.</p>
            )}
          </>
        );
      }
    }
  };

  return (
    <div className="space-y-4">
      {visibleFields.map((field) => (
        <div key={field.name} className="space-y-1.5">
          {field.type !== 'checkbox' && (
            <label className="flex items-center justify-between text-xs font-medium text-neutral-700 dark:text-slate-300">
              <span>
                {field.label}
                {field.required && <span className="text-red-500 ml-0.5">*</span>}
              </span>
            </label>
          )}
          {renderInput(field, data[field.name], (next) => onChange(field.name, next), field.name)}
          {field.helpText && (
            <p className="text-[11px] text-neutral-500 dark:text-slate-500">{field.helpText}</p>
          )}
        </div>
      ))}
    </div>
  );
};
