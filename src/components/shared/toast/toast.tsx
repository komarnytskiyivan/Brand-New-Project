import { useState } from 'react';
import { Bell, X, CheckCircle, AlertTriangle } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}

const icons: Record<ToastType, React.ElementType> = {
  success: CheckCircle,
  error: AlertTriangle,
  info: Bell,
};

export default function Toast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = (type: ToastType, title: string, message?: string) => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  // Expose globally for imperative use
  (window as unknown as { __toast: typeof addToast }).__toast = addToast;

  const dismiss = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed top-24 right-4 sm:top-5 sm:right-5 z-50 flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        const bg =
          toast.type === 'success'
            ? 'bg-green-500/10 border-green-500/30'
            : toast.type === 'error'
              ? 'bg-red-500/10 border-red-500/30'
              : 'bg-brand-500/10 border-brand-500/30';
        const text =
          toast.type === 'success'
            ? 'text-green-400'
            : toast.type === 'error'
              ? 'text-red-400'
              : 'text-brand-400';

        return (
          <div
            key={toast.id}
            style={{ animation: 'fadeInSlide 0.4s ease-out forwards' }}
            className={`pointer-events-auto flex items-center gap-3 w-[calc(100vw-2rem)] max-w-sm rounded-xl border p-4 ${bg} shadow-lg`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${text}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-white">{toast.title}</div>
              {toast.message && <div className="text-xs text-slate-400 mt-1">{toast.message}</div>}
            </div>
            <button
              onClick={() => dismiss(toast.id)}
              className="ml-2 p-1 text-slate-400 hover:text-white"
              aria-label="Dismiss toast"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
