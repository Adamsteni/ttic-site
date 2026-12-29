import { useState } from 'react';
import { ChevronDown, Download, FolderCheck } from 'lucide-react';

const steps = [
  {
    title: 'Campus Visit & Enquiry',
    body: 'Book a tour or walk into our school administrative office (Mon–Fri, 8:00 AM – 3:30 PM) to inspect our classrooms and meet our admissions officer.',
  },
  {
    title: 'Obtain Admission Form',
    body: 'Pick up a physical application pack at the school bursary or download our printable admission guide to prepare required documents.',
  },
  {
    title: 'Placement Assessment',
    body: 'Pupils seeking admission into Primary or Secondary classes sit for a friendly diagnostic placement test in English and Mathematics.',
  },
  {
    title: 'Offer & Orientation',
    body: 'Successful candidates receive an official admission letter, fee schedule, uniform collection details, and welcome orientation date.',
  },
];

const documents = [
  'Child’s Birth Certificate or National Population Commission (NPC) attestation',
  '4 recent passport photographs of the child',
  'Immunization record (for Crèche, Pre-Nursery & Nursery)',
  'Last two term report cards & transfer certificate (for transferring Primary/Secondary students)',
];

const faqs = [
  {
    question: 'Is the school a WAEC, NECO and NABTEB examination centre?',
    answer: 'Yes. Things To Come International Academy follows the Nigerian and West African curriculum and is an examination centre for WAEC, NECO and NABTEB. We prepare students thoroughly for these national examinations — as well as BECE and JAMB UTME — and candidates can sit their exams right here on campus.',
  },
  {
    question: 'What are the daily school operating hours?',
    answer: <>Morning assembly begins promptly at <strong>7:45 AM</strong>. School closes at <strong>2:45 PM</strong> from Monday to Thursday and at <strong>1:30 PM</strong> on Fridays.</>,
  },
  {
    question: 'Do you provide school bus transportation?',
    answer: 'Yes. We operate a well-maintained school bus service with a trained attendant, serving major residential estates and adjoining districts. Routes and availability can be confirmed during your campus visit.',
  },
  {
    question: 'How can parents obtain the school fee structure?',
    answer: 'Our tuition fees are competitive and structured transparently by tier (Early Years, Primary, Junior Secondary, and Senior Secondary) with sibling discounts available. Parents can pick up the current term’s fee schedule at the Bursary or request it via our official WhatsApp line.',
  },
  {
    question: 'What co-curricular clubs and activities do you offer?',
    answer: 'Every Wednesday afternoon is dedicated to club activities including JETS (Science & Tech), Literary & Debating Society, Coding & Robotics, Press Club, Music & Drama, Red Cross, Taekwondo, and Football/Athletics.',
  },
];

export default function Admissions({ onDownloadBrochure }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="admissions" className="py-16 sm:py-24 bg-alabaster dark:bg-night border-y border-slate-200/80 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-horizon-soft dark:bg-white/10 text-navy dark:text-gold text-xs font-bold uppercase tracking-wider">
            Simple &amp; Transparent Enrollment
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-4xl text-navy dark:text-white">
            How to Enroll Your Child
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            We believe in personal connection. Our admissions process is straightforward and conducted directly at our administrative office.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, i) => (
            <div key={step.title} className="bg-white dark:bg-night-card p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm relative">
              <div className={`w-10 h-10 rounded-full font-serif font-bold flex items-center justify-center text-lg mb-4 ${i === 3 ? 'bg-gold text-navy' : 'bg-navy dark:bg-navy-light text-gold'}`}>
                {i + 1}
              </div>
              <h3 className="font-serif font-bold text-lg text-navy dark:text-white mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-navy dark:bg-night-soft text-white p-7 sm:p-8 rounded-3xl shadow-lg">
            <div className="inline-flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider mb-3">
              <FolderCheck className="w-4 h-4" />
              <span>Admissions Checklist</span>
            </div>
            <h3 className="font-serif font-bold text-xl sm:text-2xl mb-4">
              Documents Required at Registration
            </h3>
            <p className="text-sm text-horizon mb-6">
              Please bring photocopies of the following items when submitting your completed physical application form:
            </p>

            <ul className="space-y-3.5 text-sm">
              {documents.map((doc) => (
                <li key={doc} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-gold/20 text-gold flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 pt-6 border-t border-white/15">
              <button
                onClick={onDownloadBrochure}
                className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-navy font-bold py-3.5 px-5 rounded-xl transition cursor-pointer text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Printable Prospectus &amp; Checklist</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-navy dark:text-white mb-2">
              Frequently Asked Questions by Parents
            </h3>

            <div className="space-y-3" id="faqContainer">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question} className="bg-white dark:bg-night-card rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="w-full flex items-center justify-between p-5 text-left font-bold text-navy dark:text-white hover:bg-horizon-soft/40 dark:hover:bg-white/5 transition cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown className={`w-5 h-5 text-navy dark:text-gold transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`${isOpen ? '' : 'hidden'} px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/10 pt-3`}>
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
