import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  ArrowRight,
  PhoneCall,
  Sparkles,
  ChevronRight,
  BookOpen,
  MapPin,
  Award,
  Building2,
  Users
} from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';

interface HeroProps {
  onOpenAdmissions: () => void;
}

interface CampusPerspective {
  id: string;
  label: string;
  badge: string;
  image: string;
  title: string;
  subtitle: string;
  stat: string;
  statLabel: string;
  objectPosition?: string;
}

const PERSPECTIVES: CampusPerspective[] = [
  {
    id: 'campus',
    label: 'Campus',
    badge: 'Morning Assembly',
    image: '/assets/images/assembly-courtyard.jpg',
    title: 'The Chandkhuri Estate',
    subtitle: '9,930 sq.m purpose-built academic sanctuary with modern amenities',
    stat: '2.5+ Acres',
    statLabel: 'Lush Campus Grounds',
    objectPosition: 'object-center',
  },
  {
    id: 'council',
    label: 'Leadership',
    badge: 'Student Council',
    image: '/assets/images/student-council.jpg',
    title: 'Democratic Student Leadership',
    subtitle: 'Head Boy, Head Girl, Prefects & Mentors sworn into institutional governance',
    stat: 'Student Council',
    statLabel: 'Democratic Leadership',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'labs',
    label: 'STEM Labs',
    badge: 'STEM Laboratories',
    image: '/assets/images/lab-science.jpg',
    title: 'State-of-the-Art Science Suites',
    subtitle: 'Dedicated Physics, Chemistry, Biology & High-Speed Computer laboratories',
    stat: '4 Major Labs',
    statLabel: 'Hands-on Learning',
    objectPosition: 'object-center',
  },
  {
    id: 'cultural',
    label: 'Cultural Arts',
    badge: 'Performing Arts',
    image: '/assets/images/cultural-annual.jpg',
    title: 'Stage & Performing Arts Excellence',
    subtitle: 'Annual Cultural Day, music, drama and inter-house dance showcases',
    stat: 'Annual Day',
    statLabel: 'Stage Confidence',
    objectPosition: 'object-[center_25%]',
  },
  {
    id: 'sports',
    label: 'Athletics',
    badge: 'Sports Complex',
    image: '/assets/images/sports-ground.jpg',
    title: 'Expansive Athletic Arenas',
    subtitle: 'Cricket pitch, football turf, badminton courts & physical conditioning',
    stat: '8+ Disciplines',
    statLabel: 'Sports & Play',
    objectPosition: 'object-center',
  },
];

export function Hero({ onOpenAdmissions }: HeroProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % PERSPECTIVES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const current = PERSPECTIVES[activeTab];

  return (
    <section className="relative pt-36 pb-12 sm:pt-40 lg:pt-44 lg:pb-16 bg-[#fafaf9] border-b border-slate-200 overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Balanced Editorial 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Humanized Institutional Narrative (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Credential Tag */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eff4fc] border border-blue-200 text-[#3969bb] text-xs font-semibold uppercase tracking-wider mb-4 shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#3969bb]" />
              <span>CBSE Affiliation: {SCHOOL_INFO.affiliation.number}</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-600 font-medium">School Code: {SCHOOL_INFO.affiliation.schoolCode}</span>
            </motion.div>

            {/* Main Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-blue-950 tracking-tight leading-[1.12] mb-4"
            >
              Where Inquiring Minds Discover{' '}
              <span className="text-[#fa7908]">
                Their True Potential.
              </span>
            </motion.h1>

            {/* Authentic Narrative */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base lg:text-lg text-slate-600 font-normal leading-relaxed mb-6 max-w-2xl"
            >
              An English-medium day boarding and residential sanctuary in Chandkhuri, Durg. Fostering CBSE academic rigor, fearless curiosity, athletic excellence, and timeless character from Nursery to Class 12.
            </motion.p>

            {/* Direct Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 mb-8 w-full sm:w-auto"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenAdmissions}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#3969bb] hover:bg-[#2a5298] shadow-sm transition-colors flex items-center justify-center gap-2 uppercase tracking-wider whitespace-nowrap"
              >
                <GraduationCap className="w-4 h-4 text-white" />
                <span>Apply for Session 2026–27</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/about"
                  className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-semibold text-xs sm:text-sm text-blue-950 bg-white hover:bg-slate-50 border border-slate-200 shadow-2xs transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 text-[#3969bb]" />
                  <span>Explore Our Story</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
              </motion.div>

              <a
                href="tel:7898211111"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#3969bb] hover:text-[#2a5298] font-semibold px-3 py-2 transition-colors ml-1"
              >
                <PhoneCall className="w-4 h-4 text-[#3969bb]" />
                <span>Helpline: <strong>78982-11111</strong></span>
              </a>
            </motion.div>

            {/* Humanized Institutional Trust Metric Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-5 border-t border-slate-200 w-full grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-blue-950">100%</span>
                <span className="text-xs font-semibold text-slate-700">CBSE Pass Record</span>
                <span className="text-[11px] text-slate-500">Board exam excellence</span>
              </div>

              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-blue-950">2.5+ Acres</span>
                <span className="text-xs font-semibold text-slate-700">Green Campus</span>
                <span className="text-[11px] text-slate-500">Chandkhuri estate</span>
              </div>

              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-blue-950">Nursery–12</span>
                <span className="text-xs font-semibold text-slate-700">CBSE Curriculum</span>
                <span className="text-[11px] text-slate-500">Science • Comm • Arts</span>
              </div>

              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-blue-950">Day & Hostel</span>
                <span className="text-xs font-semibold text-slate-700">Boarding & Buses</span>
                <span className="text-[11px] text-slate-500">Safe transit & dining</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Visual Stage with Subtle Card Jump-in Animation (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 w-full flex flex-col"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Interactive Perspective Selector Chips */}
            <div className="flex items-center justify-start gap-1 sm:gap-1.5 mb-2.5 sm:mb-3 overflow-x-auto py-1 no-scrollbar">
              {PERSPECTIVES.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#3969bb] text-white shadow-2xs font-bold'
                        : 'bg-white text-slate-600 hover:text-blue-950 hover:bg-slate-100 border border-slate-200/80'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#fa7908]' : 'bg-slate-400'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Visual Frame with Card Fade/Jump Transition */}
            <div className="relative h-[340px] sm:h-[390px] lg:h-[430px] w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={current.image}
                    alt={current.title}
                    decoding="async"
                    loading="eager"
                    className={`w-full h-full object-cover ${current.objectPosition || 'object-center'}`}
                  />
                  <div className="absolute inset-0 bg-slate-950/20 pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Top Floating Badge & Stat Bar (Single Flex Container — Prevents Overlap on Mobile & All Screens) */}
              <div className="absolute top-2.5 sm:top-3.5 inset-x-2.5 sm:inset-x-3.5 z-20 flex items-start justify-between gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full bg-white/95 backdrop-blur-md text-blue-950 text-[11px] sm:text-xs font-bold border border-slate-200/90 shadow-2xs max-w-[55%] truncate">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#fa7908] flex-shrink-0" />
                  <span className="truncate">{current.badge}</span>
                </span>

                {/* Floating Top Right Stat */}
                <div className="flex items-center px-2 py-0.5 sm:px-3 sm:py-1 rounded-lg sm:rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xs flex-shrink-0">
                  <div className="flex flex-col text-right">
                    <span className="font-display font-extrabold text-[#fa7908] text-[11px] sm:text-xs md:text-sm leading-tight">
                      {current.stat}
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-semibold text-slate-500 uppercase tracking-wider">
                      {current.statLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Caption Glass Bar */}
              <div className="absolute bottom-0 inset-x-0 p-2.5 sm:p-3.5 lg:p-4 z-20">
                <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-xl p-2.5 sm:p-3.5 lg:p-4 flex items-center justify-between gap-2.5 sm:gap-3 shadow-sm">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xs sm:text-sm lg:text-base font-bold text-blue-950 mb-0.5 truncate sm:whitespace-normal">
                      {current.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-600 line-clamp-1 font-normal">
                      {current.subtitle}
                    </p>
                  </div>

                  <Link
                    to="/facilities"
                    className="inline-flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#3969bb] hover:bg-[#2a5298] text-white text-[10px] sm:text-[11px] font-bold transition-colors flex-shrink-0"
                  >
                    <span>Explore</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Auto-Slide Progress Bar */}
              <div className="absolute bottom-0 inset-x-0 h-1 bg-amber-100 z-30">
                <motion.div
                  key={activeTab}
                  className="h-full bg-[#fa7908]"
                  initial={{ width: '0%' }}
                  animate={{ width: isPaused ? '100%' : '100%' }}
                  transition={{ duration: 5.0, ease: 'linear' }}
                />
              </div>
            </div>

            {/* Quick Campus Note */}
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#3969bb]" />
                <span>Chandkhuri, Durg Campus</span>
              </span>
              <span className="font-semibold text-blue-900">
                Session {SCHOOL_INFO.session}
              </span>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
