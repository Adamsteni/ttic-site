import { useEffect, useState } from 'react';

export default function GallerySlideshow({ item, active, onOpenLightbox }) {
  const { slides, title, alt, badge, badgeClass, fallback, interval = 4000 } = item;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const multiple = slides.length > 1;

  useEffect(() => {
    if (!multiple || !active || hovered) return undefined;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setIndex((current) => (current + 1) % slides.length);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [multiple, active, hovered, interval, slides.length]);

  const step = (event, direction) => {
    event.stopPropagation();
    setIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <div
      className="relative h-56 overflow-hidden bg-navy/5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={slides[index]}
        onError={(e) => { e.currentTarget.src = fallback; }}
        alt={multiple ? `${title} — photo ${index + 1} of ${slides.length}` : alt}
        onClick={() => onOpenLightbox(item, index)}
        className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
      />

      <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold pointer-events-none ${badgeClass}`}>
        {badge}
      </span>

      {multiple && (
        <>
          <span className="slide-counter absolute top-3 right-3 px-2.5 py-1 rounded-full bg-navy/85 text-white text-[11px] font-bold pointer-events-none">
            {index + 1} / {slides.length}
          </span>

          <button
            type="button"
            onClick={(e) => step(e, -1)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-navy/80 hover:bg-navy text-white flex items-center justify-center text-lg leading-none transition cursor-pointer"
          >
            &#8249;
          </button>
          <button
            type="button"
            onClick={(e) => step(e, 1)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-navy/80 hover:bg-navy text-white flex items-center justify-center text-lg leading-none transition cursor-pointer"
          >
            &#8250;
          </button>

        </>
      )}
    </div>
  );
}
