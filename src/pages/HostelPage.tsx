import { Link } from 'react-router-dom';
import { Home, Bus, ShieldCheck, HeartPulse, Droplets, Camera, CheckCircle2, Clock, Utensils, Users, ChevronRight, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolInfo';
import { HostelTransport } from '../components/sections/HostelTransport';

interface HostelPageProps {
  onOpenTourModal: () => void;
}

export function HostelPage({ onOpenTourModal }: HostelPageProps) {
  const dailySchedule = [
    { time: "06:00 AM", event: "Wake-up & Personal Hygiene", detail: "Warden wake-up chime, morning freshening up" },
    { time: "06:30 AM", event: "Morning Physical Training & Yoga", detail: "Outdoor fitness, stretching & pranayama on the athletic field" },
    { time: "07:30 AM", event: "Wholesome Breakfast & Milk", detail: "Fresh hot vegetarian breakfast, milk, sprouts & seasonal fruits" },
    { time: "08:15 AM", event: "School Assembly & Academic Hours", detail: "Classes, laboratory sessions & activity periods" },
    { time: "01:30 PM", event: "Nutritious Lunch & Rest", detail: "Hygienic dining hall meal, structured rest period" },
    { time: "04:30 PM", event: "Evening Sports & Co-Curriculars", detail: "Cricket, football, badminton, martial arts, or hobby clubs" },
    { time: "06:00 PM", event: "Supervised Evening Study Circle", detail: "Dedicated homework and doubt-clearing with resident faculty" },
    { time: "08:00 PM", event: "Nutritious Dinner & Social Hour", detail: "Hot vegetarian dinner, news reading & recreation" },
    { time: "09:30 PM", event: "Night Reading & Lights Out", detail: "Bedtime reflection, peaceful sleep in secure dormitories" },
  ];

  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-white">
      {/* Header */}
      <section className="py-10 sm:py-14 bg-slate-50/70 border-b border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
            <Link to="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-950 font-semibold">Hostel & Day Boarding</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
                <Home className="w-3.5 h-3.5 text-sky-700" />
                <span>Pastoral Care & Transit</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
                A Loving Second Home: Day Boarding & Hostels
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Providing complete pastoral care, structured routines, supervised homework, and wholesome nutrition in our peaceful Chandkhuri campus — ensuring peace of mind for working parents.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onOpenTourModal}
                className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors whitespace-nowrap"
              >
                Inquire Hostel Seats
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Hostel & Transport Showcase Component */}
      <HostelTransport showHeader={false} />

      {/* Daily Routine Schedule Table */}
      <section className="py-16 md:py-20 bg-white">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-800 block mb-1">
              Discipline & Balance
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-blue-950">
              A Day in the Life of a Residential Scholar
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Harmonizing academic studies, sports, spiritual reflection, and rest.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="divide-y divide-slate-100">
              {dailySchedule.map((item, idx) => (
                <div key={idx} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3 w-40 flex-shrink-0">
                    <Clock className="w-4 h-4 text-sky-700" />
                    <span className="font-mono text-xs font-bold text-blue-950">{item.time}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-blue-950 mb-0.5">{item.event}</h4>
                    <p className="text-xs text-slate-500">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Hostel Warden Banner */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 text-center">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-blue-950 mb-2">
            Speak Directly with Our Hostel & Transport Desk
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto mb-6">
            Have questions about bed availability, room amenities, weekend leaves, or bus routes from your location?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:9109186607"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Hostel Warden: 91091-86607</span>
            </a>
            <a
              href="tel:7898211111"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-200 shadow-xs transition-all"
            >
              <Phone className="w-4 h-4 text-sky-700" />
              <span>Admissions Office: 78982-11111</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
