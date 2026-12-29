import { CheckCircle, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div
      id="toastBanner"
      className="fixed top-24 right-4 left-4 sm:left-auto sm:max-w-md z-50 flex items-start gap-3 bg-navy dark:bg-night-soft text-white p-4 rounded-2xl shadow-2xl border-l-4 border-gold"
    >
      <div className="w-8 h-8 rounded-full bg-gold/20 text-gold flex items-center justify-center flex-shrink-0 mt-0.5">
        <CheckCircle className="w-5 h-5" />
      </div>
      <div className="flex-1 text-sm">
        <p id="toastTitle" className="font-bold text-white">{toast.title}</p>
        <p id="toastMessage" className="text-xs text-horizon mt-0.5 leading-relaxed">{toast.message}</p>
      </div>
      <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer" aria-label="Dismiss notification">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
