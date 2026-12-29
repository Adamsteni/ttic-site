import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-dark dark:bg-[#070F1B] text-slate-300 pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-white text-lg">
              Things To Come International Academy
            </h4>
            <p className="font-serif italic text-gold text-sm font-semibold">“Primus inter pares”</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Committed to holistic Pre-Nursery, Primary, and Secondary education that empowers every child to excel academically and morally.
            </p>
          </div>

          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Quick Navigation</h5>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#about" className="hover:text-gold transition">About Our School</a></li>
              <li><a href="#tiers" className="hover:text-gold transition">Academic Tiers</a></li>
              <li><a href="#admissions" className="hover:text-gold transition">Admissions Process</a></li>
              <li><a href="#campus-life" className="hover:text-gold transition">Highlights</a></li>
              <li><a href="#about-the-school" className="hover:text-gold transition">About the School</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">School Divisions</h5>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#tiers" className="hover:text-gold transition">Crèche &amp; Pre-Nursery</a></li>
              <li><a href="#tiers" className="hover:text-gold transition">Nursery 1 &amp; 2</a></li>
              <li><a href="#tiers" className="hover:text-gold transition">Primary School (Basic 1–6)</a></li>
              <li><a href="#tiers" className="hover:text-gold transition">Junior Secondary (JSS 1–3)</a></li>
              <li><a href="#tiers" className="hover:text-gold transition">Senior Secondary (SSS 1–3)</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Get In Touch</h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-1" />
                <span>Opposite Amac MARKET, Benny Rose Road, Lugbe Abuja</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>+234 803 366 6525</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span>admissions@thingstocomeacademy.edu.ng</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; <span id="currentYear">{new Date().getFullYear()}</span> Things To Come International Academy. All Rights Reserved.</p>
          <p className="text-horizon">Pre-Nursery &bull; Primary &bull; Secondary Education</p>
        </div>
      </div>
    </footer>
  );
}
