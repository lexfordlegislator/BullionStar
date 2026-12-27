import React from 'react';
import { Bell, CheckCircle2, X } from 'lucide-react';
import { useBullion } from '../context/BullionContext';

export const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = useBullion();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-3 right-3 sm:left-auto sm:right-4 z-50 space-y-2 sm:max-w-sm sm:w-full pointer-events-none no-print">
      {toasts.map((t) => {
        const isSuccess = t.variant === 'success';
        return (
          <div
            key={t.id}
            className={`pointer-events-auto rounded shadow-lg p-3.5 flex items-start gap-3 border ${
              isSuccess
                ? 'bg-emerald-700 text-white border-emerald-500'
                : 'bg-white text-[#1F2937] border-[#D1871B]'
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0 mt-0.5" />
            ) : (
              <Bell className="w-4 h-4 text-[#D1871B] shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-bold ${isSuccess ? 'text-white' : 'text-[#1F2937]'}`}>
                {t.title}
              </p>
              <p
                className={`text-[11px] mt-0.5 leading-snug ${
                  isSuccess ? 'text-emerald-50' : 'text-[#555555]'
                }`}
              >
                {t.body}
              </p>
            </div>
            <button
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className={`shrink-0 ${
                isSuccess
                  ? 'text-white/80 hover:text-white'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
