import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown, GraduationCap, FileText } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';

interface NavbarProps {
  onOpenTourModal: () => void;
}

export function Navbar({ onOpenTourModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [campusLifeOpen, setCampusLifeOpen] = useState(false);
  const location = useLocation();

  const academicsTimeout = useRef<NodeJS.Timeout | null>(null);
  const campusLifeTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setAcademicsOpen(false);
    setCampusLifeOpen(false);
  }, [location.pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [mobileMenuOpen]);

  const handleAcademicsEnter = () => {
    if (academicsTimeout.current) clearTimeout(academicsTimeout.current);
    setAcademicsOpen(true);
  };
  const handleAcademicsLeave = () => {
    academicsTimeout.current = setTimeout(() => setAcademicsOpen(false), 150);
  };

  const handleCampusLifeEnter = () => {
    if (campusLifeTimeout.current) clearTimeout(campusLifeTimeout.current);
    setCampusLifeOpen(true);
  };
  const handleCampusLifeLeave = () => {
    campusLifeTimeout.current = setTimeout(() => setCampusLifeOpen(false), 150);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-200">
      {/* Top Institutional Credential Bar */}
      <div
        className={`bg-slate-50 border-b border-slate-200/90 text-xs text-slate-700 transition-all duration-200 ${
          scrolled ? 'h-0 opacity-0 overflow-hidden py-0' : 'py-2'
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-900 text-[11px] font-semibold tracking-wider uppercase border border-blue-200">
              CBSE Affiliation: {SCHOOL_INFO.affiliation.number}
            </span>
            <span className="hidden lg:inline text-slate-300">•</span>
            <span className="hidden lg:inline text-slate-600 font-medium text-[11px]">
              School Code: {SCHOOL_INFO.affiliation.schoolCode} • English Medium Co-ed • Chandkhuri, Durg (C.G.)
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <a
              href="tel:7898211111"
              className="flex items-center gap-1.5 text-slate-700 hover:text-blue-900 transition-colors font-medium text-xs"
            >
              <Phone className="w-3.5 h-3.5 text-blue-700" />
              <span>Admissions Helpline: <strong>78982-11111</strong></span>
            </a>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="hidden sm:inline text-slate-600 text-xs">
              Mon–Sat: 8:00 AM – 4:00 PM
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`transition-all duration-200 ${
          scrolled
            ? 'bg-white shadow-sm py-2.5 border-b border-slate-200'
            : 'bg-white py-3.5 border-b border-slate-100'
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 flex items-center justify-between gap-4">
          
          {/* Brand Identity - Clean & Single Line School Name */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 flex-shrink-0">
              <img
                src="/LOGO.webp"
                alt="Sun Public School Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-blue-950 whitespace-nowrap">
              SUN PUBLIC SCHOOL
            </span>
          </Link>

          {/* Desktop Navigation Links with Smart Dropdowns */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'text-blue-900 bg-blue-50 font-bold'
                    : 'text-slate-700 hover:text-blue-950 hover:bg-slate-50'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'text-blue-900 bg-blue-50 font-bold'
                    : 'text-slate-700 hover:text-blue-950 hover:bg-slate-50'
                }`
              }
            >
              About Us
            </NavLink>

            {/* Academics Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleAcademicsEnter}
              onMouseLeave={handleAcademicsLeave}
            >
              <NavLink
                to="/academics"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors inline-flex items-center gap-1 ${
                    isActive || academicsOpen
                      ? 'text-blue-900 bg-blue-50 font-bold'
                      : 'text-slate-700 hover:text-blue-950 hover:bg-slate-50'
                  }`
                }
              >
                <span>Academics</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </NavLink>

              {academicsOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <Link
                    to="/academics"
                    className="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-900 transition-colors"
                  >
                    Academic Continuum (Nursery–12th)
                  </Link>
                  <a
                    href="/documents/academic-calendar-2026-27.pdf"
                    download
                    className="block px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  >
                    Academic Calendar 2026–27 (PDF)
                  </a>
                  <a
                    href="/documents/book-list-2026-27.pdf"
                    download
                    className="block px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  >
                    Prescribed NCERT Book List (PDF)
                  </a>
                </div>
              )}
            </div>

            {/* Admissions */}
            <NavLink
              to="/admissions"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'text-blue-900 bg-blue-50 font-bold'
                    : 'text-slate-700 hover:text-blue-950 hover:bg-slate-50'
                }`
              }
            >
              Admissions
            </NavLink>

            {/* Campus Life Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleCampusLifeEnter}
              onMouseLeave={handleCampusLifeLeave}
            >
              <button
                className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors inline-flex items-center gap-1 ${
                  campusLifeOpen
                    ? 'text-blue-900 bg-blue-50 font-bold'
                    : 'text-slate-700 hover:text-blue-950 hover:bg-slate-50'
                }`}
              >
                <span>Campus Life</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {campusLifeOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <Link
                    to="/facilities"
                    className="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-900 transition-colors"
                  >
                    Campus & Facilities
                  </Link>
                  <Link
                    to="/gallery"
                    className="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-900 transition-colors"
                  >
                    Campus & School Photo Gallery
                  </Link>
                  <Link
                    to="/hostel"
                    className="block px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  >
                    Hostel & Day Boarding
                  </Link>
                  <Link
                    to="/houses"
                    className="block px-3 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  >
                    The Four Houses Fraternity
                  </Link>
                </div>
              )}
            </div>

            {/* Mandatory Disclosures */}
            <NavLink
              to="/disclosures"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'text-blue-900 bg-blue-50 font-bold'
                    : 'text-slate-700 hover:text-blue-950 hover:bg-slate-50'
                }`
              }
            >
              Mandatory Disclosures
            </NavLink>

            {/* Contact */}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? 'text-blue-900 bg-blue-50 font-bold'
                    : 'text-slate-700 hover:text-blue-950 hover:bg-slate-50'
                }`
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Right Action CTA - Solid Royal Blue, No Gradients */}
          <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#3969bb] hover:bg-[#2a5298] rounded-xl transition-colors uppercase tracking-wider whitespace-nowrap shadow-sm"
            >
              <GraduationCap className="w-4 h-4 text-white" />
              <span>Apply for 2026–27</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-blue-950 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-xs -z-10 transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          data-lenis-prevent="true"
          className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-2xl py-6 px-6 max-h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain z-50 animate-in slide-in-from-top-4 duration-200"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="flex flex-col gap-2 pb-16">
            <div className="pb-3 mb-2 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs uppercase font-bold tracking-wider text-slate-500">
                CBSE Affiliation: {SCHOOL_INFO.affiliation.number}
              </span>
              <span className="px-2.5 py-0.5 bg-blue-50 text-blue-900 text-[11px] font-bold rounded-full border border-blue-200">
                Session 2026–27
              </span>
            </div>

            <NavLink to="/" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">Home</NavLink>
            <NavLink to="/about" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">About Us</NavLink>
            <NavLink to="/academics" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">Academics</NavLink>
            <NavLink to="/admissions" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">Admissions & Fees</NavLink>
            <NavLink to="/facilities" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">Campus & Facilities</NavLink>
            <NavLink to="/gallery" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">Campus & School Photo Gallery</NavLink>
            <NavLink to="/hostel" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">Hostel & Day Boarding</NavLink>
            <NavLink to="/houses" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">House System</NavLink>
            <NavLink to="/disclosures" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">Mandatory Disclosures</NavLink>
            <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-50">Contact</NavLink>

            <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-2.5">
              <Link
                to="/admissions"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-blue-900 text-white font-bold text-sm rounded-xl shadow-sm hover:bg-blue-800 transition-colors"
              >
                <GraduationCap className="w-4 h-4" />
                Apply for Session 2026–27
              </Link>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTourModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm rounded-xl border border-slate-200 transition-colors"
              >
                Schedule Campus Visit
              </button>

              <a
                href="tel:7898211111"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-50 text-blue-950 font-semibold text-xs rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-700" />
                Direct Admissions Desk: 78982-11111
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
