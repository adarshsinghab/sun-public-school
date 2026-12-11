import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Image,
  FileText,
  Inbox,
  Bell,
  Settings,
  LogOut,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';

export type AdminTab = 'dashboard' | 'gallery' | 'documents' | 'inquiries' | 'notices' | 'settings';

interface AdminSidebarProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  newInquiriesCount: number;
  onLogout: () => void;
}

export function AdminSidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  newInquiriesCount,
  onLogout
}: AdminSidebarProps) {
  const menuItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'gallery', label: 'Gallery Management', icon: Image },
    { id: 'documents', label: 'Mandatory Documents', icon: FileText },
    { id: 'inquiries', label: 'Admission Inquiries', icon: Inbox, badge: newInquiriesCount },
    { id: 'notices', label: 'Notices & Announcements', icon: Bell },
    { id: 'settings', label: 'Settings & Security', icon: Settings }
  ];

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-40 bg-blue-950 text-white flex flex-col justify-between transition-all duration-300 border-r border-blue-900 ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Top Header */}
      <div>
        <div className="h-20 flex items-center justify-between px-5 border-b border-blue-900/80">
          <Link to="/" className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex-shrink-0 flex items-center justify-center shadow-xs">
              <img src="/LOGO.webp" alt="Sun Public School" className="w-full h-full object-contain" />
            </div>
            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-display text-sm font-bold tracking-tight text-white truncate">
                  SUN PUBLIC SCHOOL
                </span>
                <span className="text-[10px] text-sky-300 font-semibold uppercase tracking-wider">
                  Admin Console
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-slate-300 hover:text-white transition-colors"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-label="Toggle sidebar collapse"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation List */}
        <nav className="p-3 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                title={collapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-xs font-semibold transition-all relative ${
                  isActive
                    ? 'bg-blue-900 text-white font-bold shadow-xs'
                    : 'text-slate-300 hover:bg-blue-900/50 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />

                {!collapsed && (
                  <span className="truncate flex-1 text-left">{item.label}</span>
                )}

                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`inline-flex items-center justify-center text-[10px] font-bold rounded-full flex-shrink-0 ${
                      collapsed
                        ? 'absolute top-1.5 right-1.5 w-4 h-4 bg-amber-500 text-blue-950'
                        : 'px-2 py-0.5 bg-amber-500 text-blue-950'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Controls */}
      <div className="p-3 border-t border-blue-900/80 space-y-1">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          title={collapsed ? 'View Public Website' : undefined}
          className="w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:bg-blue-900/50 hover:text-white transition-colors"
        >
          <ExternalLink className="w-4 h-4 flex-shrink-0 text-sky-400" />
          {!collapsed && <span>View Public Website</span>}
        </Link>

        <button
          onClick={onLogout}
          title={collapsed ? 'Sign Out' : undefined}
          className="w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-red-300 hover:bg-red-950/40 hover:text-red-200 transition-colors"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}

