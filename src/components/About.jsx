import { BookOpen, Sun } from 'lucide-react';

const pillars = [
  { title: 'Academic Rigor', subtitle: 'WAEC • NECO • NABTEB' },
  { title: 'Moral Uprightness', subtitle: 'Character First' },
  { title: 'Safe Campus', subtitle: '24/7 Security' },
  { title: 'STEM & ICT', subtitle: 'Digital Readiness' },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-alabaster dark:bg-night">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-night-card p-2">
              <img
                src="gallery-images/about-our-academy.jpg"
                onError={(e) => { e.currentTarget.src = 'https://placehold.co/800x600/0F294A/FFFFFF?text=About+Our+Academy'; }}
                alt="Things To Come International Academy — About Our Academy"
                className="w-full h-72 sm:h-80 object-cover rounded-2xl"
              />
            </div>
            <div className="bg-navy dark:bg-night-soft text-white p-6 rounded-2xl shadow-md border-l-4 border-gold">
              <p className="font-serif italic text-gold text-base sm:text-lg mb-2">
                “Every child carries a unique spark. Our duty is to illuminate their mind with knowledge and anchor their character in integrity.”
              </p>
              <p className="text-sm font-bold text-white">— The Proprietor &amp; School Management</p>
              <p className="text-xs text-horizon">Things To Come International Academy</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-horizon-soft dark:bg-white/10 text-navy dark:text-gold text-xs font-bold uppercase tracking-wider">
              <span>About Our Academy</span>
            </div>

            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-navy dark:text-white leading-snug">
              A Seamless Educational Journey Built on Excellence &amp; Discipline
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Founded with a clear mandate to stand <em className="font-serif text-navy dark:text-gold font-semibold">Primus inter pares</em> (First among equals), Things To Come International Academy provides an unbroken continuum of quality education. Parents enjoy peace of mind knowing their children can grow from their very first steps in Pre-Nursery all the way to university readiness in Senior Secondary School within one trusted community.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 pt-2">
              <div className="bg-white dark:bg-night-card p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-gold-soft dark:bg-gold/15 text-navy dark:text-gold flex items-center justify-center mb-4">
                  <Sun className="w-6 h-6 text-amber-600 dark:text-gold" />
                </div>
                <h3 className="font-serif font-bold text-lg text-navy dark:text-white mb-2">Our Vision</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  To be a model citadel of learning in Nigeria, renowned for producing intellectually sound, morally upright, and globally competitive young leaders.
                </p>
              </div>

              <div className="bg-white dark:bg-night-card p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-horizon-soft dark:bg-white/10 text-navy dark:text-gold flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-navy dark:text-gold" />
                </div>
                <h3 className="font-serif font-bold text-lg text-navy dark:text-white mb-2">Our Mission</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  To deliver a balanced blend of the Nigerian and West African curriculum and modern global best practices through dedicated teachers, safe facilities, and strong home-school partnerships.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="bg-white dark:bg-night-card px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 text-center">
                  <p className="font-bold text-navy dark:text-white text-sm">{pillar.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{pillar.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
