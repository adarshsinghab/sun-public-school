import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  ChevronRight,
  Maximize2,
  X,
  ChevronLeft,
  Calendar,
  Sparkles,
  GraduationCap,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { useAdminStore } from '../services/adminStore';
import { GalleryImageItem } from '../services/defaultData';
import { SCHOOL_INFO } from '../data/schoolInfo';

interface GalleryPageProps {
  onOpenTourModal?: () => void;
}

export function GalleryPage({ onOpenTourModal }: GalleryPageProps) {
  const store = useAdminStore();
  const images = store.getGalleryImages();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: `All Moments (${images.length})` },
    { id: 'campus', label: 'Campus & Infrastructure' },
    { id: 'labs', label: 'Laboratories & STEM' },
    { id: 'cultural', label: 'Cultural & Annual Events' },
    { id: 'sports', label: 'Sports, Yoga & Wellness' },
    { id: 'foundational', label: 'Foundational & Early Years' },
    { id: 'leadership', label: 'Leadership & Houses' }
  ];

  const filteredImages = useMemo(() => {
    if (activeCategory === 'all') return images;
    return images.filter((img) => img.category === activeCategory);
  }, [images, activeCategory]);

  // Lightbox keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredImages.length]);

  const activeLightboxImage: GalleryImageItem | null =
    lightboxIndex !== null ? filteredImages[lightboxIndex] || null : null;

  return (
    <div className="pt-36 sm:pt-40 pb-20 bg-slate-50/50 min-h-screen">
      {/* Editorial Header */}
      <section className="py-10 sm:py-14 bg-slate-50/70 border-b border-slate-200/80">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
            <Link to="/" className="hover:text-blue-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/facilities" className="hover:text-blue-900 transition-colors">
              Campus Life
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-950 font-semibold">Campus & School Photo Gallery</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
                <Camera className="w-4 h-4 text-sky-700" />
                <span>Visual Journey of Sun Public School</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
                Life, Learning & Campus Memories
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Explore life at Sun Public School through our photographic archives. From experiential
                science investigations and smart classrooms to state-level sports competitions,
                joyful kindergarten splash days, and vibrant cultural stage showcases across our Lake
                View Road campus in Chandkhuri, Durg.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex-shrink-0">
              <div className="px-3 py-2 border-r border-slate-100">
                <div className="text-2xl font-extrabold text-blue-950">{images.length}+</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Campus Photos
                </div>
              </div>
              <div className="px-3 py-2 border-r border-slate-100">
                <div className="text-2xl font-extrabold text-blue-950">6</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Specialized Wings
                </div>
              </div>
              <div className="px-3 py-2">
                <div className="text-2xl font-extrabold text-amber-700">100%</div>
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Authentic Records
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery Area */}
      <section className="py-12 sm:py-16">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 flex-shrink-0">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 border ${
                  activeCategory === cat.id
                    ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery Bento / Responsive Grid */}
          {filteredImages.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8">
              <Camera className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-display text-lg font-bold text-slate-700">No photos in this category yet</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Check back shortly or select "All Moments" to browse the full photographic archive.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[280px]">
              {filteredImages.map((img, index) => {
                const isWide = img.aspect === 'wide';
                const isTall = img.aspect === 'tall';

                return (
                  <div
                    key={img.id}
                    onClick={() => setLightboxIndex(index)}
                    className={`group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-xs cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                      isWide ? 'sm:col-span-2 row-span-1' : isTall ? 'col-span-1 row-span-2' : 'col-span-1 row-span-1'
                    }`}
                  >
                    {/* Image with smooth zoom */}
                    <img
                      src={img.imageUrl}
                      alt={img.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback image if custom path fails
                        (e.target as HTMLImageElement).src = '/assets/images/smart-classroom.jpg';
                      }}
                    />

                    {/* Dark gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-blue-950 text-[10px] font-bold uppercase tracking-wider shadow-xs">
                        {img.categoryLabel}
                      </span>

                      <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Bottom Caption */}
                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 pointer-events-none">
                      <h3 className="font-display text-sm sm:text-base font-bold text-white line-clamp-2 leading-snug drop-shadow-xs mb-1 group-hover:text-amber-300 transition-colors">
                        {img.title}
                      </h3>
                      <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-normal">
                        {img.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Institutional Guided Tour CTA Strip */}
      <section className="mt-8">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="rounded-3xl bg-blue-950 text-white p-8 sm:p-12 border border-blue-900 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-md">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Experience the Campus in Person</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Visit Sun Public School, Chandkhuri
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Pictures tell a compelling story, but nothing compares to experiencing our green campus,
                meeting our experienced faculty, and seeing our modern science and computer labs first-hand.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
              <button
                onClick={() => {
                  if (onOpenTourModal) onOpenTourModal();
                }}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-blue-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                Schedule Guided Campus Tour
              </button>

              <Link
                to="/admissions"
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-blue-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                Apply for Session 2026–27
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Full-Screen Lightbox Modal */}
      {activeLightboxImage && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls Bar */}
            <div className="flex items-center justify-between p-4 sm:px-6 bg-slate-950/60 border-b border-slate-800 text-white">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-blue-900/80 border border-blue-700/60 text-xs font-bold text-blue-200 uppercase tracking-wider">
                  {activeLightboxImage.categoryLabel}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {lightboxIndex + 1} of {filteredImages.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  aria-label="Close Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Stage Image */}
            <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[340px] sm:min-h-[460px]">
              <img
                src={activeLightboxImage.imageUrl}
                alt={activeLightboxImage.title}
                className="max-h-[65vh] w-auto max-w-full object-contain mx-auto select-none"
              />

              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) =>
                    prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1
                  );
                }}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-black/90 text-white transition-all border border-white/10"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) =>
                    prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0
                  );
                }}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-black/90 text-white transition-all border border-white/10"
                aria-label="Next Image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption & Details */}
            <div className="p-4 sm:p-6 bg-slate-950 text-white border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display text-base sm:text-lg font-bold text-white mb-1">
                  {activeLightboxImage.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl font-normal">
                  {activeLightboxImage.description}
                </p>
              </div>

              <div className="flex-shrink-0 text-right">
                <span className="text-[11px] text-slate-500 uppercase tracking-wider block font-semibold">
                  Location & Campus
                </span>
                <span className="text-xs text-sky-400 font-medium">
                  Chandkhuri Campus, Durg (C.G.)
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

