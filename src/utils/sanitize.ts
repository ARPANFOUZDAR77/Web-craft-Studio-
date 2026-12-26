import { StoredImage } from '../types';

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB raw limit before compression
const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeAttr(value: unknown): string {
  return escapeHtml(value).replace(/`/g, '&#96;');
}

export function safeUrl(value: unknown): string {
  if (typeof value !== 'string') return '#';
  const trimmed = value.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('#') || trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
    return escapeAttr(trimmed);
  }
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(trimmed)) {
    return trimmed;
  }
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) {
    return escapeAttr(trimmed);
  }
  return '#';
}

export function slugifyFilename(name: string, fallback = 'my-website'): string {
  const cleaned = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || fallback;
}

export function sanitizePathSegment(segment: string): string {
  return segment
    .replace(/\.\./g, '')
    .replace(/[/\\:*?"<>|]/g, '-')
    .replace(/^\.+/, '')
    .trim();
}

export function nl2br(value: unknown): string {
  return escapeHtml(value).replace(/\r?\n/g, '<br />');
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return 'Please upload a JPEG, PNG, WebP, or GIF image file.';
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return 'Image exceeds the 8 MB limit. Please choose a smaller file.';
  }
  return null;
}

export async function processImageUpload(file: File, id: string, alt = ''): Promise<StoredImage> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  // Read original as data URL first
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });

  // Skip canvas re-encode for animated GIFs or tiny images under 180KB
  if (file.type === 'image/gif' || file.size < 180 * 1024) {
    return {
      id,
      name: sanitizePathSegment(file.name) || `${id}.png`,
      mimeType: file.type,
      dataUrl: rawDataUrl,
      alt: alt || file.name.replace(/\.[^.]+$/, ''),
      size: file.size,
    };
  }

  // Compress oversized images client-side for IndexedDB & export performance
  try {
    const compressed = await compressDataUrl(rawDataUrl, file.type === 'image/png' ? 'image/png' : 'image/jpeg', 1600, 0.82);
    const approxBytes = Math.round((compressed.length * 3) / 4);
    return {
      id,
      name: sanitizePathSegment(file.name) || `${id}.jpg`,
      mimeType: file.type === 'image/png' ? 'image/png' : 'image/jpeg',
      dataUrl: compressed,
      alt: alt || file.name.replace(/\.[^.]+$/, ''),
      size: approxBytes,
    };
  } catch {
    return {
      id,
      name: sanitizePathSegment(file.name) || `${id}.jpg`,
      mimeType: file.type,
      dataUrl: rawDataUrl,
      alt: alt || file.name.replace(/\.[^.]+$/, ''),
      size: file.size,
    };
  }
}

function compressDataUrl(dataUrl: string, targetMime: string, maxWidth: number, quality: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas unavailable'));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL(targetMime, quality));
    };
    img.onerror = () => reject(new Error('Failed to decode image'));
    img.src = dataUrl;
  });
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
