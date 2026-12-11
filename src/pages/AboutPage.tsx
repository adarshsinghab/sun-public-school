import { Link } from 'react-router-dom';
import { Compass, Sparkles, HeartHandshake, BookOpen, Quote, Shield, Award, Users, ChevronRight, CheckCircle2 } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolInfo';
import { FourPillars } from '../components/sections/FourPillars';
import { LeadershipShowcase } from '../components/sections/LeadershipShowcase';

interface AboutPageProps {
  onOpenTourModal: () => void;
}

export function AboutPage({ onOpenTourModal }: AboutPageProps) {
  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-white">
      {/* Page Header */}
      <section className="py-10 sm:py-14 bg-slate-50/70 border-b border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
            <Link to="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-950 font-semibold">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
              <Compass className="w-3.5 h-3.5 text-sky-700" />
              <span>Institutional Heritage & Philosophy</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
              Rooted in Values, Aiming for the Sun.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Founded in {SCHOOL_INFO.established}, {SCHOOL_INFO.name} was established in peaceful Chandkhuri, Durg, to provide an academic sanctuary where children cultivate intellectual grit, fearless inquiry, and enduring human values.
            </p>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values - 3 Cards */}
      <section className="py-16 md:py-20 bg-white">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50/70 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6 border border-amber-200">
                  <Sparkles className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-navy-950 mb-3">
                  Our Vision
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  To be a premier center of holistic schooling where academic excellence, moral rectitude, and emotional resilience empower every child to thrive as an enlightened, responsible global citizen.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 text-xs font-semibold text-amber-700">
                Enlightenment Through Knowledge
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50/70 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6 border border-emerald-200">
                  <Shield className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-navy-950 mb-3">
                  Our Mission
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  To provide disciplined yet joyful English-medium education, bridging linguistic transitions with compassionate faculty mentorship, state-of-the-art STEM labs, and safe residential care.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 text-xs font-semibold text-emerald-700">
                Action-Oriented Pedagogy
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50/70 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center mb-6 border border-blue-200">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-display text-2xl font-bold text-navy-950 mb-3">
                  Our Core Values
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  Fearless curiosity, moral integrity, empathy for all life, mutual respect across our four houses, and continuous perseverance in academic, athletic, and artistic endeavors.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 text-xs font-semibold text-blue-700">
                Timeless Human Ethics
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Directorate Showcase */}
      <LeadershipShowcase />

      {/* Four Foundational Pillars */}
      <FourPillars />

      {/* Motto Callout Banner */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-800 block mb-2">
            Our Guiding Light
          </span>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-blue-950 mb-3">
            "{SCHOOL_INFO.motto.english}"
          </h3>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mb-6">
            "{SCHOOL_INFO.motto.transliteration}" — From darkness into light, from ignorance into knowledge, leading every student toward moral and intellectual clarity.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/admissions"
              className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors"
            >
              Admissions Open 2026–27
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-200 shadow-xs transition-all"
            >
              Contact Campus
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
