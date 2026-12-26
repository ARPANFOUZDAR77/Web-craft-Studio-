import { ProjectRecord, WebsiteTemplate } from '../../types';
import { buildCompleteDocument } from '../template-engine/renderer';

/**
 * Produces a standalone, self-contained HTML string suitable for a sandboxed iframe srcDoc.
 * Local uploaded images are already stored as data URLs; built-in local assets use root-relative paths.
 */
export function buildPreviewHtml(template: WebsiteTemplate, project: ProjectRecord): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin ? window.location.origin : '';
  const threeJsPath = template.manifest.threejs ? `${origin}/vendor/wc-three.js` : undefined;
  const { html } = buildCompleteDocument(template, project, {
    inlineAssets: true,
    threeJsPath,
    isPreview: true,
  });
  return html;
}
