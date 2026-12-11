import { Home, Bus, ShieldCheck, HeartPulse, Droplets, Camera, CheckCircle2 } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';

interface HostelTransportProps {
  showHeader?: boolean;
}

export function HostelTransport({ showHeader = true }: HostelTransportProps) {
  return (
    <section id="hostel-transport" className="py-20 md:py-28 bg-slate-50/70 text-slate-800 relative overflow-hidden border-y border-slate-200">
      {/* Background Soft Lighting */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-amber-100/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-sun-100/30 blur-3xl pointer-events-none" />

      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Section Header */}
        {showHeader && (
          <div className="max-w-3xl mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              Safety, Care & Residential Living
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-950 tracking-tight leading-tight">
              A Safe Second Home: Residential Care, Transit & Protection
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Every child at Sun Public School thrives in a secure, hygienic, and deeply caring environment — whether commuting daily on our tracked bus fleet or residing in our supervised campus hostels.
            </p>
          </div>
        )}

        {/* 2 Main Showcase Cards: Hostels vs Transport */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Card 1: Separate Hostels for Boys & Girls */}
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/30 rounded-full blur-2xl group-hover:bg-amber-100/50 transition-colors" />
            
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mb-6">
                <Home className="w-6 h-6" />
              </div>

              <div className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
                Day Boarding & Residential
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 mb-3">
                Separate Hostels for Girls & Boys
              </h3>

              {/* Residential Image Banner */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-6 bg-slate-100 border border-slate-200/80">
                <img
                  src="/assets/images/assembly-courtyard.jpg"
                  alt="Sun Public School Residential Campus"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-slate-900/85 text-white text-[11px] font-semibold">
                  24x7 Supervised Residential Estate & Pastoral Care
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                Dedicated, secure residential blocks for boys and girls offering nutritious hygienic meals, disciplined evening study hours, and 24x7 pastoral supervision by experienced residential wardens.
              </p>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Individual wings with secure warden monitoring & dedicated care</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Hygienic dining facility providing 4 balanced, nutritious vegetarian meals</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Supervised evening prep hours with resident subject faculty assistance</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Recreation room with table tennis, carrom, library, and weekend screening</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Hostel Warden Helpline: <strong className="text-navy-950">91091-86607</strong>
              </span>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
                Full Boarding Available
              </span>
            </div>
          </div>

          {/* Card 2: GPS-Enabled Safe School Bus Fleet */}
          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/30 rounded-full blur-2xl group-hover:bg-amber-100/50 transition-colors" />
            
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mb-6">
                <Bus className="w-6 h-6" />
              </div>

              <div className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
                Transit & Safe Commute
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 mb-3">
                GPS-Tracked Safe School Fleet
              </h3>

              {/* Authentic School Bus Fleet Photo */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-6 bg-slate-100 border border-slate-200/80">
                <img
                  src="/assets/images/transport-bus.jpg"
                  alt="Sun Public School GPS Tracked Bus Fleet"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-slate-900/85 text-white text-[11px] font-semibold">
                  RTO Certified Bus Fleet • Durg & Bhilai Safe Transit
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                Modern fleet of buses servicing extensive routes across Durg, Bhilai, Chandkhuri, and adjoining regions with certified drivers, female conductors, speed governors, and live GPS tracking.
              </p>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Live GPS tracking & emergency speed governing systems in all vehicles</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Mandatory female bus attender on all junior and senior routes</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>RTO-certified fitness certificates & periodic safety audits (Doc 2026-27)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>First-aid equipment and emergency contacts in every transit vehicle</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Transport Desk: <strong className="text-navy-950">91091-86607</strong>
              </span>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
                Extensive Routes
              </span>
            </div>
          </div>

        </div>

        {/* 4 Trust & Health Assurances (Clean light cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex-shrink-0">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-950 mb-1">
                24x7 CCTV Coverage
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Campus-wide high definition surveillance covering entrances, corridors, and grounds.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex-shrink-0">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-950 mb-1">
                RO Drinking Water
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Certified water health testing by Public Health Engineering Dept (PHED, Durg).
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-950 mb-1">
                Fire Safety & NOC
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Certified fire alarms, hydrants, extinguishers, and routine mock evacuation drills.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-start gap-4">
            <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 flex-shrink-0">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-950 mb-1">
                Medical & First Aid
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dedicated campus infirmary with doctor-on-call and hospital tie-up in Durg.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
