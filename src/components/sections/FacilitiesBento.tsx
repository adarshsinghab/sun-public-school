import { Link } from 'react-router-dom';
import { Bus, Microscope, Laptop, BookOpen, Trophy, Home, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export function FacilitiesBento() {
  const facilities = [
    {
      id: 'transport',
      title: 'Safe Fleet Bus Transport',
      tagline: 'GPS Monitored • Verified Escorts',
      description: 'Comprehensive school bus fleet covering Durg, Bhilai, Chandkhuri, and surrounding areas with speed limiters, first-aid, and female attendants.',
      icon: Bus,
      image: '/assets/images/transport-bus.jpg',
      badge: 'RTO Certified Fleet',
      specs: ['GPS Live Tracking', 'Trained Drivers & Conductors', 'Speed Governors Installed'],
      link: '/hostel'
    },
    {
      id: 'labs',
      title: 'STEM & Science Laboratories',
      tagline: 'Physics • Chemistry • Biology • ICT',
      description: 'Fully equipped composite experimental suites designed for empirical discovery, hands-on scientific methodology, and computer programming.',
      icon: Microscope,
      image: '/assets/images/lab-science.jpg',
      badge: '6 Specialized Labs',
      specs: ['Individual Student Workstations', 'Modern Safety Equipment', 'High-Speed Fiber Broadband'],
      link: '/facilities'
    },
    {
      id: 'smart-class',
      title: 'Interactive Smart Classrooms',
      tagline: 'Digitally Enabled • Ergonomic Spaces',
      description: 'Multimedia interactive whiteboards enabling audio-visual conceptual retention, animated demonstrations, and collaborative student problem-solving.',
      icon: Laptop,
      image: '/assets/images/smart-classroom.jpg',
      badge: '100% Smart Panels',
      specs: ['Interactive Digital Panels', 'Natural Cross-Ventilation', 'CCTV Classroom Care'],
      link: '/facilities'
    },
    {
      id: 'library',
      title: 'Student Governance & Academic Wing',
      tagline: 'Investiture • Senior Secondary • Council',
      description: 'Senior academic block fostering disciplined inquiry, student council leadership, and dedicated board examination mentorship.',
      icon: BookOpen,
      image: '/assets/images/student-council.jpg',
      badge: 'Senior Scholars',
      specs: ['Student Council Leadership', 'NCERT Reference Stacks', 'Quiet Study Spaces'],
      link: '/academics'
    },
    {
      id: 'sports',
      title: '2.5+ Acre Athletic Playground',
      tagline: 'Full Cricket Pitch • Football Turf • Yoga',
      description: 'Expansive outdoor grounds accommodating multi-sport practice, annual athletic meets, volleyball, martial arts, and daily morning physical conditioning.',
      icon: Trophy,
      image: '/assets/images/sports-ground.jpg',
      badge: '2.5+ Acre Complex',
      specs: ['Full-Sized Cricket Arena', 'Certified Coaches & Instructors', 'Daily Yoga & PT Hours'],
      link: '/facilities'
    },
    {
      id: 'hostel',
      title: 'Morning Assembly & Courtyard',
      tagline: 'Values • Community • 1,000+ Capacity',
      description: 'Sprawling 4-story institutional courtyard where students gather daily for prayers, national anthem, ethical reflections, and house felicitations.',
      icon: Home,
      image: '/assets/images/assembly-courtyard.jpg',
      badge: 'Pastoral Care',
      specs: ['1,000+ Student Gathering', 'Four House Mentorship', 'Daily Morning Reflections'],
      link: '/facilities'
    }
  ];

  return (
    <section className="py-12 lg:py-16 bg-slate-50/70 border-b border-slate-200 relative">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Campus Infrastructure @ Sun Public School</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight">
              State-of-the-Art Facilities Engineered for Excellence
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              From high-tech composite laboratories to sprawling sports arenas and safe GPS transit, every square meter of our 2.5+ acre Chandkhuri campus is built for holistic child development.
            </p>
          </div>

          <Link
            to="/facilities"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors self-start lg:self-auto group"
          >
            <span>View All Facilities</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Unified Balanced Cards Grid (3 Columns on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {facilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                to={item.link}
                className="group rounded-3xl bg-white border border-slate-200/90 hover:border-amber-400 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between block focus:outline-hidden focus:ring-2 focus:ring-amber-400"
              >
                <div>
                  {/* Visual Thumbnail Area */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent pointer-events-none opacity-80 group-hover:opacity-60 transition-opacity duration-300" />

                    {/* Top Floating Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-blue-950 text-xs font-bold border border-white/80 shadow-sm">
                        <Icon className="w-3.5 h-3.5 text-amber-600" />
                        {item.badge}
                      </span>
                    </div>

                    {/* Top Floating Number */}
                    <div className="absolute top-4 right-4 z-10">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-slate-950/50 backdrop-blur-md text-white/90 text-[11px] font-bold border border-white/20 tracking-wider">
                        0{idx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                      <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider truncate">
                        {item.tagline}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-blue-950 group-hover:text-blue-900 transition-colors mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed mb-5 min-h-[40px] line-clamp-2">
                      {item.description}
                    </p>

                    {/* Specs Checklist */}
                    <div className="space-y-2 pt-3.5 border-t border-slate-100">
                      {item.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 border border-emerald-200/80">
                            <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                          </div>
                          <span className="truncate">{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Link */}
                <div className="px-6 sm:px-7 pb-6 pt-3 mt-auto">
                  <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-950 group-hover:text-amber-700 transition-colors uppercase tracking-wider">
                      <span>Discover Details</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-600 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-amber-500 text-slate-500 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
