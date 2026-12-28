import { BookOpen } from 'lucide-react';

export default function AboutTheSchool() {
  return (
    <section id="about-the-school" className="py-16 sm:py-24 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Founder Portrait */}
          <div className="lg:col-span-5">
            <div className="bg-white/5 border border-white/15 rounded-3xl p-3 sm:p-4 shadow-2xl">
              <div className="rounded-2xl overflow-hidden bg-navy-dark aspect-[3/4]">
                <img
                  src="gallery-images/about-the-founder.jpg"
                  onError={(e) => { e.currentTarget.src = 'https://placehold.co/800x1000/0F294A/F2B705?text=About+the+Founder'; }}
                  alt="Founder of Things To Come International Academy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-3 pt-4 pb-1 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold font-bold">About the Founder</p>
                  <p className="font-serif font-bold text-lg text-white">Things To Come International Academy</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-gold/15 text-gold flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/*PLACEHOLDER COPY — replace the paragraphs below with the official Founder / School biography when supplied.*/}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-gold text-xs font-bold uppercase tracking-wider">
              About the School
            </span>

            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-white leading-snug">
              The Story Behind Things To Come International Academy
            </h2>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gold/15 border border-gold/30 text-gold text-xs font-semibold">
              Placeholder text — biography to be added soon
            </div>

            <p className="text-slate-200 text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            <p className="text-slate-300 text-base leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus, nulla gravida orci a odio.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white/5 border border-white/15 rounded-2xl p-5">
                <p className="font-serif font-bold text-lg text-gold">Placeholder Heading</p>
                <p className="text-sm text-horizon mt-1 leading-relaxed">
                  Nam nullam libero quam, euismod sit amet mollis quis, porta quis est. Aliquam erat volutpat.
                </p>
              </div>
              <div className="bg-white/5 border border-white/15 rounded-2xl p-5">
                <p className="font-serif font-bold text-lg text-gold">Placeholder Heading</p>
                <p className="text-sm text-horizon mt-1 leading-relaxed">
                  Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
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
