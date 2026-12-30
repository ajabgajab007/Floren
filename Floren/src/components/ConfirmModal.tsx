import React from 'react';
import { X } from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/40 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-ivory-300 bg-white p-6 shadow-elevated">
        <div className="flex items-start justify-between gap-4">
          <h3 id="confirm-modal-title" className="font-serif text-xl font-semibold text-charcoal-900">
            {title}
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1 text-charcoal-400 hover:bg-ivory-100 hover:text-charcoal-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">{description}</p>
        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 sm:gap-3">
          <button type="button" onClick={onCancel} className="btn-secondary w-full sm:w-auto">
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={
              variant === 'danger'
                ? 'inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center rounded-lg bg-petal-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8E524A] focus:outline-none focus:ring-2 focus:ring-petal-400/30'
                : 'btn-primary w-full sm:w-auto'
            }
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
