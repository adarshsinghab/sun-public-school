import { Quote, Sparkles, Award, Shield, BookOpen, GraduationCap, ChevronRight } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { Link } from 'react-router-dom';

export function ManagementSpeaks() {
  const leaders = [
    {
      name: SCHOOL_INFO.leadership.patron,
      role: "Patron",
      organization: "Holistic Foundation Bhilai",
      quote: "Our vision when founding this institution was clear: to ensure quality English-medium CBSE education reaches every aspirational child in the rural-urban bridge of Durg and Bhilai.",
      highlight: "Guiding Founder Legacy",
      icon: Award,
      badge: "Founding Patron"
    },
    {
      name: SCHOOL_INFO.leadership.chairman,
      role: "Chairman",
      organization: "Sun Public School",
      quote: "We don't merely educate for marks; we nurture disciplined, patriotic, and morally upright citizens who embody the Sainik spirit of selfless service, resilience, and leadership.",
      highlight: "Strategic Vision & Governance",
      icon: Shield,
      badge: "Chairman's Desk"
    },
    {
      name: SCHOOL_INFO.leadership.principal,
      role: "Principal",
      organization: `Sun Public School (${SCHOOL_INFO.leadership.principalQualification})`,
      quote: "Every child possesses extraordinary potential. With gentle bilingual transitional support, experiential laboratories, and fearless inquiry, we awaken the joy of lifelong learning.",
      highlight: "Academic & Pedagogical Leadership",
      icon: GraduationCap,
      badge: "Principal's Desk"
    },
    {
      name: SCHOOL_INFO.leadership.director,
      role: "Director",
      organization: "Academic Council",
      quote: "Aligning with NEP 2020, we prioritize deep conceptual mastery over rote learning, preparing our senior students with free competitive coaching for national milestones.",
      highlight: "Curricular & NEP 2020 Director",
      icon: BookOpen,
      badge: "Academic Direction"
    }
  ];

  return (
    <section className="py-12 lg:py-16 bg-white relative overflow-hidden border-b border-slate-200">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5">
            <Quote className="w-3.5 h-3.5 text-sky-700" />
            <span>The People Behind Sun Public School</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight">
            Management & Leadership Speaks
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Guided by decades of dedicated service in higher education, our leadership council steers Sun Public School toward holistic educational excellence and moral integrity.
          </p>
        </div>

        {/* 4 Leadership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {leaders.map((leader, idx) => {
            const Icon = leader.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-3xl bg-slate-50/70 border border-slate-200/80 hover:border-amber-300 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Role Badge */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-full bg-white text-navy-950 text-[10px] font-bold uppercase tracking-wider border border-slate-200 shadow-2xs">
                      {leader.badge}
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/60 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Quote Body */}
                  <div className="relative mb-6">
                    <Quote className="w-6 h-6 text-amber-400/30 absolute -top-2.5 -left-1" />
                    <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed italic pl-5">
                      "{leader.quote}"
                    </p>
                  </div>
                </div>

                {/* Leader Bio Footer */}
                <div className="pt-4 border-t border-slate-200/60">
                  <h3 className="font-display font-bold text-navy-950 text-base mb-0.5 group-hover:text-amber-800 transition-colors">
                    {leader.name}
                  </h3>
                  <div className="text-xs font-semibold text-amber-700">
                    {leader.role}
                  </div>
                  <div className="text-[11px] text-slate-500 font-normal">
                    {leader.organization}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-700">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
            <span>
              School Management Committee (SMC) is duly constituted under CBSE Affiliation Byelaws with teacher, parent, and board representatives.
            </span>
          </div>
          <Link
            to="/about#leadership"
            className="font-bold text-amber-800 hover:text-amber-900 uppercase tracking-wider flex items-center gap-1 flex-shrink-0"
          >
            <span>Meet Leadership & Directorate</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
