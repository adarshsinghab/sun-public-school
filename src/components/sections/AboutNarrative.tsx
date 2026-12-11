import { Sparkles, HeartHandshake, BookOpen, Quote, MessageSquare, Compass, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutNarrative() {
  const pillars = [
    {
      icon: Sparkles,
      title: "Fearless Inquiry",
      desc: "Interactive classrooms where curiosity, debate, and independent questioning are celebrated.",
      badge: "Pedagogy",
      iconColor: "text-[#3969bb]",
      bgColor: "bg-[#eff4fc]"
    },
    {
      icon: BookOpen,
      title: "Bilingual English Bridge",
      desc: "Specialized language transition helping Hindi-background students build effortless English fluency.",
      badge: "Language",
      iconColor: "text-[#fa7908]",
      bgColor: "bg-[#fff5eb]"
    },
    {
      icon: HeartHandshake,
      title: "Free Remedial Coaching",
      desc: "Complimentary extra-time foundation classes and personalized mentorship for every learner.",
      badge: "Academic Care",
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      icon: MessageSquare,
      title: "Parent-Teacher Bond",
      desc: "Direct teacher coordination, purposeful home connections, and transparent progress reviews.",
      badge: "Mentorship",
      iconColor: "text-blue-700",
      bgColor: "bg-blue-50"
    }
  ];

  return (
    <section id="philosophy" className="py-12 lg:py-16 bg-[#fafaf9] relative overflow-hidden border-b border-slate-200">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header - Clean & Compact */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-200">
              <Compass className="w-3.5 h-3.5 text-[#3969bb]" />
              <span>Institutional Philosophy</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-blue-950 tracking-tight leading-tight">
              Rooted in Compassion, Inquiry & Character
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              At Sun Public School, education transcends textbooks. We nurture fearless curiosity, strong moral values, and confident self-expression.
            </p>
          </div>

          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3969bb] hover:text-blue-900 uppercase tracking-wider group transition-colors flex-shrink-0"
          >
            <span>Learn About Our Legacy</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 2-Column Balanced Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Visual Campus Moment (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white">
              <img
                src="/assets/images/assembly-courtyard.jpg"
                alt="Morning Assembly at Sun Public School Chandkhuri"
                loading="lazy"
                decoding="async"
                className="w-full h-[280px] sm:h-[320px] object-cover"
              />
              <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#fa7908] block">
                    Chandkhuri Campus Estate
                  </span>
                  <p className="text-xs font-semibold text-slate-800">
                    Morning Reflection & Four-House Assembly
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                    Daily Routine
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle Humanized Quote Card */}
            <div className="mt-4 p-4 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex items-start gap-3">
              <Quote className="w-5 h-5 text-[#fa7908] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                "We don't merely train students for exams; we awaken their curiosity to explore and their courage to lead."
              </p>
            </div>
          </div>

          {/* Right Column: 4 Clean, De-Bloated Value Cards (7 cols) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-sm hover:border-[#3969bb]/40 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-9 h-9 rounded-xl ${item.bgColor} ${item.iconColor} flex items-center justify-center`}>
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-blue-950 text-sm sm:text-base mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {item.desc}
                      </p>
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
