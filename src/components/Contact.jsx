import { CalendarCheck, Clock, MapPin, Navigation, PhoneCall } from 'lucide-react';

const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9945.414065475612!2d7.344680110187464!3d8.993126880899638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e73d0dc9f3ef5%3A0xd58cdb436aab0fa2!2sThings%20To%20Come%20International%20Academy!5e0!3m2!1sen!2sng!4v1795663486919!5m2!1sen!2sng';

export default function Contact({ onTourSubmitted }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    onTourSubmitted();
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-alabaster">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full bg-horizon-soft text-navy text-xs font-bold uppercase tracking-wider">
                Visit Our Campus
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-4xl text-navy">
                We Would Love to Welcome Your Family
              </h2>
              <p className="text-slate-600 text-base">
                Come experience our warm classrooms, meet our educators, and see why parents trust Things To Come International Academy.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white p-4 rounded-2xl border border-slate-200">
                <div className="w-11 h-11 rounded-xl bg-navy text-gold flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-navy text-sm">School Campus Address</h3>
                  <p className="text-sm text-slate-600 mt-0.5">Opposite Amac MARKET, Benny Rose Road, Lugbe Abuja.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4 rounded-2xl border border-slate-200">
                <div className="w-11 h-11 rounded-xl bg-gold-soft text-navy flex items-center justify-center flex-shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-navy text-sm">Admissions Desk &amp; WhatsApp</h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    <a href="tel:+2348001234567" className="hover:text-navy font-semibold">+234 800 123 4567</a> &nbsp;|&nbsp;
                    <a href="tel:+2348098765432" className="hover:text-navy font-semibold">+234 809 876 5432</a>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Email: admissions@thingstocomeacademy.edu.ng</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4 rounded-2xl border border-slate-200">
                <div className="w-11 h-11 rounded-xl bg-horizon-soft text-navy flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-navy text-sm">Campus Tour &amp; Administrative Hours</h3>
                  <p className="text-sm text-slate-600 mt-0.5">Monday – Friday: 8:00 AM – 4:00 PM</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
              <iframe
                src={MAP_EMBED}
                width="600"
                height="450"
                style={{ border: 0 }}
                className="block w-full h-72 sm:h-80"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Things To Come International Academy location on Google Maps"
              />
              <div className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-horizon-soft border-t border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy text-gold flex items-center justify-center flex-shrink-0">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-navy text-sm">Get Driving Directions</p>
                    <p className="text-xs text-slate-600">Accessible via Major Express Link &bull; Ample Parent Parking</p>
                  </div>
                </div>
                <a
                  href="https://maps.app.goo.gl/vphbDE4PZ3c5YCd89"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-navy text-white text-xs font-bold hover:bg-navy-light transition whitespace-nowrap"
                >
                  Open Map &rarr;
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white p-7 sm:p-9 rounded-3xl border border-slate-200 shadow-lg">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-navy mb-2">
              Schedule a Physical Campus Tour
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Leave your details below and our Admissions Officer will call or send a WhatsApp confirmation for your visit.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">Parent / Guardian Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mr. & Mrs. Adebayo"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-navy focus:ring-2 focus:ring-horizon"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0803 123 4567"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-navy focus:ring-2 focus:ring-horizon"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">Child’s Academic Tier *</label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-navy focus:ring-2 focus:ring-horizon"
                  >
                    <option value="">Select a Section...</option>
                    <option value="Pre-Nursery & Nursery">Pre-Nursery &amp; Nursery</option>
                    <option value="Primary School">Primary School (Basic 1–6)</option>
                    <option value="Junior Secondary">Junior Secondary (JSS 1–3)</option>
                    <option value="Senior Secondary">Senior Secondary (SSS 1–3)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">Preferred Visit Day</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-navy focus:ring-2 focus:ring-horizon"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">Questions or Notes (Optional)</label>
                <textarea
                  rows="3"
                  placeholder="Tell us your child's current class or ask about bus routes, fees, etc."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-navy focus:ring-2 focus:ring-horizon"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-hover text-navy font-bold py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Confirm Campus Visit Request</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
