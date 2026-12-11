import { useState } from 'react';
import { Sparkles, Maximize2, X, Play } from 'lucide-react';

interface FacilityItem {
  id: string;
  title: string;
  category: 'labs' | 'sports' | 'arts' | 'campus';
  categoryLabel: string;
  image: string;
  videoUrl?: string;
  aspect: string;
  description: string;
}

export function FacilitiesGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [previewImage, setPreviewImage] = useState<FacilityItem | null>(null);

  const items: FacilityItem[] = [
    {
      id: 'transport-bus',
      title: 'GPS-Monitored School Bus Transit Fleet',
      category: 'campus',
      categoryLabel: 'Campus Fleet',
      image: '/assets/images/transport-bus.jpg',
      aspect: 'col-span-1 md:col-span-2 row-span-1',
      description: 'Comprehensive RTO-certified fleet of GPS-equipped yellow school buses providing secure transit across Durg, Bhilai, Chandkhuri, and nearby townships with trained female attendants.'
    },
    {
      id: 'science-lab',
      title: 'High-Tech Science & Chemistry Lab',
      category: 'labs',
      categoryLabel: 'Laboratories',
      image: '/assets/images/lab-science.jpg',
      aspect: 'col-span-1 md:col-span-1 row-span-1',
      description: 'Hands-on experiential learning where students conduct real chemistry, physics, and biology experiments under faculty supervision.'
    },
    {
      id: 'smart-city-exhibit',
      title: 'Student Innovation & Smart City Projects',
      category: 'labs',
      categoryLabel: 'Experiential STEM',
      image: '/assets/images/students/smart-city-commerce.jpg',
      aspect: 'col-span-1 md:col-span-1 row-span-1',
      description: 'Senior students designing practical models of smart infrastructure, commerce, and sustainable urban ecosystems in annual project exhibitions.'
    },
    {
      id: 'cultural-dance',
      title: 'Cultural Stage Performances & Annual Day',
      category: 'arts',
      categoryLabel: 'Cultural Arts',
      image: '/assets/images/cultural-annual.jpg',
      aspect: 'col-span-1 md:col-span-2 row-span-1',
      description: 'Annual cultural showcase under the official Sun Public School banner, fostering stage confidence, dance, vocal music, and artistic teamwork.'
    },
    {
      id: 'yoga-day',
      title: 'International Yoga Day & Physical Wellness',
      category: 'sports',
      categoryLabel: 'Wellness & Yoga',
      image: '/assets/videos/yoga_celebration_poster.jpg',
      videoUrl: '/assets/videos/yoga_celebration.mp4',
      aspect: 'col-span-1 md:col-span-1 row-span-1',
      description: 'Annual International Yoga Day celebrations and daily morning conditioning sessions fostering concentration, mental balance, and physical health.'
    },
    {
      id: 'regional-craft',
      title: 'Social Science & Heritage Model Fair',
      category: 'arts',
      categoryLabel: 'Arts & Heritage',
      image: '/assets/images/students/regional-culture-craft.jpg',
      aspect: 'col-span-1 md:col-span-1 row-span-1',
      description: 'Experiential social science exhibition where students construct handcrafted geographic and cultural dioramas showcasing India’s diversity.'
    },
    {
      id: 'sports-ground',
      title: 'Outdoor Sports & Athletics Grounds',
      category: 'sports',
      categoryLabel: 'Physical Education',
      image: '/assets/images/sports-ground.jpg',
      aspect: 'col-span-1 md:col-span-1 row-span-1',
      description: 'Expansive fields for football, athletics, team sports, and daily morning yoga for physical fitness and mental focus.'
    },
    {
      id: 'student-council',
      title: 'Investiture Ceremony & Student Leadership',
      category: 'campus',
      categoryLabel: 'Leadership',
      image: '/assets/images/student-council.jpg',
      aspect: 'col-span-1 md:col-span-1 row-span-1',
      description: 'Head Boy, Head Girl, Prefects and student council sworn in with school leadership and faculty mentors.'
    },
    {
      id: 'early-years-pool',
      title: 'Joyful Early Years Splash & Play Day',
      category: 'sports',
      categoryLabel: 'Foundational Stage',
      image: '/assets/images/students/early-years-splash.jpg',
      aspect: 'col-span-1 md:col-span-1 row-span-1',
      description: 'Safe, colorful, and joyful experiential water play day designed specifically for kindergarten sensory exploration and motor development.'
    },
    {
      id: 'campus-assembly',
      title: 'Courtyard Assembly & Morning Reflections',
      category: 'campus',
      categoryLabel: 'Campus Estate',
      image: '/assets/images/assembly-courtyard.jpg',
      aspect: 'col-span-1 md:col-span-2 row-span-1',
      description: 'Central 4-story academic courtyard accommodating over 1,000 students for morning assembly, values reflections, and anthem.'
    }
  ];

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(item => item.category === selectedCategory);

  return (
    <section id="facilities" className="py-12 lg:py-16 bg-slate-50/70 border-b border-slate-200 relative">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 lg:mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-200">
              <span>Campus Life & Infrastructure</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-950 tracking-tight">
              Spaces Designed for Exploration & Growth
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Authentic glimpses of everyday learning, state-of-the-art laboratories, and vibrant stage celebrations at Sun Public School.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Spaces' },
              { id: 'labs', label: 'Labs & Tech' },
              { id: 'sports', label: 'Sports & Play' },
              { id: 'arts', label: 'Arts & Culture' },
              { id: 'campus', label: 'Classrooms' },
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedCategory(filter.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  selectedCategory === filter.id
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid with Asymmetric Composition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden bg-white shadow-soft hover:shadow-premium border border-slate-200/80 transition-all duration-300 flex flex-col cursor-pointer"
              onClick={() => setPreviewImage(item)}
            >
              {/* Image Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-md bg-white/90 text-navy-950 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm border border-slate-200/80 shadow-xs">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Video Indicator if videoUrl exists */}
                {item.videoUrl && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-950/90 backdrop-blur-sm text-white text-[10px] font-bold shadow-sm border border-white/20">
                    <Play className="w-3 h-3 fill-current text-amber-400" />
                    <span>Watch Video</span>
                  </div>
                )}

                {/* Zoom Icon overlay */}
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-navy-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-soft">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Text Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-navy-900 mb-1.5 group-hover:text-sun-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Assurance Note */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sun-500/10 text-sun-600 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-navy-900">
                Educational Excursions & Scholarship Opportunities
              </h4>
              <p className="text-xs text-slate-500">
                Regular field trips to historical landmarks, science centres, and innovation hubs across Chhattisgarh and India.
              </p>
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-lg bg-navy-50 text-navy-800 text-xs font-semibold whitespace-nowrap">
            Verified Facility • Leaflet 2026–27
          </span>
        </div>

      </div>

      {/* Lightbox Preview Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-slate-950 flex items-center justify-center">
              {previewImage.videoUrl ? (
                <video
                  src={previewImage.videoUrl}
                  poster={previewImage.image}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <img
                  src={previewImage.image}
                  alt={previewImage.title}
                  className="w-full h-full object-contain"
                />
              )}
              <button
                onClick={() => setPreviewImage(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-white/95 text-slate-700 hover:text-navy-950 shadow-md border border-slate-200 transition-colors z-10"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-7 bg-white">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block mb-1">
                {previewImage.categoryLabel}
              </span>
              <h3 className="font-display text-xl font-bold text-navy-950 mb-2">
                {previewImage.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {previewImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
