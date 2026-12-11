import { Hero } from '../components/sections/Hero';
import { AnnouncementBar } from '../components/sections/AnnouncementBar';
import { AboutNarrative } from '../components/sections/AboutNarrative';
import { FacilitiesBento } from '../components/sections/FacilitiesBento';
import { TopPerformers } from '../components/sections/TopPerformers';
import { NoticeAndDownloads } from '../components/sections/NoticeAndDownloads';
import { StickyContentWrapper } from '../components/ui/sticky-content-wrapper';
import { Houses } from '../components/sections/Houses';
import { ManagementSpeaks } from '../components/sections/ManagementSpeaks';
import { InlineAdmissionEnquiry } from '../components/sections/InlineAdmissionEnquiry';
import { ContactLocation } from '../components/sections/ContactLocation';

interface HomePageProps {
  onOpenTourModal: () => void;
}

export function HomePage({ onOpenTourModal }: HomePageProps) {
  return (
    <div className="bg-white">
      {/* 1. Kinetic Hero Stage */}
      <Hero onOpenAdmissions={onOpenTourModal} />

      {/* 2. Live Session 2026-27 Announcement Ticker */}
      <AnnouncementBar onOpenAdmissions={onOpenTourModal} />

      {/* 3. Welcome to Sun Public School (Institutional Narrative & Pedagogical Values) */}
      <AboutNarrative />

      {/* 4. Facilities @ Sun Public School (The Iconic 6 Cards Bento Grid) */}
      <FacilitiesBento />

      {/* 5. Top Performers of the Year & National Stars (CBSE Board Excellence) */}
      <TopPerformers />

      {/* 6. Campus Notice Board & 1-Click Official Downloads (CBSE Circulars, Booklist, Calendar) */}
      <NoticeAndDownloads />

      {/* 7. The 21st.dev Interactive Campus Life Showcase */}
      <div className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 mb-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <span>The Sun Public School Experience</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight">
            Designed for Intellectual Discovery & Holistic Growth
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-normal">
            Explore how our campus architecture, laboratories, athletic fields, and boarding communities come together to inspire every student.
          </p>
        </div>

        <StickyContentWrapper />
      </div>

      {/* 8. The Four Houses Fraternity (Tagore, Shivaji, Ashoka, Raman) */}
      <Houses />

      {/* 9. Management & Leadership Speaks (The People Behind Us) */}
      <ManagementSpeaks />

      {/* 11. Direct Admission Enquiry & Campus Visit Form */}
      <InlineAdmissionEnquiry />

      {/* 12. Campus Location, Helplines & Coordinates */}
      <ContactLocation />
    </div>
  );
}

export default HomePage;
