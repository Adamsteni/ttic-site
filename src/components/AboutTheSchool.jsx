import { BookOpen } from 'lucide-react';

export default function AboutTheSchool() {
  return (
    <section id="about-the-school" className="py-16 sm:py-24 bg-navy dark:bg-night-soft text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Founder Portrait */}
          <div className="lg:col-span-5">
            <div className="bg-white/5 border border-white/15 rounded-3xl p-3 sm:p-4 shadow-2xl">
              <div className="rounded-2xl overflow-hidden bg-navy-dark aspect-[3/4]">
                <img
                  src="gallery-images/about-the-founder.jpg"
                  onError={(e) => { e.currentTarget.src = 'https://placehold.co/800x1000/0F294A/F2B705?text=The+Founder'; }}
                  alt="Founder of Things To Come International Academy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-3 pt-4 pb-1 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold font-bold">The Founder</p>
                  <p className="font-serif font-bold text-lg text-white">Things To Come International Academy</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-gold/15 text-gold flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-gold text-xs font-bold uppercase tracking-wider">
              About the School
            </span>

            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-white leading-snug">
              The Story Behind Things To Come International Academy
            </h2>

            <p className="text-slate-200 text-base leading-relaxed">
              Guided by a teacher’s conviction that every child deserves the chance to learn, grow, and discover their potential, Things To Come International Academy opened its doors on <strong className="text-white">8 May 2008</strong>. It began humbly as a crèche with just three children — one girl and two boys.
            </p>

            <p className="text-slate-300 text-base leading-relaxed">
              From that small beginning, the school grew into nursery, primary, and secondary education. Across almost two decades, approximately <strong className="text-white">500 pupils and students</strong> have passed through our classrooms, each nurtured with a commitment to learning, character, and dignity.
            </p>

            <p className="text-slate-300 text-base leading-relaxed">
              Our motto, <em className="font-serif text-gold font-semibold">“First Among Equals”</em>, expresses our belief that every child should strive for excellence while showing respect for others. Sustaining a school for nearly 20 years has demanded sacrifice, perseverance, and continual adaptation — providing resources, developing teachers, supporting families, and keeping pace with changing educational needs so that each learner grows academically, socially, and spiritually.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white/5 border border-white/15 rounded-2xl p-5">
                <p className="font-serif font-bold text-lg text-gold">Founded 8 May 2008</p>
                <p className="text-sm text-horizon mt-1 leading-relaxed">
                  From a three-child crèche to a complete Pre-Nursery, Primary, and Secondary academy.
                </p>
              </div>
              <div className="bg-white/5 border border-white/15 rounded-2xl p-5">
                <p className="font-serif font-bold text-lg text-gold">500+ Learners</p>
                <p className="text-sm text-horizon mt-1 leading-relaxed">
                  Pupils and students shaped by our motto, “First Among Equals,” over 18 years.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-navy font-bold px-6 py-3 rounded-xl shadow-md transition text-sm"
              >
                Get in Touch &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
