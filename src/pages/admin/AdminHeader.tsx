import { Link } from 'react-router-dom';
import { ExternalLink, ShieldCheck, User, LogOut, Bell } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { AdminTab } from './AdminSidebar';

interface AdminHeaderProps {
  activeTab: AdminTab;
  onLogout: () => void;
}

const TAB_TITLES: Record<AdminTab, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Dashboard Overview',
    subtitle: 'System metrics, verified compliance status, and recent activity'
  },
  gallery: {
    title: 'School Photo Gallery Management',
    subtitle: 'Upload, arrange sequence, set display patterns, and manage campus photos'
  },
  documents: {
    title: 'Mandatory CBSE Documents & NOCs',
    subtitle: 'Control statutory Appendix-IX records, upload renewed certificates, and edit dates'
  },
  inquiries: {
    title: 'Admission Inquiries & Leads Inbox',
    subtitle: 'Review, manage, track status, and export candidate leads from all website forms'
  },
  notices: {
    title: 'Announcement Ticker & Notice Board',
    subtitle: 'Manage live marquee banner notices and homepage official circulars'
  },
  settings: {
    title: 'School Configuration & Security',
    subtitle: 'Manage official helplines, institutional details, and security password'
  }
};

export function AdminHeader({ activeTab, onLogout }: AdminHeaderProps) {
  const current = TAB_TITLES[activeTab] || {
    title: 'Administration',
    subtitle: 'Sun Public School Management Console'
  };

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30 shadow-2xs">
      <div>
        <h1 className="font-display text-lg sm:text-xl font-bold text-blue-950 tracking-tight">
          {current.title}
        </h1>
        <p className="text-xs text-slate-500 hidden sm:block">
          {current.subtitle}
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
        <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-900 border border-blue-200 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
          <span>Session {SCHOOL_INFO.session}</span>
        </span>

        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          <span>Live Site</span>
        </Link>

        {/* Admin User Chip */}
        <div className="flex items-center gap-2.5 pl-2 sm:pl-3 sm:border-l sm:border-slate-200">
          <div className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-xs">
            SPS
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-bold text-blue-950 leading-tight">Admin Desk</div>
            <div className="text-[10px] text-slate-500 leading-tight">Sun Public School</div>
          </div>
        </div>
      </div>
    </header>
  );
}

