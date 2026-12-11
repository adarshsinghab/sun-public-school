import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Download, ExternalLink, ChevronRight, Search, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolInfo';
import { PublicDocument } from '../data/documentsData';
import { useAdminStore } from '../services/adminStore';
import { FeeTransparency } from '../components/sections/FeeTransparency';
import { EnrollmentStrength } from '../components/sections/EnrollmentStrength';
import { DocumentModal } from '../components/ui/DocumentModal';

export function DisclosuresPage() {
  const store = useAdminStore();
  const documents = store.getDocuments();

  const [selectedDoc, setSelectedDoc] = useState<PublicDocument | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: `All ${documents.length} Documents` },
    { id: 'mandatory', label: 'CBSE Mandatory (Appx. IX)' },
    { id: 'academic', label: 'Academic & Curriculum' },
    { id: 'admissions', label: 'Admissions & Fee Compliance' },
    { id: 'governance', label: 'Governance & SMC' },
    { id: 'infrastructure', label: 'Infrastructure & Safety' },
  ];

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const matchesCategory = filterCategory === 'all' || doc.category === filterCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q) ||
        doc.authority.toLowerCase().includes(q) ||
        doc.referenceNo.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [documents, filterCategory, searchQuery]);

  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-slate-50/50">
      {/* Page Header */}
      <section className="py-10 sm:py-14 bg-slate-50/70 border-b border-slate-200/80">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
            <Link to="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-950 font-semibold">Mandatory CBSE Disclosures</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
                <ShieldCheck className="w-4 h-4 text-sky-700" />
                <span>CBSE Circular Appendix-IX Compliant Portal</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
                Mandatory Public Disclosures
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                In strict accordance with the Central Board of Secondary Education (CBSE), New Delhi guidelines, Sun Public School publishes all regulatory NOCs, safety approvals, approved fee schedules, academic calendars, textbook booklists, and governance records for complete public verification.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-xs text-slate-700 self-start lg:self-auto flex-shrink-0 min-w-[280px]">
              <div className="font-bold text-blue-950 text-sm mb-1.5 flex items-center justify-between">
                <span>CBSE Affiliation: {SCHOOL_INFO.affiliation.number}</span>
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <div className="text-slate-600 mb-1">School Code: <strong>{SCHOOL_INFO.affiliation.schoolCode}</strong></div>
              <div className="text-blue-900 font-semibold mb-2">Senior Secondary (Nursery to 12th)</div>
              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 mb-3">
                Affiliation Cycle: 2025–2030 (Active)
              </div>
              <a
                href="/documents/mandatory-disclosure-details-saras.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span>SARAS 7.0 Disclosure PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Part A: General Institutional Information Table */}
      <section className="py-10 bg-white border-b border-slate-200/80">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block mb-1">
                Part A: Statutory General Information
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-blue-950">
                Institutional Identifiers & Regulatory Summary
              </h2>
            </div>
            <span className="text-xs font-mono bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg border border-slate-200 self-start sm:self-auto">
              Appendix IX Table 1.1
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <tbody className="divide-y divide-slate-100">
                  <tr className="bg-slate-50/50">
                    <td className="py-3.5 px-5 font-bold text-blue-950 w-1/3">Name of the School</td>
                    <td className="py-3.5 px-5 text-slate-700 font-medium">{SCHOOL_INFO.name}</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-bold text-blue-950">CBSE Affiliation Number</td>
                    <td className="py-3.5 px-5 text-blue-900 font-mono font-bold">{SCHOOL_INFO.affiliation.number}</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="py-3.5 px-5 font-bold text-blue-950">School Code</td>
                    <td className="py-3.5 px-5 text-slate-700 font-mono font-bold">{SCHOOL_INFO.affiliation.schoolCode}</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-bold text-blue-950">Complete Address & Location</td>
                    <td className="py-3.5 px-5 text-slate-700">Lake View Road, Chandkhuri, Durg, Chhattisgarh — 491001</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="py-3.5 px-5 font-bold text-blue-950">Registered Society / Trust</td>
                    <td className="py-3.5 px-5 text-slate-700">{SCHOOL_INFO.society.name} (Reg. No. {SCHOOL_INFO.society.registrationNo})</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-bold text-blue-950">Affiliation Status</td>
                    <td className="py-3.5 px-5 text-slate-700 font-medium">Senior Secondary Level (Nursery to Class 12, Science & Commerce Streams)</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="py-3.5 px-5 font-bold text-blue-950">Principal Name & Qualification</td>
                    <td className="py-3.5 px-5 text-slate-700 font-semibold">{SCHOOL_INFO.leadership.principal} ({SCHOOL_INFO.leadership.principalQualification})</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-bold text-blue-950">Official Email ID</td>
                    <td className="py-3.5 px-5 text-slate-700 font-mono font-medium">{SCHOOL_INFO.contacts.email}</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="py-3.5 px-5 font-bold text-blue-950">Official Contact Helplines</td>
                    <td className="py-3.5 px-5 text-slate-700 font-semibold">{SCHOOL_INFO.contacts.phone1} / {SCHOOL_INFO.contacts.phone2}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Part B: Student Enrollment Strength (Session 2026–27) - Statutory Appendix-IX Domain */}
      <section className="py-10 bg-slate-50/70 border-b border-slate-200/80">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <EnrollmentStrength />
        </div>
      </section>

      {/* Part C: Regulatory Certificates & Documents Grid */}
      <section className="py-12">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block mb-1">
                Part C: Stamped Documents & Approvals
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                Official Stamped Documents & Certifications
              </h2>
            </div>

            <div className="text-xs text-slate-500 bg-white px-3.5 py-1.5 rounded-xl border border-slate-200/80 shadow-xs self-start md:self-auto font-medium">
              Showing <strong>{filteredDocs.length}</strong> of <strong>{documents.length}</strong> Official Records
            </div>
          </div>

          {/* Search & Category Filter Toolbar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Category Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilterCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    filterCategory === cat.id
                      ? 'bg-amber-600 text-white shadow-xs font-bold'
                      : 'bg-slate-100 text-slate-600 hover:text-navy-950 hover:bg-slate-200 border border-slate-200/60'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input Box */}
            <div className="relative w-full lg:w-80 flex-shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, authority or ref no..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 hover:bg-white focus:bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
              />
            </div>
          </div>

          {/* Documents Grid */}
          {filteredDocs.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 shadow-xs">
              <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-700">No documents found matching your filter</p>
              <p className="text-xs text-slate-500 mt-1">Try clearing your search query or choosing "All {documents.length} Documents".</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-amber-300 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold uppercase tracking-wider border border-amber-200/80">
                        {doc.categoryLabel}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 font-medium">
                        {doc.fileSize}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-navy-950 group-hover:text-amber-800 transition-colors mb-2 leading-snug">
                      {doc.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4 line-clamp-3">
                      {doc.description}
                    </p>

                    <div className="text-[11px] text-slate-500 space-y-1 pt-3 border-t border-slate-100 mb-5 font-mono">
                      <div className="truncate"><span className="text-slate-400">Authority:</span> {doc.authority}</div>
                      <div className="truncate"><span className="text-slate-400">Ref:</span> {doc.referenceNo}</div>
                      <div><span className="text-slate-400">Validity:</span> {doc.sessionOrDate}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => setSelectedDoc(doc)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
                      <span>{doc.versions ? 'Preview' : 'Preview'}</span>
                    </button>

                    {doc.versions && doc.versions.length > 0 ? (
                      <button
                        onClick={() => setSelectedDoc(doc)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    ) : (
                      <a
                        href={doc.pdfUrl}
                        download
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Part D: Class-Wise Fee Structure */}
      <section className="mt-8">
        <FeeTransparency />
      </section>

      {/* Document Viewer Modal */}
      <DocumentModal
        document={selectedDoc}
        onClose={() => setSelectedDoc(null)}
      />
    </div>
  );
}
