import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Lightbox({ lightbox, onClose, onStep }) {
  useEffect(() => {
    if (!lightbox) return undefined;
    document.body.classList.add('overflow-hidden');
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('overflow-hidden');
      document.removeEventListener('keydown', handleKey);
    };
  }, [lightbox, onClose, onStep]);

  if (!lightbox) return null;

  const { item, index } = lightbox;
  const { slides, title } = item;
  const multiple = slides.length > 1;

  return (
    <div
      id="lightbox"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-dark/95 dark:bg-[#050B14]/95 backdrop-blur-sm p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery photo slideshow"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <button
        onClick={onClose}
        aria-label="Close photo viewer"
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
      >
        <X className="w-6 h-6" />
      </button>

      {multiple && (
        <button
          onClick={() => onStep(-1)}
          aria-label="Previous photo"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-2xl leading-none transition cursor-pointer"
        >
          &#8249;
        </button>
      )}

      <div className="max-w-5xl w-full flex flex-col items-center gap-4">
        <img
          src={slides[index]}
          alt={`${title} — photo ${index + 1} of ${slides.length}`}
          className="max-h-[76vh] max-w-full object-contain rounded-xl shadow-2xl"
        />
        <div className="flex items-center gap-4 text-white text-center">
          <p className="font-serif font-bold text-sm sm:text-base">{title}</p>
          {multiple && (
            <span className="text-xs font-bold text-gold bg-white/10 px-2.5 py-1 rounded-full">
              {index + 1} / {slides.length}
            </span>
          )}
        </div>
      </div>

      {multiple && (
        <button
          onClick={() => onStep(1)}
          aria-label="Next photo"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-2xl leading-none transition cursor-pointer"
        >
          &#8250;
        </button>
      )}
    </div>
  );
}
