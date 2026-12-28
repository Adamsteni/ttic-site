import { useState } from 'react';
import { galleryFilters, galleryItems } from '../data/gallery.js';
import GallerySlideshow from './GallerySlideshow.jsx';

export default function CampusLife({ onOpenLightbox }) {
  const [filter, setFilter] = useState('all');

  return (
    <section id="campus-life" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-gold-soft text-navy text-xs font-bold uppercase tracking-wider">
              Life at Things To Come
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-navy">
              Vibrant Learning Inside &amp; Outside the Classroom
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" id="galleryFilters">
            {galleryFilters.map((btn) => {
              const isActive = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  onClick={() => setFilter(btn.id)}
                  className={`gallery-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${isActive ? 'bg-navy text-white' : 'bg-slate-100 text-navy hover:bg-horizon-soft'}`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" id="galleryGrid">
          {galleryItems.map((item) => {
            const visible = filter === 'all' || item.category === filter;
            return (
              <div
                key={item.id}
                className={`${visible ? '' : 'hidden'} gallery-item group rounded-2xl overflow-hidden border border-slate-200 bg-alabaster shadow-sm`}
                data-category={item.category}
              >
                <GallerySlideshow item={item} active={visible} onOpenLightbox={onOpenLightbox} />
                <div className="p-5">
                  <h3 className="font-serif font-bold text-navy text-base">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
