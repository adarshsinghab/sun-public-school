import { Award, Cpu, Activity, ShieldCheck, CheckCircle2 } from 'lucide-react';

export function FourPillars() {
  const pillars = [
    {
      id: "pedagogy",
      icon: Award,
      title: "Academic Rigor & CCE Excellence",
      subtitle: "Continuous & Comprehensive Evaluation",
      description: "Structured evaluation framework aligning with CBSE curriculum, supported by modern audio-visual smart classrooms that transform abstract concepts into vivid understanding.",
      highlights: ["Experienced & qualified teachers", "Smart audio-visual classrooms", "Continuous CCE assessment", "Special inquiry & QA sessions"],
      badge: "Pedagogy & Rigor",
      iconBg: "bg-blue-50 text-blue-900 border-blue-200"
    },
    {
      id: "innovation",
      icon: Cpu,
      title: "High-Tech Experimental Laboratories",
      subtitle: "Computer, Science & Mathematics Labs",
      description: "Hands-on discovery spaces where theoretical knowledge transforms into tangible experiments. State-of-the-art computers and well-equipped scientific apparatus.",
      highlights: ["Modern computer IT workstations", "Physics, Chemistry & Biology apparatus", "Mathematics concept lab", "Educational science excursions"],
      badge: "Applied STEM",
      iconBg: "bg-amber-50 text-amber-800 border-amber-200"
    },
    {
      id: "holistic",
      icon: Activity,
      title: "Athletics, Daily Yoga & Cultural Arts",
      subtitle: "Physical Vigor & Creative Expression",
      description: "Balanced character building through dedicated sports facilities, morning yoga, cultural dance performances under school banner, vocal and instrumental music, and fine model making.",
      highlights: ["Expansive outdoor sports ground", "Daily morning yoga & mindfulness", "Stage dance & music training", "Arts, craft & model-making"],
      badge: "Holistic Wellness",
      iconBg: "bg-emerald-50 text-emerald-800 border-emerald-200"
    },
    {
      id: "safety",
      icon: ShieldCheck,
      title: "24x7 Security & Certified Health Care",
      subtitle: "Vigilant Protection & Medical Monitoring",
      description: "Complete perimeter and corridor CCTV surveillance, on-campus first aid infirmary with weekly doctor health check-ups, purified drinking water stations, and trained bus attendants.",
      highlights: ["24x7 CCTV camera coverage", "Weekly doctor health check-ups", "Purified water cooler stations", "Safe bus fleet with attendants"],
      badge: "Safety & Care",
      iconBg: "bg-rose-50 text-rose-800 border-rose-200"
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-50/70 border-y border-slate-200 relative">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
            <span>The Institutional Framework</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-950 tracking-tight">
            Foundational Pillars of Our Educational Approach
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Carefully structured to cultivate intellectually capable, physically resilient, and morally grounded young scholars.
          </p>
        </div>

        {/* Pillars Grid without AI-vibe numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="group relative rounded-3xl bg-white p-8 sm:p-10 shadow-xs hover:shadow-md border border-slate-200/90 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-xs ${pillar.iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider border border-slate-200">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-blue-950 mb-1.5 group-hover:text-blue-700 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-bold text-amber-700 tracking-wider uppercase mb-4">
                    {pillar.subtitle}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {pillar.description}
                  </p>
                </div>

                {/* Highlight Bullets with Checkmarks */}
                <div className="pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-medium text-slate-700">
                  {pillar.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
