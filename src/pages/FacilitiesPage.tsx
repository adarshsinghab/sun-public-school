import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Microscope, Laptop, Trophy, Users, ShieldCheck, Droplets, Camera, HeartPulse, ChevronRight, X, Sparkles, Play } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolInfo';

interface FacilitiesPageProps {
  onOpenTourModal: () => void;
}

interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'labs' | 'sports' | 'classrooms' | 'campus';
  categoryLabel: string;
  image: string;
  videoUrl?: string;
  description: string;
  specs: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'transport-fleet',
    title: 'GPS-Monitored School Transit Fleet',
    category: 'campus',
    categoryLabel: 'Transport Fleet',
    image: '/assets/images/transport-bus.jpg',
    description: 'RTO-certified fleet of GPS-tracked yellow school buses connecting Chandkhuri, Durg, Bhilai, and adjoining residential areas with trained female attendants and speed governors.',
    specs: 'GPS Tracked • Speed Governors • Female Attendants'
  },
  {
    id: 'campus-main',
    title: 'Chandkhuri Campus Estate',
    category: 'campus',
    categoryLabel: 'Campus Grounds',
    image: '/assets/images/hero-campus.jpg',
    description: 'Sprawling 9,930 sq.m purpose-built academic sanctuary surrounded by lush green landscapes, away from urban congestion.',
    specs: '2.5+ Acres • Land Certificate Stamped'
  },
  {
    id: 'science-lab',
    title: 'Composite Science Laboratory',
    category: 'labs',
    categoryLabel: 'STEM Laboratories',
    image: '/assets/images/lab-science.jpg',
    description: 'Advanced experimental stations equipped for secondary & senior secondary Physics, Chemistry, and Biology practical curricula.',
    specs: '600+ sq.ft • Chemical Safety Ventilation'
  },
  {
    id: 'student-innovation',
    title: 'STEM Innovation & Smart City Expo',
    category: 'labs',
    categoryLabel: 'Experiential Projects',
    image: '/assets/images/students/smart-city-commerce.jpg',
    description: 'Secondary and Senior Secondary scholars presenting applied engineering, smart infrastructure, and green commerce prototypes during annual academic exhibitions.',
    specs: 'Experiential STEM • Annual Science Fair'
  },
  {
    id: 'computer-lab',
    title: 'High-Speed Computer & ICT Suite',
    category: 'labs',
    categoryLabel: 'Computer Laboratory',
    image: '/assets/images/lab-computer.jpg',
    description: 'Dedicated workstations equipped with modern processors, high-speed fiber internet, educational programming tools, and safe digital monitoring.',
    specs: 'Modern Terminals • Fiber Broadband'
  },
  {
    id: 'smart-classroom',
    title: 'Interactive Multimedia Classrooms',
    category: 'classrooms',
    categoryLabel: 'Smart Classrooms',
    image: '/assets/images/smart-classroom.jpg',
    description: 'Digitally enabled learning spaces with multimedia interactive panels, ergonomic furniture, and natural cross-ventilation.',
    specs: 'Interactive Smart Panels • Natural Light'
  },
  {
    id: 'sports-ground',
    title: '2.5+ Acre Athletic Arena & Pitches',
    category: 'sports',
    categoryLabel: 'Sports & Athletics',
    image: '/assets/images/sports-ground.jpg',
    description: 'Full-sized outdoor playground accommodating cricket pitches, football turf, volleyball, badminton courts, and daily morning physical conditioning.',
    specs: 'Full Cricket Pitch • Athletic Track'
  },
  {
    id: 'yoga-wellness',
    title: 'International Yoga Day & Physical Wellness',
    category: 'sports',
    categoryLabel: 'Physical Wellness',
    image: '/assets/videos/yoga_celebration_poster.jpg',
    videoUrl: '/assets/videos/yoga_celebration.mp4',
    description: 'Structured yoga, mindfulness, and breathing exercises conducted under trained instructors during morning assemblies and annual International Yoga Day celebrations.',
    specs: 'Daily Conditioning • State Commemorations'
  },
  {
    id: 'heritage-craft',
    title: 'Social Science & Heritage Model Display',
    category: 'classrooms',
    categoryLabel: 'Creative Projects',
    image: '/assets/images/students/regional-culture-craft.jpg',
    description: 'Interactive handmade exhibits depicting Indian cultural geography, historical monuments, and environmental stewardship by middle school scholars.',
    specs: 'Cultural Didactics • Inter-House Fair'
  },
  {
    id: 'assembly-courtyard',
    title: 'Morning Assembly Courtyard',
    category: 'campus',
    categoryLabel: 'Community Spaces',
    image: '/assets/images/assembly-courtyard.jpg',
    description: 'Central open-air assembly square where students gather daily for prayers, moral reflections, news analysis, and inter-house felicitations.',
    specs: '1,000+ Capacity • Paver Courtyard'
  },
  {
    id: 'cultural-fest',
    title: 'Cultural Stage & Performing Arts',
    category: 'campus',
    categoryLabel: 'Arts & Culture',
    image: '/assets/images/cultural-annual.jpg',
    description: 'Platform for developing oratory, theatrical, musical, and traditional dance talents through vibrant house competitions and annual celebrations.',
    specs: 'Annual Fest Stage • Professional Sound'
  },
  {
    id: 'early-years',
    title: 'Foundational Early Years Discovery Zone',
    category: 'classrooms',
    categoryLabel: 'Kindergarten',
    image: '/assets/images/early-years-green.jpg',
    description: 'Child-safe experiential discovery zone with creative artwork, sensory games, and foundational motor skill development for Nursery and KG students.',
    specs: 'Child-Safe Materials • Experiential Learning'
  },
  {
    id: 'student-council',
    title: 'Student Governance & Leadership Wing',
    category: 'campus',
    categoryLabel: 'Leadership',
    image: '/assets/images/student-council.jpg',
    description: 'Democratic student council patterns consisting of Head Boy, Head Girl, Prefects, and House Captains sworn in with faculty leadership for peer governance.',
    specs: 'Student Senate • House Captains'
  }
];

export function FacilitiesPage({ onOpenTourModal }: FacilitiesPageProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'labs' | 'sports' | 'classrooms' | 'campus'>('all');
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-white">
      {/* Header */}
      <section className="py-10 sm:py-14 bg-slate-50/70 border-b border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
            <Link to="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-950 font-semibold">Campus & Facilities</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
                <Building2 className="w-3.5 h-3.5 text-sky-700" />
                <span>Purpose-Built Infrastructure</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
                State-of-the-Art Infrastructure Designed to Inspire
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Explore our 2.5+ acre campus in Chandkhuri, Durg. Every laboratory, smart classroom, athletic field, and library reading room has been engineered for safety, curiosity, and joyful discovery.
              </p>
            </div>

            <button
              onClick={onOpenTourModal}
              className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors whitespace-nowrap self-start md:self-auto"
            >
              Book In-Person Tour
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Gallery Grid */}
      <section className="py-12 bg-white">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="flex flex-wrap items-center justify-start gap-2 mb-10">
            {[
              { id: 'all', label: 'All Campus Facilities' },
              { id: 'labs', label: 'Science & Computer Labs' },
              { id: 'classrooms', label: 'Smart Classrooms' },
              { id: 'sports', label: 'Sports & Playgrounds' },
              { id: 'campus', label: 'Estates & Assembly' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === tab.id
                    ? 'bg-blue-900 text-white shadow-sm font-bold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setPreviewItem(item)}
                className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-blue-950 text-[10px] font-bold uppercase tracking-wider border border-slate-200 shadow-xs">
                      {item.categoryLabel}
                    </span>
                  </div>
                  {item.videoUrl && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-950/90 backdrop-blur-md text-white text-[10px] font-bold shadow-sm border border-white/20">
                      <Play className="w-3 h-3 fill-current text-amber-400" />
                      <span>Watch Video</span>
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="px-3 py-1 rounded-full bg-blue-900 text-white text-[11px] font-bold shadow-sm">
                      Click to View
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-blue-950 mb-2 group-hover:text-blue-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-500 flex items-center justify-between">
                    <span>{item.specs}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-blue-700 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Care Assurances Grid */}
      <section className="py-16 bg-slate-50/70 border-t border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-800 block mb-1">
              Safety First
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-blue-950">
              Institutional Safety & Compliance Protocols
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4">
              <div className="p-3 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex-shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-blue-950 mb-1">24x7 CCTV Security</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  High-definition camera surveillance at all gates, corridors, playgrounds & hostel perimeters.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4">
              <div className="p-3 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 flex-shrink-0">
                <Droplets className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-blue-950 mb-1">PHED Certified Water</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  RO-purified safe drinking water coolers tested and certified periodically by PHED Durg.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-blue-950 mb-1">Fire Safety NOC</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Certified fire extinguishers, hydrants, alarm systems & routine mock evacuation drills.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4">
              <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 flex-shrink-0">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-blue-950 mb-1">Medical Infirmary</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  First aid equipment, trained attendants, and on-call pediatric medical partnerships in Durg.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-slate-950 flex items-center justify-center">
              {previewItem.videoUrl ? (
                <video
                  src={previewItem.videoUrl}
                  poster={previewItem.image}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <img
                  src={previewItem.image}
                  alt={previewItem.title}
                  className="w-full h-full object-contain"
                />
              )}
              <button
                onClick={() => setPreviewItem(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-white/95 text-slate-700 hover:text-blue-950 shadow-md border border-slate-200 transition-colors z-10"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 bg-white">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-800 block mb-1">
                {previewItem.categoryLabel} • {previewItem.specs}
              </span>
              <h3 className="font-display text-2xl font-bold text-blue-950 mb-2">
                {previewItem.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal mb-6">
                {previewItem.description}
              </p>
              <button
                onClick={() => {
                  setPreviewItem(null);
                  onOpenTourModal();
                }}
                className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                Book Guided Visit for This Facility
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
