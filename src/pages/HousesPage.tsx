import { Link } from 'react-router-dom';
import { Flag, Sparkles, Shield, Compass, Lightbulb, Trophy, Award, Users, ChevronRight } from 'lucide-react';
import { SCHOOL_INFO, SchoolHouse } from '../data/schoolInfo';
import { Houses } from '../components/sections/Houses';

interface HousesPageProps {
  onOpenTourModal: () => void;
}

export function HousesPage({ onOpenTourModal }: HousesPageProps) {
  const leadershipRoles = [
    { title: "Head Boy & Head Girl", role: "Elected student leaders representing the school at official functions and coordinating student council matters." },
    { title: "House Captains & Vice Captains", role: "Elected leaders for Tagore, Shivaji, Ashoka, and Raman houses who mobilize participation and foster house spirit." },
    { title: "Sports Captain & Vice Captain", role: "Champions driving inter-house athletic meets, tournaments, morning PT, and outdoor discipline." },
    { title: "Cultural & Discipline Prefects", role: "Overseeing morning assembly coordination, literary debates, fine arts, and campus etiquette." },
  ];

  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-white">
      {/* Header */}
      <section className="py-12 md:py-16 bg-slate-50/70 border-b border-slate-100">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <Link to="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-blue-950 font-semibold">House System</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-200">
              <Flag className="w-3.5 h-3.5 text-sky-700" />
              <span>Fraternity & Character</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
              The Four Houses of Sun Public School
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Every student belongs to a vibrant house fraternity named after India’s iconic thinkers and leaders — Tagore, Shivaji, Ashoka, and Raman. Fostering camaraderie, mutual accountability, and healthy competition.
            </p>
          </div>
        </div>
      </section>

      {/* The Four Houses Showcase Component */}
      <Houses showHeader={false} />

      {/* Student Leadership & Council Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block mb-1">
              Leadership In Action
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-blue-950">
              Student Council & Democratic Responsibility
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Developing public speaking, ethical leadership, and team management from an early age.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipRoles.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 flex items-center justify-center mb-4">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-blue-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inter-House Championship CTA */}
      <section className="py-14 bg-slate-50/80 border-t border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 text-center">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-blue-950 mb-2">
            Join a House Fraternity in Session {SCHOOL_INFO.session}
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto mb-6 font-normal">
            New students are allocated to their respective houses during the formal induction ceremony in July.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/admissions"
              className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-all"
            >
              Apply for Admission
            </Link>
            <button
              onClick={onOpenTourModal}
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-200 shadow-xs transition-all"
            >
              Visit School Campus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
