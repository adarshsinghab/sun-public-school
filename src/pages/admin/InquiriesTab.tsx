import { useState, useMemo } from 'react';
import {
  Inbox,
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  Calendar,
  User,
  Clock,
  CheckCircle2,
  Trash2,
  Eye,
  MessageSquare,
  Sparkles,
  X,
  FileSpreadsheet
} from 'lucide-react';
import { useAdminStore } from '../../services/adminStore';
import { InquiryLead } from '../../services/defaultData';

export function InquiriesTab() {
  const store = useAdminStore();
  const inquiries = store.getInquiries();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<string>('all');

  // Modal / Drawer States
  const [selectedLead, setSelectedLead] = useState<InquiryLead | null>(null);
  const [counselorNote, setCounselorNote] = useState('');
  const [deletingLead, setDeletingLead] = useState<InquiryLead | null>(null);

  const statusOptions: { id: InquiryLead['status']; label: string; color: string }[] = [
    { id: 'new', label: 'New Lead', color: 'bg-amber-100 text-amber-900 border-amber-300' },
    { id: 'contacted', label: 'Contacted', color: 'bg-blue-100 text-blue-900 border-blue-300' },
    { id: 'follow_up', label: 'Follow-Up Needed', color: 'bg-purple-100 text-purple-900 border-purple-300' },
    { id: 'enrolled', label: 'Enrolled / Admitted', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
    { id: 'closed', label: 'Closed / Not Interested', color: 'bg-slate-100 text-slate-700 border-slate-300' }
  ];

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((lead) => {
      const matchStatus = filterStatus === 'all' || lead.status === filterStatus;
      const matchSource = filterSource === 'all' || lead.source === filterSource;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        lead.parentName.toLowerCase().includes(q) ||
        (lead.studentName && lead.studentName.toLowerCase().includes(q)) ||
        lead.phone.toLowerCase().includes(q) ||
        (lead.email && lead.email.toLowerCase().includes(q)) ||
        (lead.grade && lead.grade.toLowerCase().includes(q)) ||
        (lead.message && lead.message.toLowerCase().includes(q));

      return matchStatus && matchSource && matchSearch;
    });
  }, [inquiries, filterStatus, filterSource, searchQuery]);

  const openDetails = (lead: InquiryLead) => {
    setSelectedLead(lead);
    setCounselorNote(lead.notes || '');
  };

  const handleSaveNotes = () => {
    if (!selectedLead) return;
    store.updateInquiryNotes(selectedLead.id, counselorNote);
    setSelectedLead({ ...selectedLead, notes: counselorNote });
  };

  const handleDelete = () => {
    if (!deletingLead) return;
    store.deleteInquiry(deletingLead.id);
    if (selectedLead?.id === deletingLead.id) {
      setSelectedLead(null);
    }
    setDeletingLead(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Filter and Export Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search */}
          <div className="relative flex-1 min-w-[240px] max-w-sm">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search parent name, student, phone, grade..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 transition-colors"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:border-blue-900"
          >
            <option value="all">All Lead Statuses</option>
            <option value="new">New Inquiries</option>
            <option value="contacted">Contacted</option>
            <option value="follow_up">Follow-Up Required</option>
            <option value="enrolled">Enrolled / Admitted</option>
            <option value="closed">Closed / Inactive</option>
          </select>

          {/* Source Filter */}
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:bg-white focus:outline-none focus:border-blue-900"
          >
            <option value="all">All Website Forms</option>
            <option value="Homepage Fast-Track Form">Homepage Enquiry Form</option>
            <option value="Admissions Page Form">Admissions Application Form</option>
            <option value="Campus Tour Modal">Campus Tour Modal</option>
            <option value="Contact Page Desk">Contact Page Desk</option>
          </select>
        </div>

        {/* CSV Export Button */}
        <button
          onClick={() => store.exportInquiriesToCSV()}
          disabled={inquiries.length === 0}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-40 disabled:hover:bg-amber-500 text-blue-950 font-bold text-xs uppercase tracking-wider transition-colors shadow-xs flex items-center gap-2 justify-center flex-shrink-0"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export All to CSV</span>
        </button>
      </div>

      {/* Inquiries Table or Clean Zero State */}
      {inquiries.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-slate-200 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-900 flex items-center justify-center mb-3 border border-blue-100">
            <Inbox className="w-7 h-7" />
          </div>
          <h3 className="font-display font-bold text-base text-blue-950 mb-1">
            No Admission Inquiries Yet
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Your inquiries inbox is ready in a clean zero-state. When prospective parents submit the Homepage Enquiry Form, Admissions Application, Campus Tour Request, or Contact Form, their verified details will arrive here in real time.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Parent / Guardian</th>
                  <th className="py-3.5 px-4">Student & Grade</th>
                  <th className="py-3.5 px-4">Helpline Phone</th>
                  <th className="py-3.5 px-4">Source</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400">
                      No admission inquiries found matching your filters.
                    </td>
                  </tr>
                ) : (
                  filteredInquiries.map((lead) => {
                    const currentStatus = statusOptions.find((s) => s.id === lead.status);

                    return (
                      <tr
                        key={lead.id}
                        onClick={() => openDetails(lead)}
                        className="hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                          <div className="font-medium text-slate-800">
                            {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            {new Date(lead.createdAt).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-bold text-blue-950">{lead.parentName}</div>
                          {lead.email && (
                            <div className="text-[11px] text-slate-500 truncate max-w-[180px]">
                              {lead.email}
                            </div>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-800">
                            {lead.studentName || '—'}
                          </div>
                          <span className="inline-flex px-2 py-0.5 rounded bg-blue-50 text-blue-900 text-[10px] font-bold border border-blue-200 mt-0.5">
                            {lead.grade || 'General'}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          <a
                            href={`tel:${lead.phone.replace(/[^0-9]/g, '')}`}
                            onClick={(e) => e.stopPropagation()}
                            className="font-mono text-blue-900 hover:underline font-bold flex items-center gap-1.5"
                          >
                            <Phone className="w-3.5 h-3.5 text-blue-700 flex-shrink-0" />
                            <span>{lead.phone}</span>
                          </a>
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="text-slate-600 font-medium text-[11px]">
                            {lead.source}
                          </span>
                        </td>

                        <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              store.updateInquiryStatus(
                                lead.id,
                                e.target.value as InquiryLead['status']
                              )
                            }
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border focus:outline-none cursor-pointer ${
                              currentStatus?.color || 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            <option value="new">New Lead</option>
                            <option value="contacted">Contacted</option>
                            <option value="follow_up">Follow-Up</option>
                            <option value="enrolled">Enrolled</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>

                        <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openDetails(lead)}
                              className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-900 transition-colors"
                              title="View Full Details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setDeletingLead(lead)}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                              title="Delete Lead"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Lead Details Modal / Drawer */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900 block mb-0.5">
                  Lead Details & Counselor Notes
                </span>
                <h3 className="font-display font-bold text-lg text-blue-950">
                  {selectedLead.parentName}
                </h3>
                <span className="text-xs text-slate-500">
                  Submitted via {selectedLead.source} on {new Date(selectedLead.createdAt).toLocaleString()}
                </span>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
              {/* Quick Contact Bar */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-blue-50/60 border border-blue-200/80">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">
                    Direct Phone Number:
                  </span>
                  <a
                    href={`tel:${selectedLead.phone.replace(/[^0-9]/g, '')}`}
                    className="font-mono text-sm font-bold text-blue-900 hover:underline flex items-center gap-1.5 mt-0.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{selectedLead.phone}</span>
                  </a>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">
                    Email Address:
                  </span>
                  <span className="text-slate-800 font-medium block truncate mt-0.5">
                    {selectedLead.email || 'Not Provided'}
                  </span>
                </div>
              </div>

              {/* Inquiry Details */}
              <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Student Name:</span>
                  <span className="font-bold text-blue-950">{selectedLead.studentName || 'Not specified'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Class / Grade:</span>
                  <span className="font-bold text-blue-950">{selectedLead.grade || 'General'}</span>
                </div>
                {selectedLead.stream && (
                  <div className="flex justify-between py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Academic Stream:</span>
                    <span className="font-semibold text-slate-800">{selectedLead.stream}</span>
                  </div>
                )}
                {selectedLead.boardingPreference && (
                  <div className="flex justify-between py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Boarding Preference:</span>
                    <span className="font-semibold text-slate-800">{selectedLead.boardingPreference}</span>
                  </div>
                )}
                {selectedLead.preferredDate && (
                  <div className="flex justify-between py-1 border-b border-slate-200/60">
                    <span className="text-slate-500">Preferred Visit Date:</span>
                    <span className="font-semibold text-amber-800">
                      {selectedLead.preferredDate} ({selectedLead.preferredTime || 'Morning'})
                    </span>
                  </div>
                )}
                {selectedLead.message && (
                  <div className="pt-2">
                    <span className="text-slate-500 block mb-1">Parent Message / Note:</span>
                    <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-700 leading-relaxed font-normal">
                      {selectedLead.message}
                    </div>
                  </div>
                )}
              </div>

              {/* Status Updater */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Update Lead Follow-up Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map((st) => (
                    <button
                      key={st.id}
                      onClick={() => {
                        store.updateInquiryStatus(selectedLead.id, st.id);
                        setSelectedLead({ ...selectedLead, status: st.id });
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        selectedLead.status === st.id
                          ? `${st.color} shadow-xs font-bold`
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Counselor Internal Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Admissions Counselor Notes (Internal)
                </label>
                <textarea
                  value={counselorNote}
                  onChange={(e) => setCounselorNote(e.target.value)}
                  rows={3}
                  placeholder="e.g. Called parent on 3rd Nov. Discussed bus transit from Bhilai, will visit this Saturday..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900"
                />
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  className="mt-2 px-4 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
                >
                  Save Internal Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingLead && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDeletingLead(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full border border-slate-200 p-6 shadow-2xl text-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-slate-900">
                Delete Inquiry Lead?
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Are you sure you want to remove the inquiry from <strong>{deletingLead.parentName}</strong> ({deletingLead.phone})?
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeletingLead(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors uppercase tracking-wider"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

