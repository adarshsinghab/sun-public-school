import { useState } from 'react';
import { Search, FileText, Download, Eye, ShieldCheck, Filter, AlertCircle, ExternalLink } from 'lucide-react';
import { PUBLIC_DOCUMENTS, PublicDocument } from '../../data/documentsData';
import { SCHOOL_INFO } from '../../data/schoolInfo';

interface PublicDocumentsProps {
  onSelectDocument: (doc: PublicDocument) => void;
}

export function PublicDocuments({ onSelectDocument }: PublicDocumentsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Documents' },
    { id: 'mandatory', label: 'Mandatory CBSE (Appx. IX)' },
    { id: 'academic', label: 'Academic & Calendar' },
    { id: 'admissions', label: 'Admissions & Fees' },
    { id: 'governance', label: 'Governance & SMC' },
    { id: 'infrastructure', label: 'Infrastructure' },
  ];

  const filteredDocs = PUBLIC_DOCUMENTS.filter((doc) => {
    const matchesCategory = activeCategory === 'all' || doc.category === activeCategory;
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.authority.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.referenceNo.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="disclosures" className="py-24 md:py-32 bg-white relative">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>CBSE Regulatory Transparency (School Code: {SCHOOL_INFO.affiliation.schoolCode})</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-950 tracking-tight">
              Public Resources & Mandatory Disclosures
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              All official certifications, safety clearances, academic calendars, textbook booklists, and governance rosters for Sun Public School, Chandkhuri (CBSE Affiliation 3330215).
            </p>
          </div>

          <div className="flex-shrink-0">
            <span className="text-xs font-mono text-slate-500 bg-slate-100 px-3.5 py-2 rounded-xl border border-slate-200">
              {filteredDocs.length} Stamped Official Documents
            </span>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-paper-100 border border-paper-300 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-navy-900 text-white shadow-soft'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, authority or code..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
            />
          </div>

        </div>

        {/* Documents List */}
        {filteredDocs.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-slate-50 border border-slate-200">
            <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-700">No documents found matching your filter</p>
            <p className="text-xs text-slate-500 mt-1">Try clearing your search query or selecting "All Documents".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-navy-300 shadow-soft hover:shadow-medium transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sun-700 bg-sun-50 px-2.5 py-0.5 rounded border border-sun-200">
                      {doc.categoryLabel}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 font-medium">
                      {doc.referenceNo}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-navy-900 group-hover:text-sun-600 transition-colors mb-1 leading-snug">
                    {doc.title}
                  </h3>

                  <p className="text-xs text-slate-500 font-medium mb-2">
                    Authority: {doc.authority}
                  </p>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                    {doc.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="text-slate-500">
                    <span className="font-bold text-slate-700">{doc.fileFormat}</span> • <span>{doc.fileSize}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectDocument(doc)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-navy-50 text-navy-900 hover:bg-navy-100 font-semibold transition-colors text-xs"
                    >
                      <Eye className="w-3.5 h-3.5 text-navy-700" />
                      <span>Preview</span>
                    </button>

                    {doc.versions && doc.versions.length > 0 ? (
                      <button
                        onClick={() => onSelectDocument(doc)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sun-500/15 text-sun-900 hover:bg-sun-500/25 font-semibold transition-colors text-xs"
                      >
                        <Download className="w-3.5 h-3.5 text-sun-700" />
                        <span>PDF (2 Files)</span>
                      </button>
                    ) : (
                      <a
                        href={doc.pdfUrl}
                        download
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sun-500/15 text-sun-900 hover:bg-sun-500/25 font-semibold transition-colors text-xs"
                      >
                        <Download className="w-3.5 h-3.5 text-sun-700" />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Regulatory Citation Notice */}
        <div className="mt-10 p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3 text-xs text-slate-600">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>
            Compliant with CBSE Circular CBSE/Aff./Circular/2021 regarding Mandatory Public Disclosure under Appendix IX. Affiliation Code: <strong>{SCHOOL_INFO.affiliation.number}</strong> • School Code: <strong>{SCHOOL_INFO.affiliation.schoolCode}</strong>.
          </span>
        </div>

      </div>
    </section>
  );
}
