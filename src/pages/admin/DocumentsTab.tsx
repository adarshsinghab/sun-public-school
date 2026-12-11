import { useState, useMemo } from 'react';
import {
  FileText,
  Plus,
  Trash2,
  Edit2,
  Search,
  ExternalLink,
  Download,
  X,
  Upload,
  CheckCircle2,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { useAdminStore } from '../../services/adminStore';
import { PublicDocument } from '../../data/documentsData';

export function DocumentsTab() {
  const store = useAdminStore();
  const documents = store.getDocuments();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<PublicDocument | null>(null);
  const [deletingDoc, setDeletingDoc] = useState<PublicDocument | null>(null);

  // Form States
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<PublicDocument['category']>('mandatory');
  const [formAuthority, setFormAuthority] = useState('');
  const [formReferenceNo, setFormReferenceNo] = useState('');
  const [formSessionOrDate, setFormSessionOrDate] = useState('');
  const [formPdfUrl, setFormPdfUrl] = useState('');
  const [formFileSize, setFormFileSize] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formIsMandatoryCbse, setFormIsMandatoryCbse] = useState(true);

  const categories = [
    { id: 'all', label: `All Documents (${documents.length})` },
    { id: 'mandatory', label: 'CBSE Mandatory (Appx. IX)' },
    { id: 'academic', label: 'Academic & Booklist' },
    { id: 'admissions', label: 'Admissions & Fees' },
    { id: 'governance', label: 'Governance & SMC' },
    { id: 'infrastructure', label: 'Infrastructure & Safety' }
  ];

  const categoryLabels: Record<PublicDocument['category'], string> = {
    mandatory: 'Mandatory Disclosure (Appx. IX)',
    academic: 'Academic & Curriculum',
    admissions: 'Admissions & Fee Compliance',
    governance: 'Governance & Society',
    infrastructure: 'Infrastructure & Safety'
  };

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const matchCat = filterCategory === 'all' || doc.category === filterCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.referenceNo.toLowerCase().includes(q) ||
        doc.authority.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [documents, filterCategory, searchQuery]);

  const openAddModal = () => {
    setEditingDoc(null);
    setFormTitle('');
    setFormCategory('mandatory');
    setFormAuthority('Central Board of Secondary Education (CBSE), New Delhi');
    setFormReferenceNo('');
    setFormSessionOrDate('Academic Session 2026–27');
    setFormPdfUrl('');
    setFormFileSize('350 KB');
    setFormDescription('');
    setFormIsMandatoryCbse(true);
    setIsAddModalOpen(true);
  };

  const openEditModal = (doc: PublicDocument) => {
    setEditingDoc(doc);
    setFormTitle(doc.title);
    setFormCategory(doc.category);
    setFormAuthority(doc.authority);
    setFormReferenceNo(doc.referenceNo);
    setFormSessionOrDate(doc.sessionOrDate);
    setFormPdfUrl(doc.pdfUrl);
    setFormFileSize(doc.fileSize);
    setFormDescription(doc.description);
    setFormIsMandatoryCbse(doc.isMandatoryCbse);
    setIsAddModalOpen(true);
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeInKb = Math.round(file.size / 1024);
    const sizeStr = sizeInKb > 1024 ? `${(sizeInKb / 1024).toFixed(1)} MB` : `${sizeInKb} KB`;
    setFormFileSize(sizeStr);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormPdfUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formPdfUrl.trim()) {
      alert('Please provide a document PDF file or link URL.');
      return;
    }

    if (editingDoc) {
      store.updateDocument(editingDoc.id, {
        title: formTitle.trim(),
        category: formCategory,
        categoryLabel: categoryLabels[formCategory],
        authority: formAuthority.trim(),
        referenceNo: formReferenceNo.trim(),
        sessionOrDate: formSessionOrDate.trim(),
        pdfUrl: formPdfUrl.trim(),
        fileSize: formFileSize.trim() || 'PDF Document',
        fileFormat: 'PDF',
        description: formDescription.trim(),
        isMandatoryCbse: formIsMandatoryCbse
      });
    } else {
      store.addDocument({
        title: formTitle.trim(),
        category: formCategory,
        categoryLabel: categoryLabels[formCategory],
        authority: formAuthority.trim(),
        referenceNo: formReferenceNo.trim(),
        sessionOrDate: formSessionOrDate.trim(),
        pdfUrl: formPdfUrl.trim(),
        fileSize: formFileSize.trim() || 'PDF Document',
        fileFormat: 'PDF',
        description: formDescription.trim(),
        isMandatoryCbse: formIsMandatoryCbse
      });
    }

    setIsAddModalOpen(false);
  };

  const handleDelete = () => {
    if (!deletingDoc) return;
    store.deleteDocument(deletingDoc.id);
    setDeletingDoc(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents by title, ref no, or authority..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 transition-colors"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        <button
          onClick={openAddModal}
          className="px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs flex items-center gap-2 justify-center"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Compliance Document</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
              filterCategory === cat.id
                ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Documents Table View */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">#</th>
                <th className="py-3.5 px-4 min-w-[280px]">Document Title & Ref No</th>
                <th className="py-3.5 px-4 min-w-[180px]">Issuing Authority</th>
                <th className="py-3.5 px-4">Validity / Session</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">File Details</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDocs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No documents matching your search or filter.
                  </td>
                </tr>
              ) : (
                filteredDocs.map((doc, idx) => (
                  <tr key={doc.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-slate-400 text-[11px]">
                      {String(idx + 1).padStart(2, '0')}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-blue-950 line-clamp-1">{doc.title}</div>
                      <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                        Ref: {doc.referenceNo || 'N/A'}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-700">
                      <span className="line-clamp-2">{doc.authority}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[11px] border border-slate-200">
                        {doc.sessionOrDate}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          doc.isMandatoryCbse
                            ? 'bg-sky-50 text-sky-900 border-sky-200'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {doc.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                      {doc.fileSize}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={doc.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                          title="Preview Document"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <button
                          onClick={() => openEditModal(doc)}
                          className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-900 transition-colors"
                          title="Edit Document / Replace File"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setDeletingDoc(doc)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                          title="Delete Document"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-blue-950">
                  {editingDoc ? 'Edit Compliance Document' : 'Register New Compliance Record'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  CBSE Appendix-IX & Government Statutory Documents Manager
                </p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Document Title *
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  required
                  placeholder="e.g. Fire Safety Certificate & Annual Renewal NOC 2026–27"
                  className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Category Wing *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as PublicDocument['category'])}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                  >
                    <option value="mandatory">Mandatory CBSE (Appx. IX)</option>
                    <option value="academic">Academic & Curriculum</option>
                    <option value="admissions">Admissions & Fees</option>
                    <option value="governance">Governance & SMC</option>
                    <option value="infrastructure">Infrastructure & Safety</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Official Reference Number *
                  </label>
                  <input
                    type="text"
                    value={formReferenceNo}
                    onChange={(e) => setFormReferenceNo(e.target.value)}
                    required
                    placeholder="e.g. SPS/PWD/4065/2026"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Issuing Authority *
                  </label>
                  <input
                    type="text"
                    value={formAuthority}
                    onChange={(e) => setFormAuthority(e.target.value)}
                    required
                    placeholder="e.g. Public Works Department (PWD), Div-Durg"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Validity Period / Session *
                  </label>
                  <input
                    type="text"
                    value={formSessionOrDate}
                    onChange={(e) => setFormSessionOrDate(e.target.value)}
                    required
                    placeholder="e.g. Valid Till 31/03/2027"
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                  />
                </div>
              </div>

              {/* PDF Document Upload or Link */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Document PDF (Upload from Device or URL) *
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3.5 border-2 border-dashed border-slate-300 hover:border-blue-800 rounded-xl cursor-pointer bg-slate-50 hover:bg-blue-50/40 transition-colors">
                    <Upload className="w-5 h-5 text-blue-900 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-blue-950 block">
                        Upload Replacement / New PDF
                      </span>
                      <span className="text-[10px] text-slate-500">
                        Select a .pdf file from your computer (automatically encoded)
                      </span>
                    </div>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handlePdfUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Or PDF URL:</span>
                    <input
                      type="text"
                      value={formPdfUrl.startsWith('data:') ? '' : formPdfUrl}
                      onChange={(e) => setFormPdfUrl(e.target.value)}
                      placeholder="/documents/... or https://..."
                      className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-900"
                    />
                    <input
                      type="text"
                      value={formFileSize}
                      onChange={(e) => setFormFileSize(e.target.value)}
                      placeholder="Size: 450 KB"
                      className="w-28 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-900"
                    />
                  </div>
                </div>

                {formPdfUrl && (
                  <div className="mt-2 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span className="truncate">Active PDF attached: {formFileSize || 'Ready'}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Legal Description / Summary *
                </label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  required
                  rows={2}
                  placeholder="Official details, certificate purpose, and statutory compliance note..."
                  className="w-full px-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={formIsMandatoryCbse}
                    onChange={(e) => setFormIsMandatoryCbse(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-900 border-slate-300"
                  />
                  <span className="font-semibold">CBSE Appendix-IX Mandatory Requirement</span>
                </label>
              </div>

              {/* Actions */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-xl uppercase tracking-wider shadow-xs transition-colors"
                >
                  {editingDoc ? 'Save Updates' : 'Add Compliance Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingDoc && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDeletingDoc(null)}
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
                Delete Compliance Record?
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Are you sure you want to remove <strong>"{deletingDoc.title}"</strong>? This will remove the record from the public disclosures directory.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeletingDoc(null)}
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

