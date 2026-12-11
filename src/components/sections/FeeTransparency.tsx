import { useState } from 'react';
import { IndianRupee, Download, Calendar, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { CLASS_WISE_FEES, FEE_INSTALLMENT_SCHEDULE, FeeRow } from '../../data/feeStructure';
import { SCHOOL_INFO } from '../../data/schoolInfo';

export function FeeTransparency() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Foundational', 'Primary', 'Middle', 'Secondary', 'Senior Secondary'];

  const filteredFees = selectedCategory === 'All'
    ? CLASS_WISE_FEES
    : CLASS_WISE_FEES.filter(f => f.category === selectedCategory);

  return (
    <section className="py-24 bg-white border-b border-navy-900/5 relative">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-sun-600 block mb-2">
              Fee Transparency • Session {SCHOOL_INFO.session}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-950 tracking-tight">
              Class-Wise Fee Schedule (CBSE)
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Clear, transparent, and structured in 6 manageable bi-monthly installments. No hidden commercial charges or unexpected fees.
            </p>
          </div>

          <div className="flex-shrink-0">
            <a
              href="/documents/fees-structure-2026-27.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-50 text-navy-900 hover:bg-navy-100 font-bold text-xs uppercase tracking-wider border border-navy-200/80 transition-colors"
            >
              <Download className="w-4 h-4 text-sun-600" />
              <span>Download Official Fee Circular (PDF)</span>
            </a>
          </div>
        </div>

        {/* 6-Installment Calendar Timeline */}
        <div className="mb-10 p-6 rounded-2xl bg-paper-100 border border-paper-300">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 mb-4">
            <Calendar className="w-4 h-4 text-sun-600" />
            <span>Official 6-Installment Due Dates (2026–2027)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {FEE_INSTALLMENT_SCHEDULE.map((item, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200/80 text-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  {item.installment}
                </span>
                <span className="text-xs font-bold text-navy-950 block">
                  {item.dueDate}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                selectedCategory === cat
                  ? 'bg-navy-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-soft">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 text-navy-950 text-xs uppercase tracking-wider font-bold border-b border-slate-200">
                <th className="py-4 px-5">Grade / Class</th>
                <th className="py-4 px-5">Wing</th>
                <th className="py-4 px-5">1st Installment (May 10)</th>
                <th className="py-4 px-5">2nd to 6th (Bi-monthly)</th>
                <th className="py-4 px-5 text-right font-bold text-amber-800">Total Annual Tuition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {filteredFees.map((row: FeeRow, index) => (
                <tr key={row.grade} className={index % 2 === 0 ? 'bg-white' : 'bg-paper-50/60'}>
                  <td className="py-3.5 px-5 font-bold text-navy-900">{row.grade}</td>
                  <td className="py-3.5 px-5 text-slate-500 font-medium">{row.category}</td>
                  <td className="py-3.5 px-5 font-mono text-slate-800">₹{row.inst1.toLocaleString()}</td>
                  <td className="py-3.5 px-5 font-mono text-slate-800">₹{row.inst2to6.toLocaleString()} × 5</td>
                  <td className="py-3.5 px-5 text-right font-mono font-bold text-navy-950">
                    ₹{row.totalAnnual.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Fee Policy Footnote from Document */}
        <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong>New Admission Charges:</strong> Nursery to Class 5: ₹3,300 • Class 6 to 8: ₹5,300 • Class 9 to 10: ₹7,000 • Class 11 to 12: ₹8,000. All fees comply with CBSE regulatory norms as approved by the School Management Committee.
          </div>
        </div>

      </div>
    </section>
  );
}
