import React from 'react';
import {
  AlertCircle,
  ExternalLink,
  Eye,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { FormActionConfig, FormActionMode } from '../../types';

interface FormsPanelProps {
  hasForms: boolean;
  config?: FormActionConfig;
  suggestedEmail?: string;
  onChange: (next: FormActionConfig) => void;
}

const MODES: Array<{
  id: FormActionMode;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'mailto',
    label: 'Email App (mailto)',
    description: 'Opens the visitor’s email app with form details prefilled.',
    icon: Mail,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Message',
    description: 'Opens a WhatsApp chat with the submitted details ready to send.',
    icon: MessageCircle,
  },
  {
    id: 'endpoint',
    label: 'Form Service URL (POST)',
    description: 'Connect Formspree, Web3Forms, Google Apps Script, or your own server.',
    icon: Send,
  },
  {
    id: 'external',
    label: 'Booking / External Link',
    description: 'Send visitors to a Google Form, Calendly, or reservation page.',
    icon: ExternalLink,
  },
  {
    id: 'demo',
    label: 'Preview Only (Demo)',
    description: 'No live destination connected; shows an honest preview notice.',
    icon: Eye,
  },
];

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidHttpUrl(value: string): boolean {
  return /^https?:\/\/\S+$/i.test(value.trim());
}

export const FormsPanel: React.FC<FormsPanelProps> = ({
  hasForms,
  config,
  suggestedEmail,
  onChange,
}) => {
  const current: FormActionConfig = config ?? { mode: 'demo' };
  const mode: FormActionMode = current.mode ?? 'demo';

  const update = (patch: Partial<FormActionConfig>) => {
    onChange({ ...current, ...patch });
  };

  const isSuggestedPlaceholder = Boolean(
    suggestedEmail && /\.example$/i.test(suggestedEmail.trim())
  );

  if (!hasForms) {
    return (
      <div className="space-y-3 text-xs leading-relaxed text-neutral-600 dark:text-slate-400">
        <div className="rounded-lg border border-neutral-200 dark:border-slate-700 bg-neutral-50 dark:bg-slate-800/60 p-3.5">
          <p className="font-medium text-neutral-900 dark:text-slate-100 mb-1">
            No embedded form in this template
          </p>
          <p>
            This template uses direct email, phone, or external registration links instead of a submission form. You can update those links anytime in the <strong className="font-medium text-neutral-800 dark:text-slate-200">Content</strong> tab.
          </p>
        </div>
      </div>
    );
  }

  const emailValue = current.email ?? '';
  const whatsappDigits = (current.whatsapp ?? '').replace(/[^0-9]/g, '');
  const endpointValue = current.endpointUrl ?? '';
  const externalValue = current.externalUrl ?? '';

  const emailInvalid = mode === 'mailto' && emailValue.trim().length > 0 && !isValidEmail(emailValue);
  const whatsappInvalid = mode === 'whatsapp' && whatsappDigits.length > 0 && whatsappDigits.length < 7;
  const endpointInvalid = mode === 'endpoint' && endpointValue.trim().length > 0 && !isValidHttpUrl(endpointValue);
  const externalInvalid = mode === 'external' && externalValue.trim().length > 0 && !isValidHttpUrl(externalValue);

  return (
    <div className="space-y-5">
      <p className="text-xs leading-relaxed text-neutral-600 dark:text-slate-400">
        Exported websites have no built-in server. Choose where RSVP, booking, waitlist, or inquiry form submissions should go when your site is live.
      </p>

      {mode === 'demo' && (
        <div className="flex items-start gap-2 rounded-lg border border-amber-300/80 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
          <span>
            Currently in <strong>Preview Only</strong> mode. Pick Email, WhatsApp, a Form URL, or a Booking Link below before publishing.
          </span>
        </div>
      )}

      {/* Mode Selector */}
      <div className="space-y-2" role="radiogroup" aria-label="Form submission destination">
        {MODES.map((item) => {
          const Icon = item.icon;
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => update({ mode: item.id })}
              className={`w-full text-left flex items-start gap-2.5 p-3 rounded-lg border transition-colors cursor-pointer ${
                active
                  ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/35 dark:border-blue-500'
                  : 'border-neutral-200 dark:border-slate-700 hover:bg-neutral-50 dark:hover:bg-slate-800/70'
              }`}
            >
              <Icon
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  active ? 'text-blue-600 dark:text-blue-400' : 'text-neutral-500 dark:text-slate-400'
                }`}
              />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-900 dark:text-slate-100">
                  {item.label}
                </div>
                <div className="text-[11px] leading-snug text-neutral-500 dark:text-slate-400 mt-0.5">
                  {item.description}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mode-specific configuration fields */}
      <div className="space-y-3.5 pt-3 border-t border-neutral-100 dark:border-slate-800">
        {mode === 'mailto' && (
          <>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="wc-form-email" className="text-xs font-medium text-neutral-700 dark:text-slate-300">
                  Recipient Email
                </label>
                {suggestedEmail && !isSuggestedPlaceholder && emailValue !== suggestedEmail && (
                  <button
                    type="button"
                    onClick={() => update({ email: suggestedEmail })}
                    className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Use template email
                  </button>
                )}
              </div>
              <input
                id="wc-form-email"
                type="email"
                placeholder="you@domain.com"
                value={emailValue}
                onChange={(e) => update({ email: e.target.value })}
                className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
              {emailInvalid && (
                <p className="text-[11px] text-red-600 dark:text-red-400">
                  Enter a valid email address.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="wc-form-subject" className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
                Email Subject
              </label>
              <input
                id="wc-form-subject"
                type="text"
                placeholder="New RSVP / Inquiry"
                value={current.subject ?? ''}
                onChange={(e) => update({ subject: e.target.value })}
                className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </>
        )}

        {mode === 'whatsapp' && (
          <>
            <div className="space-y-1.5">
              <label htmlFor="wc-form-wa" className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
                WhatsApp Number (with country code)
              </label>
              <input
                id="wc-form-wa"
                type="tel"
                placeholder="+91 98765 43210"
                value={current.whatsapp ?? ''}
                onChange={(e) => update({ whatsapp: e.target.value })}
                className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:border-blue-500"
              />
              {whatsappInvalid ? (
                <p className="text-[11px] text-red-600 dark:text-red-400">
                  Include country code and at least 7 digits.
                </p>
              ) : (
                <p className="text-[11px] text-neutral-500 dark:text-slate-400">
                  Example: +91 98765 43210 or +1 555 234 5678
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="wc-form-wa-subject" className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
                Message Heading
              </label>
              <input
                id="wc-form-wa-subject"
                type="text"
                placeholder="New Wedding RSVP"
                value={current.subject ?? ''}
                onChange={(e) => update({ subject: e.target.value })}
                className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </>
        )}

        {mode === 'endpoint' && (
          <>
            <div className="space-y-1.5">
              <label htmlFor="wc-form-endpoint" className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
                POST Endpoint URL
              </label>
              <input
                id="wc-form-endpoint"
                type="url"
                placeholder="https://formspree.io/f/your-id"
                value={endpointValue}
                onChange={(e) => update({ endpointUrl: e.target.value })}
                className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm font-mono focus:outline-none focus:border-blue-500"
              />
              {endpointInvalid ? (
                <p className="text-[11px] text-red-600 dark:text-red-400">
                  Must start with https:// or http://
                </p>
              ) : (
                <p className="text-[11px] leading-snug text-neutral-500 dark:text-slate-400">
                  Works directly with Formspree, Web3Forms, Basin, Getform, Google Apps Script web apps, or your own backend API.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="wc-form-ep-subject" className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
                Submission Subject (optional)
              </label>
              <input
                id="wc-form-ep-subject"
                type="text"
                placeholder="Website Form Submission"
                value={current.subject ?? ''}
                onChange={(e) => update({ subject: e.target.value })}
                className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </>
        )}

        {mode === 'external' && (
          <div className="space-y-1.5">
            <label htmlFor="wc-form-ext" className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
              External Form or Booking URL
            </label>
            <input
              id="wc-form-ext"
              type="url"
              placeholder="https://forms.gle/..."
              value={externalValue}
              onChange={(e) => update({ externalUrl: e.target.value })}
              className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm font-mono focus:outline-none focus:border-blue-500"
            />
            {externalInvalid ? (
              <p className="text-[11px] text-red-600 dark:text-red-400">
                Must start with https:// or http://
              </p>
            ) : (
              <p className="text-[11px] leading-snug text-neutral-500 dark:text-slate-400">
                Paste a Google Form, Calendly, Zomato, Eventbrite, or custom booking link.
              </p>
            )}
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="wc-form-msg" className="block text-xs font-medium text-neutral-700 dark:text-slate-300">
            Custom Confirmation Message (optional)
          </label>
          <textarea
            id="wc-form-msg"
            rows={2}
            placeholder={
              mode === 'demo'
                ? 'Defaults to an honest preview-mode reminder'
                : 'Thank you! We received your request and will reply soon.'
            }
            value={current.successMessage ?? ''}
            onChange={(e) => update({ successMessage: e.target.value })}
            className="w-full rounded-lg border border-neutral-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-slate-400 pt-2 border-t border-neutral-100 dark:border-slate-800">
        Your chosen setting is saved locally with this project and embedded automatically into your exported HTML or ZIP package.
      </p>
    </div>
  );
};
