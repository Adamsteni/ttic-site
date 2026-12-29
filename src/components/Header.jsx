import { useState } from 'react';
import { Award, CalendarCheck, Clock, Menu, Moon, Phone, Sun } from 'lucide-react';
import SchoolCrest from './SchoolCrest.jsx';

const navLinks = [
  { href: '#about', label: 'About Us' },
  { href: '#tiers', label: 'Academic Tiers' },
  { href: '#admissions', label: 'Admissions' },
  { href: '#campus-life', label: 'Highlights' },
  { href: '#about-the-school', label: 'About the School' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ onOpenVisit, dark, onToggleDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMobileMenu = () => setMenuOpen(false);

  return (
    <>
      {/* TOP UTILITY BAR */}
      <div className="bg-navy dark:bg-night-soft text-white text-xs sm:text-sm py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-horizon">
              <Award className="w-3.5 h-3.5 text-gold" />
              <span>2026/2027 Academic Session Admissions Open</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-slate-200">
            <a href="tel:+2348033666525" className="inline-flex items-center gap-1.5 hover:text-gold transition">
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>+234 803 366 6525</span>
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold" />
              <span>Mon – Fri: 7:45 AM – 2:45 PM</span>
            </span>
          </div>
        </div>
      </div>

      {/* STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-night/95 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center gap-3 group focus:outline-none">
              <div className="w-16 h-12 sm:w-20 sm:h-14 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
                <SchoolCrest />
              </div>
              <div className="leading-tight">
                <span className="block font-serif font-bold text-navy dark:text-white text-sm sm:text-base lg:text-lg tracking-tight">
                  Things To Come
                </span>
                <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  International Academy
                </span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-navy dark:text-slate-200">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-gold transition-colors">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onToggleDark}
                aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={dark ? 'Light mode' : 'Dark mode'}
                className="p-2.5 rounded-xl text-navy dark:text-horizon hover:bg-horizon-soft dark:hover:bg-white/10 border border-slate-200 dark:border-white/15 transition cursor-pointer"
              >
                {dark ? <Sun className="w-5 h-5 text-gold" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => onOpenVisit()}
                className="hidden sm:inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-navy font-bold text-sm px-5 py-2.5 rounded-xl shadow-sm transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book a Visit</span>
              </button>

              <button
                id="mobileMenuBtn"
                aria-label="Toggle Menu"
                onClick={() => setMenuOpen((open) => !open)}
                className="lg:hidden p-2.5 rounded-xl text-navy dark:text-slate-200 hover:bg-horizon-soft dark:hover:bg-white/10 border border-slate-200 dark:border-white/15 transition cursor-pointer"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <div id="mobileMenu" className={`${menuOpen ? '' : 'hidden'} lg:hidden bg-white dark:bg-night-soft border-t border-slate-200 dark:border-white/10 px-4 pt-3 pb-6 space-y-2 shadow-lg`}>
          {[
            ...navLinks.slice(0, 3),
            { href: '#campus-life', label: 'Highlights' },
            { href: '#about-the-school', label: 'About the School' },
            { href: '#contact', label: 'Contact & Location' },
          ].map((link) => (
            <a key={link.label} href={link.href} onClick={closeMobileMenu} className="block px-3 py-2.5 rounded-lg text-navy dark:text-slate-200 font-semibold hover:bg-horizon-soft dark:hover:bg-white/10">
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              onClick={() => { closeMobileMenu(); onOpenVisit(); }}
              className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-navy font-bold py-3 rounded-xl shadow-sm cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Schedule a Campus Tour</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
