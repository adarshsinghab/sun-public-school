import { useState, useEffect } from 'react';
import { X, Download, ShieldCheck, ExternalLink, Calendar, FileText } from 'lucide-react';
import { PublicDocument } from '../../data/documentsData';
import { SCHOOL_INFO } from '../../data/schoolInfo';

interface DocumentModalProps {
  document: PublicDocument | null;
  onClose: () => void;
}

export function DocumentModal({ document, onClose }: DocumentModalProps) {
  const [activeVersionIdx, setActiveVersionIdx] = useState(0);

  // Reset to default latest version when document changes
  useEffect(() => {
    setActiveVersionIdx(0);
  }, [document?.id]);

  if (!document) return null;

  const currentVer = document.versions && document.versions.length > 0
    ? (document.versions[activeVersionIdx] || document.versions[0])
    : null;

  const currentPdfUrl = currentVer ? currentVer.pdfUrl : document.pdfUrl;
  const currentRef = currentVer ? currentVer.referenceNo : document.referenceNo;
  const currentAuthority = (currentVer && currentVer.authority) ? currentVer.authority : document.authority;
  const currentValidity = currentVer ? currentVer.sessionOrDate : document.sessionOrDate;
  const currentFileSize = currentVer ? currentVer.fileSize : document.fileSize;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-slate-50 border-b border-slate-200 p-5 sm:p-6 flex items-start justify-between flex-shrink-0 relative">
          <div className="relative z-10 pr-6">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-900 text-[11px] font-bold uppercase tracking-wider mb-1.5 border border-sky-200 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-700" />
              <span>{document.categoryLabel}</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-blue-950 leading-tight">
              {document.title}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Ref: <span className="font-mono font-semibold text-blue-900">{currentRef}</span> • Issued by: {currentAuthority}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white hover:bg-slate-100 text-slate-700 transition-colors relative z-10 flex-shrink-0 border border-slate-200 shadow-2xs"
            aria-label="Close document modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Version Tab Window Switcher */}
        {document.versions && document.versions.length > 0 && (
          <div className="bg-slate-100/90 border-b border-slate-200 px-5 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
                Select Tab:
              </span>
              <div className="inline-flex p-1 bg-white rounded-2xl border border-slate-200 shadow-2xs">
                {document.versions.map((ver, idx) => {
                  const isActive = activeVersionIdx === idx;
                  return (
                    <button
                      key={ver.id}
                      onClick={() => setActiveVersionIdx(idx)}
                      className={`flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-blue-950 text-white shadow-xs'
                          : 'text-slate-600 hover:text-blue-950 hover:bg-slate-50'
                      }`}
                    >
                      <Calendar className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                      <span>{ver.year} Tab</span>
                      {ver.badge && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                          isActive ? 'bg-blue-800 text-blue-100' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {ver.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Download Buttons for each Tab */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500 hidden md:inline">Download:</span>
              {document.versions.map((ver) => (
                <a
                  key={`dl-btn-${ver.id}`}
                  href={ver.pdfUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-950 border border-slate-200 font-bold text-xs transition-colors shadow-2xs"
                  title={`Download ${ver.year} PDF`}
                >
                  <Download className="w-3.5 h-3.5 text-amber-600" />
                  <span>{ver.year} PDF ({ver.fileSize})</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Modal Body: Embedded Real PDF */}
        <div className="flex-1 bg-slate-50 relative overflow-hidden flex flex-col">
          <iframe
            key={currentPdfUrl}
            src={`${currentPdfUrl}#toolbar=0`}
            title={`${document.title} - ${currentVer ? currentVer.label : ''}`}
            className="w-full h-full border-none"
          />
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
          <div className="text-xs text-slate-600">
            <span className="font-bold text-blue-950">{document.fileFormat}</span> ({currentFileSize}) • Stamped Official Record ({SCHOOL_INFO.affiliation.number})
            {currentVer && (
              <span className="ml-2 font-medium text-slate-500">
                • Active Preview: <strong className="text-blue-950">{currentVer.label}</strong> ({currentValidity})
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <a
              href={currentPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold transition-colors border border-slate-200/80"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in New Tab</span>
            </a>

            <a
              href={currentPdfUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Download {currentVer ? `${currentVer.year} PDF` : 'Official PDF'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
