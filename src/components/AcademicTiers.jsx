import { Blocks, BookOpenCheck, CheckCircle2, GraduationCap } from 'lucide-react';

const tiers = [
  {
    id: 'Pre-Nursery & Nursery',
    age: 'Ages 1 – 5 Years',
    icon: Blocks,
    headerClass: 'bg-horizon-soft border-b border-horizon',
    cardClass: 'border-horizon',
    iconBoxClass: 'bg-horizon text-navy',
    agePillClass: 'bg-white text-navy',
    titleClass: 'text-navy',
    subtitleClass: 'text-slate-600',
    title: 'Pre-Nursery & Nursery',
    subtitle: 'Crèche • Playgroup • Nursery 1 & 2',
    description: 'A warm, colourful, and secure Montessori-inspired early years sanctuary where curiosity is sparked through structured play, phonics, and gentle social nurturing.',
    features: [
      'Jolly Phonics & early numeracy foundations',
      'Dedicated female minders & child-safe play area',
      'Creative arts, rhymes, storytelling & etiquette',
      'Daily rest time and quiet corners for younger learners',
    ],
    checkClass: 'text-sky-600',
    buttonText: 'Enquire About Early Years',
    buttonClass: 'bg-horizon-soft hover:bg-horizon text-navy',
  },
  {
    id: 'Primary School',
    age: 'Ages 5 – 11 Years',
    icon: BookOpenCheck,
    headerClass: 'bg-gold-soft border-b border-gold/50',
    cardClass: 'border-gold shadow-md',
    iconBoxClass: 'bg-gold text-navy',
    agePillClass: 'bg-white text-navy',
    titleClass: 'text-navy',
    subtitleClass: 'text-slate-600',
    title: 'Primary School',
    subtitle: 'Basic 1 – Basic 6 (Lower & Upper Primary)',
    description: 'Building strong literacy, analytical mathematics, and scientific curiosity while instilling discipline, public speaking confidence, and civic responsibility.',
    features: [
      'Enriched NERDC curriculum + Quantitative & Verbal Reasoning',
      'Hands-on ICT, coding basics & elementary science',
      'French language, Nigerian languages & Creative Arts',
      'Thorough National & State Common Entrance preparation',
    ],
    checkClass: 'text-amber-600',
    buttonText: 'Enquire About Primary',
    buttonClass: 'bg-gold hover:bg-gold-hover text-navy',
  },
  {
    id: 'Secondary School',
    age: 'Ages 11 – 17 Years',
    icon: GraduationCap,
    headerClass: 'bg-navy text-white',
    cardClass: 'border-navy',
    iconBoxClass: 'bg-white/15 text-gold',
    agePillClass: 'bg-white/15 text-gold',
    titleClass: 'text-white',
    subtitleClass: 'text-horizon',
    title: 'Secondary School',
    subtitle: 'Junior (JSS 1–3) & Senior (SSS 1–3)',
    description: 'Academic depth, leadership mentoring, and rigorous examination mastery preparing teenagers for excellence in national and international tertiary institutions.',
    features: [
      'Dedicated Science, Commercial & Humanities streams',
      'Equipped Physics, Chemistry, Biology & ICT laboratories',
      'Intensive coaching for BECE, WAEC, NECO & JAMB UTME',
      'Debate club, JETS club, leadership prefectship & career guidance',
    ],
    checkClass: 'text-navy',
    buttonText: 'Enquire About Secondary',
    buttonClass: 'bg-navy hover:bg-navy-light text-white',
  },
];

export default function AcademicTiers({ onOpenVisit }) {
  return (
    <section id="tiers" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-gold-soft text-navy text-xs font-bold uppercase tracking-wider">
            Three Distinct Learning Stages
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-4xl text-navy">
            Tailored Education for Every Stage of Childhood
          </h2>
          <p className="text-slate-600 text-base">
            Each school section operates in its own dedicated wing with age-appropriate classrooms, specialist teachers, and tailored learning methodologies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div key={tier.id} className={`flex flex-col rounded-3xl border-2 bg-white shadow-sm hover:shadow-xl transition-all overflow-hidden ${tier.cardClass}`}>
                <div className={`p-6 ${tier.headerClass}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${tier.agePillClass}`}>{tier.age}</span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tier.iconBoxClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className={`font-serif font-bold text-xl ${tier.titleClass}`}>{tier.title}</h3>
                  <p className={`text-xs font-semibold mt-1 ${tier.subtitleClass}`}>{tier.subtitle}</p>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600 leading-relaxed">{tier.description}</p>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${tier.checkClass}`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => onOpenVisit(tier.id)}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition cursor-pointer ${tier.buttonClass}`}
                  >
                    {tier.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
