import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, FileCode2, FolderArchive, X } from 'lucide-react';
import { ProjectRecord, WebsiteTemplate } from '../../types';
import {
  exportProjectAsSingleHtml,
  exportProjectAsZip,
  triggerBlobDownload,
  validateProjectForExport,
} from '../../engines/export-engine/exporter';

interface ExportModalProps {
  open: boolean;
  template: WebsiteTemplate;
  project: ProjectRecord;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  open,
  template,
  project,
  onClose,
  onSuccess,
  onError,
}) => {
  const [exporting, setExporting] = useState<'zip' | 'html' | null>(null);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('');

  const report = useMemo(() => {
    if (!open) return null;
    return validateProjectForExport(template, project);
  }, [open, template, project]);

  if (!open || !report) return null;

  const handleZip = async () => {
    setExporting('zip');
    setProgress(5);
    setStage('Preparing files');
    try {
      const { blob, filename } = await exportProjectAsZip(template, project, (p, s) => {
        setProgress(p);
        setStage(s);
      });
      triggerBlobDownload(blob, filename);
      onSuccess(`Exported ${filename} (${Math.max(1, Math.round(blob.size / 1024))} KB).`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'ZIP export failed.');
    } finally {
      setExporting(null);
      setProgress(0);
      setStage('');
    }
  };

  const handleSingleHtml = async () => {
    setExporting('html');
    setProgress(10);
    setStage('Embedding assets');
    try {
      const { blob, filename } = await exportProjectAsSingleHtml(template, project, (p, s) => {
        setProgress(p);
        setStage(s);
      });
      triggerBlobDownload(blob, filename);
      onSuccess(`Exported standalone ${filename}.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'HTML export failed.');
    } finally {
      setExporting(null);
      setProgress(0);
      setStage('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl border border-neutral-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-neutral-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 id="export-modal-title" className="text-base font-semibold text-neutral-900 dark:text-slate-100">
              Export Website
            </h2>
            <p className="text-xs text-neutral-500 dark:text-slate-400 mt-0.5">
              {project.name} · {template.manifest.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Validation Summary */}
          <div className="rounded-lg border border-neutral-200 dark:border-slate-700 bg-neutral-50 dark:bg-slate-800/50 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-medium">
              {report.valid ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="text-neutral-900 dark:text-slate-100">
                    Ready to export · {report.assetCount} local {report.assetCount === 1 ? 'asset' : 'assets'} verified
                  </span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                  <span className="text-red-700 dark:text-red-400">
                    Export validation found blocking issues
                  </span>
                </>
              )}
            </div>

            {report.issues.length > 0 && (
              <ul className="space-y-1 text-xs text-neutral-600 dark:text-slate-300 pl-6 list-disc">
                {report.issues.map((issue, idx) => (
                  <li key={idx} className={issue.level === 'error' ? 'text-red-600 dark:text-red-400 font-medium' : ''}>
                    {issue.message}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Export Options */}
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={!report.valid || exporting !== null}
              onClick={handleZip}
              className="flex flex-col items-start gap-2 rounded-xl border border-neutral-200 dark:border-slate-700 p-4 text-left hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/20 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between w-full">
                <FolderArchive className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="text-[11px] font-medium text-neutral-500">Recommended</span>
              </div>
              <div className="font-semibold text-sm text-neutral-900 dark:text-slate-100">
                Complete ZIP Package
              </div>
              <p className="text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
                Includes index.html, css/style.css, js/script.js, assets/images/, and a hosting README.txt.
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                <Download className="w-3.5 h-3.5" />
                Download .zip
              </span>
            </button>

            <button
              type="button"
              disabled={!report.valid || !template.manifest.supportsSingleHtml || exporting !== null}
              onClick={handleSingleHtml}
              className="flex flex-col items-start gap-2 rounded-xl border border-neutral-200 dark:border-slate-700 p-4 text-left hover:border-neutral-400 hover:bg-neutral-50 dark:hover:bg-slate-800/70 disabled:opacity-50 transition-colors cursor-pointer"
            >
              <FileCode2 className="w-5 h-5 text-neutral-700 dark:text-slate-300" />
              <div className="font-semibold text-sm text-neutral-900 dark:text-slate-100">
                Single HTML File
              </div>
              <p className="text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">
                {template.manifest.supportsSingleHtml
                  ? 'Embeds all CSS, JavaScript, and local images into one portable .html file.'
                  : template.manifest.singleHtmlNote || 'This template requires separate assets and should be exported as a ZIP.'}
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-800 dark:text-slate-200">
                <Download className="w-3.5 h-3.5" />
                Download .html
              </span>
            </button>
          </div>

          {exporting && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-neutral-600 dark:text-slate-400">
                <span>{stage}</span>
                <span className="font-mono tabular-nums">{progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-slate-400">
            Host anywhere for free: drag the extracted ZIP folder onto Netlify Drop, push to GitHub Pages, deploy on Vercel, or upload to any static host. External social or map links entered by you require internet access when opened.
          </p>
        </div>
      </div>
    </div>
  );
};
