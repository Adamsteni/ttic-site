const terms = [
  {
    name: 'First Term',
    period: 'Sept – Dec',
    events: [
      ['Resumption Date', 'Mon, 14 Sept', 'text-white'],
      ['Independence Day Parade', 'Wed, 30 Sept', 'text-horizon'],
      ['Open Day & Mid-Term', '29 – 30 Oct', 'text-white'],
      ['End-of-Term Carol & Vacation', 'Fri, 11 Dec', 'text-gold'],
    ],
  },
  {
    name: 'Second Term',
    period: 'Jan – Apr',
    events: [
      ['Resumption Date', 'Mon, 11 Jan', 'text-white'],
      ['Annual Inter-House Sports', 'Sat, 13 Feb', 'text-horizon'],
      ['Open Day & Mid-Term', '25 – 26 Feb', 'text-white'],
      ['Second Term Vacation', 'Fri, 2 Apr', 'text-gold'],
    ],
  },
  {
    name: 'Third Term',
    period: 'Apr – Jul',
    events: [
      ['Resumption Date', 'Mon, 26 Apr', 'text-white'],
      ['Children’s Day & Cultural Fiesta', 'Thu, 27 May', 'text-horizon'],
      ['WAEC / NECO / BECE Exams', 'May – June', 'text-white'],
      ['Graduation & Prize Giving', 'Sat, 24 Jul', 'text-gold'],
    ],
  },
];

export default function TermCalendar() {
  return (
    <section id="calendar" className="py-16 sm:py-24 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-gold text-xs font-bold uppercase tracking-wider">
              Nigerian Academic Session
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-white">
              2026/2027 Term Calendar &amp; Key Events
            </h2>
          </div>
          <p className="text-sm text-horizon max-w-md">
            Aligned with the Federal &amp; State Ministry of Education three-term academic calendar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {terms.map((term) => (
            <div key={term.name} className="bg-white/5 border border-white/15 rounded-3xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <h3 className="font-serif font-bold text-xl text-gold">{term.name}</h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-horizon">{term.period}</span>
              </div>
              <ul className="space-y-3.5 text-sm">
                {term.events.map(([label, date, dateClass]) => (
                  <li key={label} className="flex justify-between gap-4">
                    <span className="text-slate-300">{label}</span>
                    <span className={`font-bold ${dateClass}`}>{date}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
