import React from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { StoredImage } from '../../types';
import { formatBytes, processImageUpload } from '../../utils/sanitize';

interface ImagesPanelProps {
  images: Record<string, StoredImage>;
  onUpload: (image: StoredImage) => void;
  onUpdateAlt: (id: string, alt: string) => void;
  onRemove: (id: string) => void;
  onError: (message: string) => void;
}

export const ImagesPanel: React.FC<ImagesPanelProps> = ({
  images,
  onUpload,
  onUpdateAlt,
  onRemove,
  onError,
}) => {
  const entries = Object.values(images);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>, replaceId?: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const id = replaceId || `img_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const processed = await processImageUpload(file, id, file.name.replace(/\.[^.]+$/, ''));
      onUpload(processed);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Could not process image.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-dashed border-neutral-300 dark:border-slate-600 text-xs font-medium text-neutral-700 dark:text-slate-200 hover:bg-neutral-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
        <ImagePlus className="w-4 h-4" />
        Upload Image (JPEG, PNG, WebP)
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          onChange={(e) => handleFile(e)}
        />
      </label>

      {entries.length === 0 ? (
        <p className="text-xs leading-relaxed text-neutral-500 dark:text-slate-400">
          Uploaded images are compressed locally and stored inside your browser&rsquo;s IndexedDB. They are automatically bundled into your exported website.
        </p>
      ) : (
        <div className="space-y-3">
          {entries.map((img) => (
            <div
              key={img.id}
              className="rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 overflow-hidden"
            >
              <div className="aspect-[16/9] bg-neutral-100 dark:bg-slate-900 overflow-hidden">
                <img src={img.dataUrl} alt={img.alt} className="w-full h-full object-cover" />
              </div>
              <div className="p-2.5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500 dark:text-slate-400">
                  <span className="truncate font-medium text-neutral-800 dark:text-slate-200">{img.name}</span>
                  <span className="tabular-nums shrink-0">{formatBytes(img.size)}</span>
                </div>
                <input
                  type="text"
                  value={img.alt}
                  onChange={(e) => onUpdateAlt(img.id, e.target.value)}
                  placeholder="Image alt text"
                  className="w-full rounded border border-neutral-200 dark:border-slate-700 bg-neutral-50 dark:bg-slate-900 px-2 py-1 text-xs"
                />
                <div className="flex items-center justify-between gap-2 pt-1">
                  <label className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                    Replace
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="sr-only"
                      onChange={(e) => handleFile(e, img.id)}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => onRemove(img.id)}
                    className="inline-flex items-center gap-1 text-[11px] text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
