import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, Sparkles, BookOpen, Microscope, Trophy, Home, Award } from "lucide-react";

export interface CampusFeatureItem {
  id: string;
  badge: string;
  icon: typeof BookOpen;
  title: string;
  heading: string;
  paragraphs: string[];
  list: string[];
  link: {
    href: string;
    text: string;
  };
  image: string;
  alt: string;
  statBadge: string;
}

const DEFAULT_CAMPUS_FEATURES: CampusFeatureItem[] = [
  {
    id: "academics",
    badge: "Academics & Pedagogy",
    icon: BookOpen,
    title: "CBSE Academic Continuum",
    heading: "Nursery to Senior Secondary (Science, Commerce & Humanities)",
    paragraphs: [
      "Cultivating intellectual curiosity through NEP 2020 experiential learning, individualized student care, and a structured English-medium bridge program."
    ],
    list: [
      "Rigorous CBSE affiliated curriculum with transparent assessments",
      "Experiential, activity-oriented classroom pedagogy",
      "Dedicated doubt-clearing sessions and regular parent-teacher dialogue"
    ],
    link: { href: "/academics", text: "Explore Academics & Curriculum" },
    image: "/assets/images/smart-classroom.jpg",
    alt: "Smart Classroom at Sun Public School",
    statBadge: "100% Smart Classrooms"
  },
  {
    id: "labs",
    badge: "Advanced Infrastructure",
    icon: Microscope,
    title: "STEM & Science Laboratories",
    heading: "State-of-the-Art Practical Suites",
    paragraphs: [
      "Modern composite science labs and high-speed computer centers engineered for real hands-on experimentation, computational literacy, and scientific inquiry."
    ],
    list: [
      "Dedicated Physics, Chemistry & Biology experimental stations",
      "Air-conditioned computer lab with individual student workstations",
      "Interactive digital whiteboards for multimedia conceptual learning"
    ],
    link: { href: "/facilities", text: "View Science & Tech Labs" },
    image: "/assets/images/lab-science.jpg",
    alt: "Composite Science Laboratory at Sun Public School",
    statBadge: "6 Specialized Labs"
  },
  {
    id: "sports",
    badge: "Physical Vitality",
    icon: Trophy,
    title: "Sprawling Athletic Grounds",
    heading: "2.5+ Acre Green Campus Arenas",
    paragraphs: [
      "Expansive sports arenas with dedicated zones for cricket, football, volleyball, badminton, and yoga to build physical endurance and sportsmanship."
    ],
    list: [
      "Full-sized athletic field & multi-sport practice nets",
      "Certified Physical Training instructors & martial arts mentors",
      "Annual athletic meets and inter-house championship tournaments"
    ],
    link: { href: "/facilities", text: "Discover Sports & Fitness" },
    image: "/assets/images/sports-ground.jpg",
    alt: "Sports and Athletic Grounds at Sun Public School",
    statBadge: "2.5+ Acres Sports Arena"
  },
  {
    id: "hostel",
    badge: "Residential & Day Boarding",
    icon: Home,
    title: "Safe, Caring Campus Living",
    heading: "Home Away From Home in Chandkhuri",
    paragraphs: [
      "Hygienic, secure residential hostels with supervised evening study hours, wholesome vegetarian dining, and separate residential blocks for boys and girls."
    ],
    list: [
      "Round-the-clock CCTV surveillance and resident warden care",
      "Wholesome, balanced vegetarian meals prepared in hygienic kitchens",
      "Supervised evening prep hours and personal academic mentors"
    ],
    link: { href: "/hostel", text: "Explore Boarding & Transit" },
    image: "/assets/images/assembly-courtyard.jpg",
    alt: "Campus Courtyard and Residential Facilities",
    statBadge: "Day Boarding & Hostels"
  },
  {
    id: "houses",
    badge: "Character & Culture",
    icon: Award,
    title: "The Four-House Fraternity",
    heading: "Tagore, Shivaji, Ashoka & Raman",
    paragraphs: [
      "An enduring fraternity system that fosters public speaking, performing arts, leadership, camaraderie, and moral integrity across every student."
    ],
    list: [
      "Weekly inter-house debates, quiz leagues, and cultural showcases",
      "Democratic student council elections and leadership mentoring",
      "Celebration of national heritage, arts, and scientific spirit"
    ],
    link: { href: "/houses", text: "Explore The Four Houses" },
    image: "/assets/images/cultural-annual.jpg",
    alt: "Annual Cultural Fest at Sun Public School",
    statBadge: "4 Distinct Houses"
  }
];

export function StickyContentWrapper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DEFAULT_CAMPUS_FEATURES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeItem = DEFAULT_CAMPUS_FEATURES[activeIndex];
  const IconComponent = activeItem.icon;

  return (
    <div
      className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Interactive Tab Navigation Ribbon */}
      <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
        {DEFAULT_CAMPUS_FEATURES.map((item, idx) => {
          const isActive = activeIndex === idx;
          const ItemIcon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all duration-200 border ${
                isActive
                  ? "bg-blue-900 text-white border-blue-900 shadow-sm font-bold"
                  : "bg-white text-slate-600 hover:text-blue-950 hover:bg-slate-50 border-slate-200"
              }`}
            >
              <ItemIcon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-blue-600"}`} />
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Descriptive Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-4"
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-xs font-bold uppercase tracking-wider w-fit">
                  <IconComponent className="w-3.5 h-3.5 text-sky-700" />
                  <span>{activeItem.badge}</span>
                </div>

                {/* Heading */}
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-tight leading-tight">
                  {activeItem.heading}
                </h3>

                {/* Paragraph */}
                {activeItem.paragraphs.map((para, i) => (
                  <p key={i} className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    {para}
                  </p>
                ))}

                {/* Checklist */}
                <ul className="space-y-2.5 pt-2">
                  {activeItem.list.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Action CTA */}
                <div className="pt-4">
                  <Link
                    to={activeItem.link.href}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors group"
                  >
                    <span>{activeItem.link.text}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Visual Stage Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden border-2 border-slate-100 bg-slate-100 shadow-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="w-full h-full relative"
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Floating Pill on Image */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-navy-950 text-xs font-bold border border-slate-200/80 shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  {activeItem.statBadge}
                </span>
              </div>
            </div>

            {/* Visual Step Dots */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {DEFAULT_CAMPUS_FEATURES.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setActiveIndex(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === dotIdx ? "w-8 bg-amber-500" : "w-2 bg-slate-200 hover:bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default StickyContentWrapper;
