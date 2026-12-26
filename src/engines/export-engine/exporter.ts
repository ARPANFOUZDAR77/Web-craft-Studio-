import JSZip from 'jszip';
import { ExportValidationIssue, ExportValidationReport, ProjectRecord, WebsiteTemplate } from '../../types';
import { sanitizePathSegment, slugifyFilename } from '../../utils/sanitize';
import { buildCompleteDocument } from '../template-engine/renderer';

function dataUrlToBlob(dataUrl: string): { blob: Blob; ext: string } | null {
  const match = /^data:([^;,]+);base64,(.+)$/s.exec(dataUrl);
  if (!match) return null;
  const mime = match[1];
  const base64 = match[2];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  let ext = 'png';
  if (mime.includes('jpeg') || mime.includes('jpg')) ext = 'jpg';
  else if (mime.includes('webp')) ext = 'webp';
  else if (mime.includes('gif')) ext = 'gif';
  else if (mime.includes('svg')) ext = 'svg';
  return { blob: new Blob([bytes], { type: mime }), ext };
}

async function fetchLocalAssetAsBlob(path: string): Promise<{ blob: Blob; filename: string } | null> {
  if (!path.startsWith('/')) return null;
  try {
    const res = await fetch(path);
    if (!res.ok) return null;
    const blob = await res.blob();
    const parts = path.split('/');
    const filename = sanitizePathSegment(parts[parts.length - 1] || 'asset.jpg');
    return { blob, filename };
  } catch {
    return null;
  }
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read asset.'));
    reader.readAsDataURL(blob);
  });
}

function generateHostingReadme(projectName: string, templateName: string): string {
  return `====================================================================
${projectName}
Generated offline with WebCraft Studio (Template: ${templateName})
====================================================================

FILES INCLUDED
--------------
index.html        Main website document
css/style.css     Complete styling and theme variables
js/script.js      Interactive website functionality
js/wc-three.js    Offline 3D WebGL scene runtime (included on 3D templates)
assets/images/    Local images bundled with your website
README.txt        This guide

PREVIEW LOCALLY
---------------
Double-click index.html to open your website directly in any modern
web browser. No server, login, or internet connection is required for
local content. (Any external links you added, such as social profiles,
Google Maps URLs, WhatsApp links, or form endpoints, require an
internet connection when used.)

HOW TO HOST ONLINE FOR FREE
---------------------------

1. GitHub Pages
   - Create a new public repository on GitHub.
   - Upload all files from this folder (index.html at the root).
   - Open Settings -> Pages -> Source: Deploy from a branch (main / root).
   - Your website will be live at https://<username>.github.io/<repo>/

2. Netlify
   - Visit https://app.netlify.com/drop
   - Drag and drop this extracted folder onto the upload area.
   - Netlify publishes your site immediately with a free HTTPS URL.

3. Vercel
   - Install the Vercel CLI or connect your GitHub repository at vercel.com.
   - Choose Framework Preset: "Other" and deploy the folder root.

4. Traditional Static Web Hosting (cPanel, FTP, S3, Cloudflare Pages)
   - Upload the contents of this folder into your host's public_html/
     or bucket root directory, keeping css/, js/, and assets/ intact.

====================================================================
Created by Arpan Fouzdar · WebCraft Studio.
This exported website belongs 100% to you.
`;
}

export function validateProjectForExport(
  template: WebsiteTemplate,
  project: ProjectRecord
): ExportValidationReport {
  const issues: ExportValidationIssue[] = [];
  const requiredMissing: string[] = [];

  for (const field of template.manifest.fields) {
    if (!field.required) continue;
    const val = project.data[field.name];
    const isEmpty =
      val === undefined ||
      val === null ||
      (typeof val === 'string' && !val.trim()) ||
      (Array.isArray(val) && val.length === 0);
    if (isEmpty) {
      requiredMissing.push(field.label);
      issues.push({
        level: 'warning',
        code: 'REQUIRED_EMPTY',
        message: `Required field "${field.label}" is empty.`,
      });
    }
  }

  const previewDoc = buildCompleteDocument(template, project, {
    inlineAssets: false,
    isPreview: false,
  });

  if (!previewDoc.html.includes('<!doctype html>') || !previewDoc.html.includes('</html>')) {
    issues.push({
      level: 'error',
      code: 'INVALID_HTML',
      message: 'Generated entry HTML document is incomplete.',
    });
  }

  if (!previewDoc.html.includes('css/style.css')) {
    issues.push({
      level: 'error',
      code: 'MISSING_CSS_REF',
      message: 'Stylesheet reference css/style.css is missing from index.html.',
    });
  }

  if (!previewDoc.html.includes('js/script.js')) {
    issues.push({
      level: 'error',
      code: 'MISSING_JS_REF',
      message: 'Script reference js/script.js is missing from index.html.',
    });
  }

  const placeholderMatches = previewDoc.html.match(/\{\{[a-zA-Z0-9_.-]+\}\}/g) ?? [];
  const unresolvedPlaceholders = Array.from(new Set(placeholderMatches));
  if (unresolvedPlaceholders.length > 0) {
    issues.push({
      level: 'error',
      code: 'UNRESOLVED_PLACEHOLDER',
      message: `Found unresolved placeholders: ${unresolvedPlaceholders.join(', ')}`,
    });
  }

  // Warn about static-site forms that are still in preview/demo mode or missing destination details
  if (/<form\b/i.test(previewDoc.html)) {
    const fc = project.formConfig;
    const mode = fc?.mode ?? 'demo';
    if (mode === 'demo') {
      issues.push({
        level: 'warning',
        code: 'FORM_DEMO_MODE',
        message: 'This website includes a form currently set to Preview Only. Open "Forms" in the editor to connect Email, WhatsApp, a Form Service URL, or an external booking link.',
      });
    } else if (mode === 'mailto' && (!fc?.email || !fc.email.includes('@'))) {
      issues.push({
        level: 'warning',
        code: 'FORM_EMAIL_MISSING',
        message: 'Form mode is Email App (mailto), but no valid recipient email is set in the Forms tab.',
      });
    } else if (mode === 'whatsapp' && (fc?.whatsapp ?? '').replace(/[^0-9]/g, '').length < 7) {
      issues.push({
        level: 'warning',
        code: 'FORM_WHATSAPP_MISSING',
        message: 'Form mode is WhatsApp, but no valid phone number with country code is set in the Forms tab.',
      });
    } else if (mode === 'endpoint' && !/^https?:\/\/\S+$/i.test((fc?.endpointUrl ?? '').trim())) {
      issues.push({
        level: 'warning',
        code: 'FORM_ENDPOINT_MISSING',
        message: 'Form mode is Form Service URL (POST), but no valid https:// endpoint is set in the Forms tab.',
      });
    } else if (mode === 'external' && !/^https?:\/\/\S+$/i.test((fc?.externalUrl ?? '').trim())) {
      issues.push({
        level: 'warning',
        code: 'FORM_EXTERNAL_MISSING',
        message: 'Form mode is Booking / External Link, but no valid https:// URL is set in the Forms tab.',
      });
    }
  }

  // Warn about placeholder example emails or registration links left unchanged
  for (const field of template.manifest.fields) {
    const val = project.data[field.name];
    if (typeof val !== 'string') continue;
    const trimmed = val.trim();
    if (field.type === 'email' && /\.example$/i.test(trimmed)) {
      issues.push({
        level: 'warning',
        code: 'PLACEHOLDER_EMAIL',
        message: `Replace the sample email "${trimmed}" in "${field.label}" with your real email address.`,
      });
    } else if (field.type === 'url' && /^https?:\/\/(www\.)?example\.com\/?$/i.test(trimmed)) {
      issues.push({
        level: 'warning',
        code: 'PLACEHOLDER_URL',
        message: `Replace the sample link "${trimmed}" in "${field.label}" with your real booking or registration link.`,
      });
    }
  }

  // Count referenced local images
  const assetRefs = new Set<string>(template.assets ?? []);
  Object.keys(project.images).forEach((k) => assetRefs.add(k));

  return {
    valid: !issues.some((i) => i.level === 'error'),
    issues,
    assetCount: assetRefs.size,
    unresolvedPlaceholders,
    requiredMissing,
  };
}

export async function exportProjectAsZip(
  template: WebsiteTemplate,
  project: ProjectRecord,
  onProgress?: (percent: number, stage: string) => void
): Promise<{ blob: Blob; filename: string }> {
  onProgress?.(10, 'Collecting image assets');
  const zip = new JSZip();
  const folderName = slugifyFilename(project.name || template.manifest.name, 'my-website');
  const root = zip.folder(folderName);
  if (!root) throw new Error('Could not initialize ZIP archive.');

  const imageMap = new Map<string, string>();
  const imagesFolder = root.folder('assets/images');

  // 1. Add user-uploaded images from IndexedDB
  const userImageEntries = Object.entries(project.images);
  for (let i = 0; i < userImageEntries.length; i += 1) {
    const [imgId, img] = userImageEntries[i];
    const parsed = dataUrlToBlob(img.dataUrl);
    if (parsed && imagesFolder) {
      const safeName = `${sanitizePathSegment(imgId)}.${parsed.ext}`;
      imagesFolder.file(safeName, parsed.blob);
      imageMap.set(imgId, `assets/images/${safeName}`);
    }
  }

  // 2. Add built-in local assets referenced by template
  const builtInAssets = Array.from(new Set(template.assets ?? []));
  for (let i = 0; i < builtInAssets.length; i += 1) {
    const assetPath = builtInAssets[i];
    const fetched = await fetchLocalAssetAsBlob(assetPath);
    if (fetched && imagesFolder) {
      imagesFolder.file(fetched.filename, fetched.blob);
      imageMap.set(assetPath, `assets/images/${fetched.filename}`);
    }
  }

  onProgress?.(45, 'Rendering HTML, CSS, and JavaScript');

  const resolveForZip = (value: unknown, fallback = ''): string => {
    if (typeof value === 'string' && value.trim()) {
      const trimmed = value.trim();
      if (imageMap.has(trimmed)) return imageMap.get(trimmed)!;
      if (project.images[trimmed] && imageMap.has(trimmed)) return imageMap.get(trimmed)!;
      if (trimmed.startsWith('data:image/')) return trimmed;
      if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
    }
    if (fallback && imageMap.has(fallback)) return imageMap.get(fallback)!;
    return fallback;
  };

  let threeJsPath: string | undefined;
  if (template.manifest.threejs) {
    const threeAsset = await fetchLocalAssetAsBlob('/vendor/wc-three.js');
    if (threeAsset) {
      root.file('js/wc-three.js', threeAsset.blob);
      threeJsPath = 'js/wc-three.js';
    }
  }

  const doc = buildCompleteDocument(template, project, {
    inlineAssets: false,
    imageResolver: resolveForZip,
    cssPath: 'css/style.css',
    jsPath: 'js/script.js',
    threeJsPath,
    isPreview: false,
  });

  // Also rewrite any leftover root-relative built-in asset paths inside generated HTML
  let finalHtml = doc.html;
  imageMap.forEach((relativeTarget, originalKey) => {
    if (originalKey.startsWith('/')) {
      finalHtml = finalHtml.split(originalKey).join(relativeTarget);
    }
  });

  root.file('index.html', finalHtml);
  root.file('css/style.css', doc.css);
  root.file('js/script.js', doc.js);
  root.file('README.txt', generateHostingReadme(project.name, template.manifest.name));

  // Ensure empty standard asset subdirectories exist for extensibility
  root.folder('assets/fonts');
  root.folder('assets/icons');

  onProgress?.(70, 'Compressing archive');

  const blob = await zip.generateAsync(
    {
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 },
    },
    (metadata) => {
      const scaled = 70 + Math.round(metadata.percent * 0.28);
      onProgress?.(scaled, 'Compressing archive');
    }
  );

  onProgress?.(100, 'Ready');
  return { blob, filename: `${folderName}.zip` };
}

export async function exportProjectAsSingleHtml(
  template: WebsiteTemplate,
  project: ProjectRecord,
  onProgress?: (percent: number, stage: string) => void
): Promise<{ blob: Blob; filename: string }> {
  onProgress?.(15, 'Inlining local images');

  const embeddedMap = new Map<string, string>();
  const builtInAssets = Array.from(new Set(template.assets ?? []));
  for (const assetPath of builtInAssets) {
    const fetched = await fetchLocalAssetAsBlob(assetPath);
    if (fetched) {
      const dataUrl = await blobToDataUrl(fetched.blob);
      embeddedMap.set(assetPath, dataUrl);
    }
  }

  onProgress?.(60, 'Building standalone HTML');

  const resolveForSingle = (value: unknown, fallback = ''): string => {
    if (typeof value === 'string' && value.trim()) {
      const trimmed = value.trim();
      if (project.images[trimmed]) return project.images[trimmed].dataUrl;
      if (embeddedMap.has(trimmed)) return embeddedMap.get(trimmed)!;
      if (trimmed.startsWith('data:image/')) return trimmed;
      if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
    }
    if (fallback && embeddedMap.has(fallback)) return embeddedMap.get(fallback)!;
    return fallback;
  };

  let inlineThreeJsCode: string | undefined;
  if (template.manifest.threejs) {
    const threeAsset = await fetchLocalAssetAsBlob('/vendor/wc-three.js');
    if (threeAsset) {
      inlineThreeJsCode = await threeAsset.blob.text();
    }
  }

  const doc = buildCompleteDocument(template, project, {
    inlineAssets: true,
    imageResolver: resolveForSingle,
    inlineThreeJsCode,
    isPreview: false,
  });

  let finalHtml = doc.html;
  embeddedMap.forEach((dataUrl, originalKey) => {
    if (originalKey.startsWith('/')) {
      finalHtml = finalHtml.split(originalKey).join(dataUrl);
    }
  });

  const filename = `${slugifyFilename(project.name || template.manifest.name, 'my-website')}.html`;
  onProgress?.(100, 'Ready');
  return { blob: new Blob([finalHtml], { type: 'text/html;charset=utf-8' }), filename };
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
