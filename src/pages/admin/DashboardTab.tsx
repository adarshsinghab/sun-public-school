import {
  Image,
  FileText,
  Inbox,
  Bell,
  ArrowRight,
  Download,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { useAdminStore } from '../../services/adminStore';
import { AdminTab } from './AdminSidebar';
import { SCHOOL_INFO } from '../../data/schoolInfo';

interface DashboardTabProps {
  onSelectTab: (tab: AdminTab) => void;
}

export function DashboardTab({ onSelectTab }: DashboardTabProps) {
  const store = useAdminStore();
  const gallery = store.getGalleryImages();
  const documents = store.getDocuments();
  const inquiries = store.getInquiries();
  const announcements = store.getAnnouncements();

  const newInquiries = inquiries.filter((i) => i.status === 'new');
  const mandatoryDocsCount = documents.filter((d) => d.isMandatoryCbse).length;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-blue-950 text-white border border-blue-900 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold uppercase tracking-wider mb-2.5 border border-sky-400/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Authorized Management Panel</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
            Welcome to Sun Public School Administration
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Manage your school photo gallery, maintain statutory CBSE Appendix-IX disclosure records,
            process student admission inquiries, and update official website announcements in real time.
          </p>
        </div>

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            {inquiries.length > 0 && (
              <button
                onClick={() => store.exportInquiriesToCSV()}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-blue-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-xs flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Export Leads CSV</span>
              </button>
            )}
          </div>
      </div>

      {/* 4 Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Gallery Metric */}
        <div
          onClick={() => onSelectTab('gallery')}
          className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-900 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Photo Gallery
            </span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center group-hover:bg-blue-900 group-hover:text-white transition-colors">
              <Image className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-blue-950 mb-1">{gallery.length}</div>
          <div className="text-xs text-slate-500 flex items-center justify-between">
            <span>Active Campus Images</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Documents Metric */}
        <div
          onClick={() => onSelectTab('documents')}
          className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-900 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Mandatory Docs
            </span>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-800 flex items-center justify-center group-hover:bg-sky-800 group-hover:text-white transition-colors">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-blue-950 mb-1">{documents.length}</div>
          <div className="text-xs text-slate-500 flex items-center justify-between">
            <span>{mandatoryDocsCount} CBSE Appx-IX records</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Inquiries Metric */}
        <div
          onClick={() => onSelectTab('inquiries')}
          className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-900 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Admission Leads
            </span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Inbox className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-1">
            <div className="text-3xl font-extrabold text-blue-950">{inquiries.length}</div>
            {newInquiries.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                {newInquiries.length} New
              </span>
            )}
          </div>
          <div className="text-xs text-slate-500 flex items-center justify-between">
            <span>Website Form Submissions</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Announcements Metric */}
        <div
          onClick={() => onSelectTab('notices')}
          className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-900 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Live Tickers
            </span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center group-hover:bg-purple-800 group-hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-blue-950 mb-1">{announcements.length}</div>
          <div className="text-xs text-slate-500 flex items-center justify-between">
            <span>Running Notice Items</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Grid: Recent Leads & Institutional Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Recent Inquiries */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
            <div>
              <h3 className="font-display text-base font-bold text-blue-950">
                Recent Admission & Tour Inquiries
              </h3>
              <p className="text-xs text-slate-500">
                Latest submissions from website visitors
              </p>
            </div>
            <button
              onClick={() => onSelectTab('inquiries')}
              className="text-xs font-bold text-blue-900 hover:text-blue-700 flex items-center gap-1"
            >
              <span>View All ({inquiries.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {inquiries.length === 0 ? (
            <div className="py-10 text-center flex flex-col items-center justify-center p-6 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
              <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-2">
                <Inbox className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-xs text-slate-700">No Admission Inquiries Yet</h4>
              <p className="text-[11px] text-slate-400 max-w-xs mt-0.5">
                New inquiries submitted from the website forms will automatically appear here in real time.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {inquiries.slice(0, 4).map((lead) => (
                <div
                  key={lead.id}
                  className="p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-xs text-blue-950 truncate">{lead.parentName}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-semibold">
                        {lead.grade || 'General'}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-3">
                      <span className="font-mono text-[11px] text-slate-700">{lead.phone}</span>
                      <span>•</span>
                      <span className="truncate text-[11px]">{lead.source}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        lead.status === 'new'
                          ? 'bg-amber-100 text-amber-800'
                          : lead.status === 'contacted'
                          ? 'bg-blue-100 text-blue-800'
                          : lead.status === 'enrolled'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {lead.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right 5 Cols: Institutional Overview & Quick Links */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 mb-4 border-b border-slate-100">
              <ShieldCheck className="w-5 h-5 text-blue-900" />
              <h3 className="font-display text-base font-bold text-blue-950">
                Institutional Profile
              </h3>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">CBSE Affiliation No:</span>
                <span className="font-bold text-blue-950 font-mono">{SCHOOL_INFO.affiliation.number}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">School Code:</span>
                <span className="font-bold text-blue-950 font-mono">{SCHOOL_INFO.affiliation.schoolCode}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Managing Society:</span>
                <span className="font-semibold text-slate-800">Holistic Foundation Bhilai</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Campus Location:</span>
                <span className="font-semibold text-slate-800">Chandkhuri, Durg (C.G.)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Campus Land Area:</span>
                <span className="font-bold text-emerald-800">{SCHOOL_INFO.location.landAreaSqMtr.toLocaleString()} Sq. Mtrs (~2.45 Acres)</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Enrolled Scholars:</span>
                <span className="font-bold text-blue-950">541 Scholars</span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100">
            <a
              href="/documents/mandatory-disclosure-details-saras.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Official SARAS Proforma (PDF)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

