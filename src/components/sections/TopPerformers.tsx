import { Trophy, Award, Star, Medal, Sparkles, GraduationCap, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function TopPerformers() {
  const highlights = [
    {
      stat: "100%",
      label: "CBSE Board Pass Record",
      subtext: "Consistent academic excellence across Class X & XII evaluations"
    },
    {
      stat: "85%+",
      label: "Distinction Rate",
      subtext: "High proportion of first-division scholars in Science & Commerce"
    },
    {
      stat: "24+",
      label: "Olympiad & Sports Honors",
      subtext: "State & district achievements across athletics, martial arts & science"
    },
    {
      stat: "1:1",
      label: "Free Foundation Coaching",
      subtext: "Specialized competitive mentorship integrated directly into senior timetable"
    }
  ];

  const toppers = [
    {
      name: "Senior Secondary Board Stars",
      stream: "Class XII Science Stream",
      score: "96.4%",
      achievement: "Top Distinction in Physics, Chemistry & Mathematics",
      highlight: "CBSE Board Examination Honor Roll",
      color: "from-amber-500 to-amber-600"
    },
    {
      name: "Commerce Excellence Laureates",
      stream: "Class XII Commerce Stream",
      score: "95.8%",
      achievement: "Centum Distinction in Accountancy & Economics",
      highlight: "State Level Commerce Olympiad Rankers",
      color: "from-blue-600 to-indigo-600"
    },
    {
      name: "Secondary School Toppers",
      stream: "Class X CBSE Board Batch",
      score: "97.2%",
      achievement: "All-Round Distinction across Mathematics & Science",
      highlight: "National Cyber & Science Olympiad Medals",
      color: "from-emerald-600 to-teal-600"
    },
    {
      name: "Athletics & Martial Arts Stars",
      stream: "Inter-School & District Meet",
      score: "Gold",
      achievement: "First Position in 100m Sprint & Taekwondo Championships",
      highlight: "Chhattisgarh State Sports Delegation",
      color: "from-purple-600 to-pink-600"
    }
  ];

  return (
    <section className="py-12 lg:py-16 bg-white relative overflow-hidden border-b border-slate-200">
      {/* Background Soft Ambient Lights */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5">
            <Trophy className="w-3.5 h-3.5 text-sky-700" />
            <span>Academic Supremacy & Competition Laurels</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight">
            Top Performers & National Stars
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Celebrating the tireless dedication of our scholars, guided by dedicated faculty, rigorous CBSE preparation, and complimentary foundation coaching.
          </p>
        </div>

        {/* 4 Stat Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-slate-50/70 border border-slate-200/80 hover:border-blue-300 shadow-2xs hover:shadow-xs transition-all duration-300"
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-blue-900 mb-1">
                {item.stat}
              </div>
              <div className="font-bold text-sm text-blue-950 mb-1">
                {item.label}
              </div>
              <p className="text-xs text-slate-500 font-normal leading-relaxed">
                {item.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Toppers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {toppers.map((card, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white border border-slate-200/90 hover:border-blue-300 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between group p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-[10px] font-bold uppercase tracking-wider border border-sky-200/70">
                    {card.stream}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-mono font-extrabold text-blue-900 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-200">
                    <Medal className="w-3.5 h-3.5 text-blue-700" />
                    <span>{card.score}</span>
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-blue-950 mb-2 leading-snug group-hover:text-blue-800 transition-colors">
                  {card.name}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4">
                  {card.achievement}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  {card.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="rounded-3xl p-6 sm:p-8 bg-blue-950 border border-blue-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-6 h-6 text-sky-400" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base sm:text-lg text-white">
                Preparing for National Competitive Examinations?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 font-normal">
                Sun Public School provides complimentary higher education foundation coaching for JEE, NEET & CUET.
              </p>
            </div>
          </div>

          <Link
            to="/academics"
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-blue-950 font-bold text-xs uppercase tracking-wider shadow-sm transition-colors whitespace-nowrap flex items-center gap-1.5 flex-shrink-0"
          >
            <span>Academic Programs</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
