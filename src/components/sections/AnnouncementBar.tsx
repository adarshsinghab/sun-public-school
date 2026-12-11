import { Bell, Sparkles, ChevronRight } from 'lucide-react';
import { useAdminStore } from '../../services/adminStore';

interface AnnouncementBarProps {
  onOpenAdmissions: () => void;
}

export function AnnouncementBar({ onOpenAdmissions }: AnnouncementBarProps) {
  const store = useAdminStore();
  const announcementItems = store.getAnnouncements();
  const activeList = announcementItems.filter((i) => i.active).map((i) => i.text);

  const announcements = activeList.length > 0 ? activeList : [
    "ADMISSIONS OPEN FOR SESSION 2026–27: NURSERY TO CLASS 12TH (CBSE ENGLISH MEDIUM)",
    "DAY BOARDING & SEPARATE RESIDENTIAL HOSTELS FOR BOYS & GIRLS WITH NUTRITIOUS MEALS",
    "ADMISSIONS HELPLINE: 78982-11111 / 91091-86601 / 91091-86607"
  ];

  return (
    <aside aria-label="Official Institutional Announcements" className="relative z-30 bg-blue-950 border-y border-blue-900 py-2.5 overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 flex items-center gap-4">
        {/* Fixed Announcement Tag */}
        <div className="flex-shrink-0 flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-500 text-blue-950 text-xs font-bold uppercase tracking-wider shadow-xs">
          <Bell className="w-3.5 h-3.5 text-blue-950" />
          <span>Notice</span>
        </div>

        {/* Marquee Wrapper with Pause on Hover */}
        <div className="overflow-hidden flex-1 group">
          <div className="flex items-center gap-12 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
            {announcements.concat(announcements).map((item, index) => (
              <div key={index} className="flex items-center gap-3 text-xs text-white/90 font-medium tracking-wide">
                <Sparkles className="w-3 h-3 text-sky-400 flex-shrink-0" />
                <span>{item}</span>
                <span className="text-white/20 mx-2">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action Button */}
        <button
          onClick={onOpenAdmissions}
          className="flex-shrink-0 hidden md:flex items-center gap-1 text-xs text-sky-300 hover:text-white font-semibold uppercase tracking-wider transition-colors ml-2"
        >
          <span>Apply Now</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
