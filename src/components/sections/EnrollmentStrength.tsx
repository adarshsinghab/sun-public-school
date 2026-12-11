import { useState } from 'react';
import { Users, GraduationCap, Download, FileText, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

export interface ClassEnrollment {
  className: string;
  stage: 'foundational' | 'preparatory' | 'middle' | 'secondary' | 'senior-secondary';
  boys: number;
  girls: number;
  total: number;
}

export const ENROLLMENT_DATA_2026_27: ClassEnrollment[] = [
  { className: "Nursery", stage: "foundational", boys: 8, girls: 15, total: 23 },
  { className: "KG - 1", stage: "foundational", boys: 25, girls: 19, total: 44 },
  { className: "KG - 2", stage: "foundational", boys: 14, girls: 20, total: 34 },
  { className: "Class I", stage: "foundational", boys: 28, girls: 26, total: 54 },
  { className: "Class II", stage: "foundational", boys: 27, girls: 19, total: 46 },
  { className: "Class III", stage: "preparatory", boys: 22, girls: 23, total: 45 },
  { className: "Class IV", stage: "preparatory", boys: 16, girls: 22, total: 38 },
  { className: "Class V", stage: "preparatory", boys: 19, girls: 17, total: 36 },
  { className: "Class VI", stage: "middle", boys: 30, girls: 20, total: 50 },
  { className: "Class VII", stage: "middle", boys: 23, girls: 18, total: 41 },
  { className: "Class VIII", stage: "middle", boys: 15, girls: 11, total: 26 },
  { className: "Class IX", stage: "secondary", boys: 14, girls: 19, total: 33 },
  { className: "Class X", stage: "secondary", boys: 14, girls: 14, total: 28 },
  { className: "Class XI (Science)", stage: "senior-secondary", boys: 9, girls: 4, total: 13 },
  { className: "Class XI (Commerce)", stage: "senior-secondary", boys: 2, girls: 11, total: 13 },
  { className: "Class XII (Science)", stage: "senior-secondary", boys: 4, girls: 6, total: 10 },
  { className: "Class XII (Commerce)", stage: "senior-secondary", boys: 2, girls: 5, total: 7 },
];

export function EnrollmentStrength() {
  const [filterStage, setFilterStage] = useState<string>('all');
  const [previewOpen, setPreviewOpen] = useState(false);

  const stages = [
    { id: 'all', label: 'All Classes (Nursery to 12th)' },
    { id: 'foundational', label: 'Foundational (Nur – II)' },
    { id: 'preparatory', label: 'Preparatory (III – V)' },
    { id: 'middle', label: 'Middle (VI – VIII)' },
    { id: 'secondary', label: 'Secondary (IX – X)' },
    { id: 'senior-secondary', label: 'Senior Secondary (XI – XII)' },
  ];

  const filteredData = filterStage === 'all'
    ? ENROLLMENT_DATA_2026_27
    : ENROLLMENT_DATA_2026_27.filter((item) => item.stage === filterStage);

  return (
    <div id="enrollment-strength" className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xs">
      {/* Domain Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80 mb-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-200/80">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Statutory Appendix-IX Disclosure • Session 2026–27</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-blue-950 tracking-tight leading-tight mb-3">
            School Enrollment Strength (Session 2026–27)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            Official class-wise student enrollment strength and gender distribution across all academic wings from Nursery to Class 12 (Science & Commerce Streams) as approved by the School Management Committee and submitted for CBSE regulatory compliance.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setPreviewOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-amber-600" />
            <span>View Stamped Certificate</span>
          </button>
          <a
            href="/documents/enrollment-strength-2026-27.pdf"
            download
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Download Certified PDF</span>
          </a>
        </div>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Gross Enrollment</span>
            <Users className="w-4 h-4 text-blue-900" />
          </div>
          <div className="font-display text-3xl font-extrabold text-blue-950">541</div>
          <p className="text-[11px] text-slate-500 mt-1">Total Enrolled Scholars (2026–27)</p>
        </div>

        <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-200/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-800">Girls Strength</span>
            <Users className="w-4 h-4 text-sky-700" />
          </div>
          <div className="font-display text-3xl font-extrabold text-sky-950">290</div>
          <p className="text-[11px] text-sky-700 mt-1">Female Scholars</p>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">Boys Strength</span>
            <Users className="w-4 h-4 text-amber-700" />
          </div>
          <div className="font-display text-3xl font-extrabold text-amber-950">251</div>
          <p className="text-[11px] text-amber-700 mt-1">Male Scholars</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Class Cohorts</span>
            <GraduationCap className="w-4 h-4 text-amber-600" />
          </div>
          <div className="font-display text-3xl font-extrabold text-blue-950">17</div>
          <p className="text-[11px] text-slate-500 mt-1">Nursery to XII (Sci & Comm)</p>
        </div>
      </div>

      {/* Stage Filter Chips */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {stages.map((stage) => (
          <button
            key={stage.id}
            onClick={() => setFilterStage(stage.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              filterStage === stage.id
                ? 'bg-blue-900 text-white shadow-xs font-bold'
                : 'bg-slate-100 text-slate-600 hover:text-blue-950 hover:bg-slate-200 border border-slate-200/60'
            }`}
          >
            {stage.label}
          </button>
        ))}
      </div>

      {/* Class-Wise Strength Table */}
      <div className="rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-blue-950 text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider">
                <th className="py-3 sm:py-3.5 px-3.5 sm:px-6">Class</th>
                <th className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-center">Boys</th>
                <th className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-center">Girls</th>
                <th className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-center">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((row, idx) => (
                <tr
                  key={row.className}
                  className={idx % 2 === 1 ? 'bg-slate-50/50 hover:bg-slate-100/60 transition-colors' : 'bg-white hover:bg-slate-50 transition-colors'}
                >
                  <td className="py-3 sm:py-3.5 px-3.5 sm:px-6 font-semibold text-blue-950 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-900" />
                    <span>{row.className}</span>
                  </td>
                  <td className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-center font-mono font-medium text-slate-700">
                    {String(row.boys).padStart(2, '0')}
                  </td>
                  <td className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-center font-mono font-medium text-slate-700">
                    {String(row.girls).padStart(2, '0')}
                  </td>
                  <td className="py-3 sm:py-3.5 px-3.5 sm:px-6 text-center font-mono font-bold text-blue-950">
                    {String(row.total).padStart(2, '0')}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-amber-100/70 border-t-2 border-amber-300 font-bold text-xs sm:text-sm text-blue-950">
                <td className="py-3.5 sm:py-4 px-3.5 sm:px-6 uppercase tracking-wider">
                  Total (Nursery to Class XII)
                </td>
                <td className="py-3.5 sm:py-4 px-3.5 sm:px-6 text-center font-mono text-sm sm:text-base text-blue-950">
                  251
                </td>
                <td className="py-3.5 sm:py-4 px-3.5 sm:px-6 text-center font-mono text-sm sm:text-base text-blue-950">
                  290
                </td>
                <td className="py-3.5 sm:py-4 px-3.5 sm:px-6 text-center font-mono text-sm sm:text-base font-extrabold text-amber-900">
                  541
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Compliance Stamp Note */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Verified under CBSE Circular Appendix-IX Statutory Domain Norms (School Code: 15250)</span>
        </div>
        <span className="font-mono text-[11px] text-slate-400">Ref: SPS/ENR/2026-27/01</span>
      </div>

      {/* Modal to view official stamped certificate image */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-blue-950 text-sm">Official Enrollment Strength Certificate</h3>
                <p className="text-xs text-slate-500">Academic Session 2026–27 • Sun Public School</p>
              </div>
              <button
                onClick={() => setPreviewOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 text-xs font-bold"
              >
                ✕ Close
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex items-center justify-center bg-slate-100">
              <img
                src="/assets/images/enrollment-strength-2026-27.png"
                alt="Sun Public School Enrollment Strength 2026-27"
                loading="lazy"
                decoding="async"
                className="max-h-[70vh] object-contain rounded-lg shadow-sm border border-slate-200"
              />
            </div>
            <div className="p-3 border-t border-slate-200 flex items-center justify-end gap-3 bg-white">
              <a
                href="/assets/images/enrollment-strength-2026-27.png"
                download
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs"
              >
                Download Image
              </a>
              <a
                href="/documents/enrollment-strength-2026-27.pdf"
                download
                className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs"
              >
                Download Official PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
