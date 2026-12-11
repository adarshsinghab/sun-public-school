import { Link } from 'react-router-dom';
import { Bell, Download, FileText, ChevronRight, Calendar, ArrowUpRight, Sparkles, ShieldCheck } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { useAdminStore } from '../../services/adminStore';

export function NoticeAndDownloads() {
  const store = useAdminStore();
  const circularNotices = store.getCircularNotices().filter((n) => n.active);

  const notices = circularNotices.length > 0 ? circularNotices : [
    {
      id: "fallback-1",
      date: "Session 2026–27",
      title: "Admissions Open for Nursery through Class XII",
      category: "Admissions",
      description: "Registration forms available online and at the Chandkhuri campus admissions desk. Early enrollment scholarships active.",
      badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200"
    }
  ];

  const downloads = [
    {
      title: "Academic & Exam Calendar 2026–27",
      fileSize: "401 KB",
      format: "PDF",
      url: "/documents/academic-calendar-2026-27.pdf",
      description: "Official evaluation schedules, unit tests, board examinations & holidays."
    },
    {
      title: "Prescribed NCERT Book List 2026–27",
      fileSize: "371 KB",
      format: "PDF",
      url: "/documents/book-list-2026-27.pdf",
      description: "Nursery to Class 12 standard NCERT textbook lists with non-commercial declaration."
    },
    {
      title: "Class-Wise Approved Fee Structure",
      fileSize: "365 KB",
      format: "PDF",
      url: "/documents/fees-structure-2026-27.pdf",
      description: "Complete transparent breakdown of tuition fees and 6 installments."
    },
    {
      title: "Standard Transfer Certificate Proforma",
      fileSize: "371 KB",
      format: "PDF",
      url: "/documents/transfer-certificate-format.pdf",
      description: "Official CBSE proforma format for student transfer and verification."
    },
    {
      title: "Student Safety Guidelines Framework",
      fileSize: "7.6 MB",
      format: "PDF",
      url: "/documents/school-safety-guidelines.pdf",
      description: "Comprehensive institutional disaster management and bus safety protocols."
    },
    {
      title: "SARAS 7.0 Mandatory Public Disclosure",
      fileSize: "185 KB",
      format: "PDF",
      url: "/documents/mandatory-disclosure-details-saras.pdf",
      description: "Official statutory Appendix-IX disclosure proforma covering school metrics, faculty & results."
    },
    {
      title: "CBSE Mandatory Disclosures Appendix-IX",
      fileSize: "Portal",
      format: "DOCS",
      url: "/disclosures",
      description: "Official stamped government NOCs, fire safety clearances (2025 & 2026), land title, and building safety clearances."
    }
  ];

  return (
    <section className="py-12 lg:py-16 bg-slate-50/70 border-b border-slate-200 relative">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
              <Bell className="w-3.5 h-3.5 text-sky-700" />
              <span>Information & Transparency Center</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight">
              News, Updates & Official Downloads
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Stay updated with real-time academic announcements and access all official CBSE regulatory documents, textbook lists, and examination calendars.
            </p>
          </div>

          <Link
            to="/disclosures"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors self-start lg:self-auto group"
          >
            <span>All 26 Disclosures</span>
            <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 2-Column Split: Notices & Downloads */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Live Notice Board (6 cols) */}
          <div className="lg:col-span-6 bg-white p-7 sm:p-9 rounded-3xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200">
                    <Bell className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-950">
                    Campus Notice Board
                  </h3>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Feed
                </span>
              </div>

              <div className="space-y-4">
                {notices.map((notice, nIdx) => (
                  <div
                    key={nIdx}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50/60 hover:bg-amber-50/40 border border-slate-200/80 hover:border-amber-200 transition-all duration-200 group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${notice.badgeColor}`}>
                        {notice.category}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 font-medium">
                        {notice.date}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-sm sm:text-base text-navy-950 group-hover:text-amber-800 transition-colors mb-1">
                      {notice.title}
                    </h4>

                    <p className="text-xs text-slate-600 font-normal leading-relaxed">
                      {notice.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Updated daily by Administrative Office</span>
              <Link to="/contact" className="font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1">
                <span>Inquire Desk</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: 1-Click Official Downloads (6 cols) */}
          <div className="lg:col-span-6 bg-white p-7 sm:p-9 rounded-3xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200">
                  <Download className="w-4 h-4" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-950">
                  Official School Downloads
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500">
                Verified PDFs
              </span>
            </div>

            <div className="space-y-3">
              {downloads.map((item, dIdx) => (
                <a
                  key={dIdx}
                  href={item.url}
                  download={item.format === 'PDF'}
                  className="p-3.5 sm:p-4 rounded-2xl bg-slate-50/60 hover:bg-slate-100 border border-slate-200/80 hover:border-slate-300 transition-all flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-amber-600 flex-shrink-0 shadow-2xs">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-navy-950 group-hover:text-amber-800 transition-colors truncate">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 truncate">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-slate-600 font-bold">
                      {item.fileSize}
                    </span>
                    <div className="w-7 h-7 rounded-lg bg-amber-50 group-hover:bg-amber-500 text-amber-700 group-hover:text-white flex items-center justify-center transition-colors">
                      <Download className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>CBSE Appendix-IX Certified</span>
              </span>
              <Link to="/disclosures" className="font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1">
                <span>View All 26 Documents</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
