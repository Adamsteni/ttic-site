import { Calendar, X } from 'lucide-react';

export default function VisitModal({ open, selectedTier, onClose, onSubmitted }) {
  if (!open) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    onClose();
    onSubmitted();
  };

  return (
    <div
      id="visitModal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/75 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white dark:bg-night-card rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-white/10 relative animate-fadeIn">
        <button
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-soft dark:bg-gold/15 text-navy dark:text-gold text-xs font-bold mb-2">
          <Calendar className="w-3.5 h-3.5" />
          <span>Campus Visit Booking</span>
        </div>
        <h3 className="font-serif font-bold text-2xl text-navy dark:text-white mb-1">Book a School Tour</h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5">
          Visit Things To Come International Academy in person. No commitment required.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-navy dark:text-slate-200 uppercase tracking-wider mb-1">Parent / Guardian Name *</label>
            <input
              type="text"
              required
              placeholder="Full Name"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-night dark:text-slate-100 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-navy dark:focus:border-gold"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-navy dark:text-slate-200 uppercase tracking-wider mb-1">Phone / WhatsApp *</label>
              <input
                type="tel"
                required
                placeholder="0803 000 0000"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-night dark:text-slate-100 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-navy dark:focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy dark:text-slate-200 uppercase tracking-wider mb-1">School Section *</label>
              <select
                defaultValue={selectedTier || 'Pre-Nursery & Nursery'}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-sm bg-white dark:bg-night dark:text-slate-100 focus:outline-none focus:border-navy dark:focus:border-gold"
              >
                <option value="Pre-Nursery & Nursery">Pre-Nursery &amp; Nursery</option>
                <option value="Primary School">Primary School</option>
                <option value="Secondary School">Secondary School</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy dark:text-slate-200 uppercase tracking-wider mb-1">Preferred Visit Date</label>
            <input
              type="date"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-night dark:text-slate-100 text-sm focus:outline-none focus:border-navy dark:focus:border-gold"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gold hover:bg-gold-hover text-navy font-bold py-3 rounded-xl shadow-md transition cursor-pointer text-sm"
          >
            Submit Visit Request
          </button>
        </form>
      </div>
    </div>
  );
}
