import { CalendarCheck, FileDown, MapPin, ShieldCheck } from 'lucide-react';

const HERO_BACKDROP = 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=80';
const HERO_CARD = 'gallery-images/admissions-open.jpg';

export default function Hero({ onOpenVisit, onDownloadBrochure }) {
  return (
    <section className="relative bg-navy dark:bg-night-soft overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_BACKDROP}
          onError={(e) => { e.currentTarget.src = 'https://placehold.co/1600x900/0F294A/B8D4E8?text=Things+To+Come+International+Academy'; }}
          alt="Students learning in a bright classroom"
          className="w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/80 dark:from-night dark:via-night/95 dark:to-night/80" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-gold/40 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="font-serif italic text-gold text-sm sm:text-base font-bold tracking-wide">
                “Primus inter pares” — First Among Equals
              </span>
            </div>

            <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-[3.25rem] text-white leading-tight">
              Raising Confident Leaders From <span className="text-gold">Pre-Nursery</span> to <span className="text-horizon">Secondary</span>.
            </h1>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
              At <strong className="text-white">Things To Come International Academy</strong>, we combine sound Nigerian and West African curriculum standards (NERDC, BECE, WAEC, NECO &amp; NABTEB) with strong moral character, modern ICT literacy, and individualized care in a serene learning environment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => onOpenVisit()}
                className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-navy font-bold px-7 py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 text-base cursor-pointer"
              >
                <MapPin className="w-5 h-5" />
                <span>Schedule a Campus Tour</span>
              </button>

              <button
                onClick={onDownloadBrochure}
                className="inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white border border-horizon/40 font-semibold px-7 py-4 rounded-xl backdrop-blur-sm transition-all text-base cursor-pointer"
              >
                <FileDown className="w-5 h-5 text-gold" />
                <span>Download Admission Guide</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-xl">
              <div>
                <p className="font-serif font-bold text-2xl sm:text-3xl text-gold">3 Tiers</p>
                <p className="text-xs sm:text-sm text-horizon">Pre-Nursery to SS3</p>
              </div>
              <div>
                <p className="font-serif font-bold text-2xl sm:text-3xl text-white">96%</p>
                <p className="text-xs sm:text-sm text-horizon">National Exam Pass Rate</p>
              </div>
              <div>
                <p className="font-serif font-bold text-2xl sm:text-3xl text-gold">13+</p>
                <p className="text-xs sm:text-sm text-horizon">Clubs &amp; Activities</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-alabaster dark:bg-night-card rounded-3xl p-4 sm:p-5 shadow-2xl border-4 border-white/15">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src={HERO_CARD}
                  onError={(e) => { e.currentTarget.src = 'https://placehold.co/800x600/B8D4E8/0F294A?text=Admissions+Open+for+New+Intake'; }}
                  alt="Teacher guiding students at Things To Come International Academy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-navy/90 dark:bg-night/95 backdrop-blur-md text-white p-3.5 rounded-xl border border-white/10">
                  <p className="text-xs uppercase tracking-wider text-gold font-bold">Admissions Open for New Intake</p>
                  <p className="text-sm font-medium mt-0.5">Crèche • Pre-Nursery • Nursery • Primary • JSS 1–3 • SSS 1–3</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-2 py-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-horizon-soft dark:bg-white/10 flex items-center justify-center text-navy dark:text-gold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy dark:text-white">Government Approved</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Ministry of Education Accredited</p>
                  </div>
                </div>
                <a href="#admissions" className="text-xs font-bold text-navy dark:text-gold underline decoration-gold decoration-2 underline-offset-4 hover:text-navy-light">
                  How to Apply &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
