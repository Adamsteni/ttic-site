import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ExamCentre from './components/ExamCentre.jsx';
import About from './components/About.jsx';
import AcademicTiers from './components/AcademicTiers.jsx';
import Admissions from './components/Admissions.jsx';
import CampusLife from './components/CampusLife.jsx';
import AboutTheSchool from './components/AboutTheSchool.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Lightbox from './components/Lightbox.jsx';
import VisitModal from './components/VisitModal.jsx';
import Toast from './components/Toast.jsx';
import useDarkMode from './hooks/useDarkMode.js';

const TOUR_MESSAGE =
  'Thank you for your interest in Things To Come International Academy. Our Admissions Desk will reach out via phone/WhatsApp shortly.';

export default function App() {
  const [visit, setVisit] = useState({ open: false, tier: 'Pre-Nursery & Nursery' });
  const [toast, setToast] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [dark, toggleDark] = useDarkMode();
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const hideToast = useCallback(() => {
    clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const showToast = useCallback((title, message) => {
    setToast({ title, message });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 6000);
  }, []);

  const openVisit = useCallback((tier) => {
    setVisit({ open: true, tier: tier || 'Pre-Nursery & Nursery' });
  }, []);

  const closeVisit = useCallback(() => {
    setVisit((current) => ({ ...current, open: false }));
  }, []);

  const handleTourSubmitted = useCallback(() => {
    showToast('Campus Tour Request Sent!', TOUR_MESSAGE);
  }, [showToast]);

  const handleDownloadBrochure = useCallback(async () => {
    try {
      const { downloadBrochure } = await import('./utils/brochure.js');
      const ok = await downloadBrochure();
      if (ok) {
        showToast('Admission Guide Downloaded', 'Your one-page PDF admission guide has been saved to your device.');
        return;
      }
    } catch (err) {
      // Fall through to the error toast below
    }
    showToast('Guide Unavailable', 'Something went wrong while creating the PDF. Please try again.');
  }, [showToast]);

  const openLightbox = useCallback((item, index) => {
    setLightbox({ item, index });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const stepLightbox = useCallback((direction) => {
    setLightbox((current) => {
      if (!current) return null;
      const total = current.item.slides.length;
      return { ...current, index: (current.index + direction + total) % total };
    });
  }, []);

  return (
    <>
      <Header onOpenVisit={openVisit} dark={dark} onToggleDark={toggleDark} />

      <main>
        <Hero onOpenVisit={openVisit} onDownloadBrochure={handleDownloadBrochure} />
        <ExamCentre />
        <About />
        <AcademicTiers onOpenVisit={openVisit} />
        <Admissions onDownloadBrochure={handleDownloadBrochure} />
        <CampusLife onOpenLightbox={openLightbox} />
        <AboutTheSchool />
        <Contact onTourSubmitted={handleTourSubmitted} />
      </main>

      <Footer />

      {/* FLOATING WHATSAPP CHAT BUTTON */}
      <a
        href="https://wa.me/2348033666525?text=Hello%20Things%20To%20Come%20International%20Academy%2C%20I%20would%20like%20to%20make%20an%20admission%20enquiry."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Admissions on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-4 py-3.5 rounded-full shadow-xl transition-transform hover:scale-105"
      >
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.49l4.614-1.471A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-2.15 0-4.145-.694-5.771-1.87l-.414-.298-2.738.873.889-2.671-.318-.433A9.776 9.776 0 012.182 12c0-5.414 4.404-9.818 9.818-9.818S21.818 6.586 21.818 12 17.414 21.818 12 21.818z" />
        </svg>
        <span className="hidden sm:inline text-sm">Chat on WhatsApp</span>
      </a>

      <Lightbox lightbox={lightbox} onClose={closeLightbox} onStep={stepLightbox} />
      <VisitModal
        open={visit.open}
        selectedTier={visit.tier}
        onClose={closeVisit}
        onSubmitted={handleTourSubmitted}
      />
      <Toast toast={toast} onClose={hideToast} />
    </>
  );
}
