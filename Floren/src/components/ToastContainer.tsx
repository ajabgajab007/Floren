import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-5 lg:bottom-5 z-50 flex flex-col gap-2.5 sm:w-full sm:max-w-sm"
    >
      {toasts.map((toast) => {
        const styles =
          toast.type === 'error'
            ? 'border-petal-200 bg-white text-charcoal-900'
            : toast.type === 'info'
            ? 'border-ivory-300 bg-white text-charcoal-900'
            : 'border-forest-200 bg-white text-charcoal-900';

        const icon =
          toast.type === 'error' ? (
            <AlertCircle className="h-4.5 w-4.5 text-petal-500 shrink-0 mt-0.5" />
          ) : toast.type === 'info' ? (
            <Info className="h-4.5 w-4.5 text-sage-500 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="h-4.5 w-4.5 text-forest-700 shrink-0 mt-0.5" />
          );

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-elevated animate-fade-in ${styles}`}
          >
            {icon}
            <p className="text-sm leading-snug flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-charcoal-400 hover:text-charcoal-700 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
