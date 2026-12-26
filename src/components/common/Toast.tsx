import React, { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({
  toast,
  onDismiss,
}) => {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(toast.id), 4200);
    return () => window.clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const Icon =
    toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? AlertCircle : Info;
  const accent =
    toast.type === 'success'
      ? 'text-emerald-600 dark:text-emerald-400'
      : toast.type === 'error'
      ? 'text-red-600 dark:text-red-400'
      : 'text-blue-600 dark:text-blue-400';

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-auto flex items-start gap-3 rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 shadow-lg text-sm text-neutral-900 dark:text-slate-100"
    >
      <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${accent}`} />
      <span className="flex-1 leading-snug">{toast.text}</span>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="text-neutral-400 hover:text-neutral-700 dark:hover:text-slate-200 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
