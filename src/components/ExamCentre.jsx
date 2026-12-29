import { Award, GraduationCap } from 'lucide-react';

const exams = [
  { name: 'WAEC', note: 'West African Examinations Council' },
  { name: 'NECO', note: 'National Examinations Council' },
  { name: 'NABTEB', note: 'National Business & Technical Examinations Board' },
];

export default function ExamCentre() {
  return (
    <section id="exam-centre" className="py-12 sm:py-16 bg-navy dark:bg-night-soft text-white border-y border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-gold text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Nigerian &amp; West African Curriculum</span>
            </div>

            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-snug">
              WAEC, NECO &amp; NABTEB Examination Centre
            </h2>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
              We do more than prepare students for national examinations — Things To Come International Academy is also an <strong className="text-gold">examination centre</strong>. Families can trust us for both thorough syllabus coaching and the convenience of sitting these exams right here on campus.
            </p>

            <p className="text-xs sm:text-sm text-horizon flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-gold flex-shrink-0" />
              <span>BECE through SSS3 &bull; Science, Commercial &amp; Humanities streams &bull; JAMB UTME guidance</span>
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {exams.map((exam) => (
              <div
                key={exam.name}
                className="bg-white/5 dark:bg-white/10 border border-gold/40 rounded-2xl px-3 py-5 text-center shadow-lg"
              >
                <p className="font-serif font-black text-xl sm:text-2xl text-gold tracking-wide">{exam.name}</p>
                <p className="text-[10px] sm:text-xs text-horizon mt-1.5 leading-snug">{exam.note}</p>
                <p className="mt-3 inline-block px-2 py-0.5 rounded-full bg-gold text-navy text-[10px] font-bold uppercase tracking-wider">
                  Centre &amp; Prep
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
