import { galleryItems } from '../data/gallery.js';
import GallerySlideshow from './GallerySlideshow.jsx';

export default function CampusLife({ onOpenLightbox }) {
  return (
    <section id="campus-life" className="py-16 sm:py-24 bg-white dark:bg-night">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-gold-soft dark:bg-gold/15 text-navy dark:text-gold text-xs font-bold uppercase tracking-wider">
            Highlights
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-4xl text-navy dark:text-white">
            Vibrant Learning Inside &amp; Outside the Classroom
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" id="galleryGrid">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="gallery-item group rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-alabaster dark:bg-night-card shadow-sm"
              data-category={item.category}
            >
              <GallerySlideshow item={item} active onOpenLightbox={onOpenLightbox} />
              <div className="p-5">
                <h3 className="font-serif font-bold text-navy dark:text-white text-base">{item.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
