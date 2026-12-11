import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, MapPin, ArrowUp, GraduationCap, ChevronRight } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 text-slate-700 pt-16 pb-10 border-t border-slate-200 relative overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          
          {/* Brand Identity & Affiliation Summary (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-12 h-12 bg-white rounded-xl p-1 border border-slate-200 shadow-sm flex items-center justify-center transition-transform group-hover:scale-105">
                <img
                  src="/LOGO.webp"
                  alt="Sun Public School Official Emblem"
                  className="w-full h-full object-contain filter drop-shadow-xs"
                />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold tracking-tight text-blue-950 leading-tight">
                  SUN PUBLIC SCHOOL
                </h3>
                <p className="text-[11px] font-semibold text-blue-800 tracking-wider uppercase">
                  Chandkhuri, Durg • CBSE Affiliated
                </p>
              </div>
            </Link>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm mb-5 font-normal">
              An institutional sanctuary dedicated to academic excellence, fearless inquiry, and holistic student empowerment. Affiliated to the Central Board of Secondary Education, New Delhi.
            </p>

            {/* Official CBSE Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-amber-200/80 text-xs text-slate-800 shadow-xs mb-3">
              <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>CBSE Affiliation No: <strong className="text-navy-950">{SCHOOL_INFO.affiliation.number}</strong></span>
            </div>

            <div className="text-[11px] text-slate-500 font-medium">
              School Code: {SCHOOL_INFO.affiliation.schoolCode} • Est. {SCHOOL_INFO.established}
            </div>
          </div>

          {/* Quick Multi-Page Links (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-navy-950 mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/about" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                  About Our Vision & Heritage
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                  Academics Continuum (Nursery–12th)
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                  Campus Facilities & Labs
                </Link>
              </li>
              <li>
                <Link to="/hostel" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                  Day Boarding & Residential Hostels
                </Link>
              </li>
              <li>
                <Link to="/houses" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                  Four Houses & Student Life
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                  Campus Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/disclosures" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-slate-400" />
                  Mandatory CBSE Disclosures (Appx. IX)
                </Link>
              </li>
            </ul>
          </div>

          {/* Campus Location & Helplines (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-navy-950 mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              Campus & Helplines
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">Lake View Road, Chandkhuri, Durg, Chhattisgarh — 491001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <a href="tel:7898211111" className="hover:text-navy-950 font-medium">
                  Admissions: 78982-11111
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <a href="tel:9109186607" className="hover:text-navy-950">
                  Hostel / Transport: 91091-86607
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span className="font-mono text-[11px]">{SCHOOL_INFO.contacts.email}</span>
              </li>
            </ul>
          </div>

          {/* Session 2026-27 Desk (2 cols) */}
          <div className="lg:col-span-2 flex flex-col justify-between bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider mb-2">
                Session 2026–27
              </div>
              <h4 className="text-sm font-bold text-navy-950 mb-1.5">
                Admissions Desk
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                Limited seats available from Nursery to Class XII across Science, Commerce & Humanities.
              </p>
            </div>

            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors text-center"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply Online</span>
            </Link>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {SCHOOL_INFO.name}, Chandkhuri, Durg. All rights reserved.
          </div>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <Link to="/disclosures" className="hover:text-navy-950 transition-colors">
              Mandatory CBSE Disclosures
            </Link>
            <span className="text-slate-300">•</span>
            <Link to="/contact" className="hover:text-navy-950 transition-colors">
              Visit Campus
            </Link>
            <span className="text-slate-300">•</span>
            <Link to="/admin" className="hover:text-navy-950 transition-colors text-slate-400">
              Admin Portal
            </Link>
            <span className="text-slate-300">•</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-600 hover:text-amber-700 transition-colors font-medium"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
