import { useState } from 'react';
import { X, Calendar, Clock, User, Phone, Mail, GraduationCap, CheckCircle2 } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { adminStore } from '../../services/adminStore';

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TourModal({ isOpen, onClose }: TourModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    studentGrade: 'Class 1',
    preferredDate: '',
    preferredTime: 'Morning (9:00 AM - 11:30 AM)',
    interests: [] as string[],
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    adminStore.addInquiry({
      source: 'Campus Tour Modal',
      parentName: formData.parentName,
      phone: formData.phone,
      email: formData.email,
      grade: formData.studentGrade,
      preferredDate: formData.preferredDate,
      preferredTime: formData.preferredTime,
      message: `${formData.interests.length > 0 ? `Interests: ${formData.interests.join(', ')}. ` : ''}${formData.notes}`.trim()
    });
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Light & Crisp */}
        <div className="bg-slate-50 border-b border-slate-200 p-6 sm:p-7 relative overflow-hidden flex items-start justify-between flex-shrink-0">
          <div className="relative z-10 pr-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-900 block mb-1">
              Session 2026–27 • Admissions Desk
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-blue-950">
              Schedule a Campus Visit
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Sun Public School, Chandkhuri, Durg • CBSE Affiliation 3330215
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white hover:bg-slate-100 text-slate-700 transition-colors relative z-10 border border-slate-200 shadow-2xs"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 overflow-y-auto flex-1">
          {submitted ? (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-200 shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-display text-xl font-bold text-navy-950 mb-2">
                Visit Request Registered
              </h4>
              <p className="text-xs text-slate-600 max-w-xs leading-relaxed mb-6">
                Thank you, <strong>{formData.parentName}</strong>. Our Admissions Counselor will call you at <strong>{formData.phone}</strong> to confirm your guided campus appointment for <strong>{formData.preferredDate || 'your preferred date'}</strong>.
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs text-slate-700 w-full mb-6 space-y-1">
                <div className="font-semibold text-navy-950">Campus Address:</div>
                <div>Sun Public School, Lake View Road, Chandkhuri, Durg, CG - 491001</div>
                <div className="text-amber-800 font-medium pt-1">Direct Helpline: 78982-11111</div>
              </div>

              <button
                onClick={handleResetAndClose}
                className="w-full py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
              >
                Close & Return to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Parent / Guardian Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    placeholder="e.g. Rajesh Kumar Sharma"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 transition-all bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Contact Phone *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 98260XXXXX"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 transition-all bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="parent@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 transition-all bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Admission Seeking Grade *
                  </label>
                  <div className="relative">
                    <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={formData.studentGrade}
                      onChange={(e) => setFormData({ ...formData, studentGrade: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 transition-all bg-white"
                    >
                      <option value="Nursery">Nursery</option>
                      <option value="KG-1">KG-1 (LKG)</option>
                      <option value="KG-2">KG-2 (UKG)</option>
                      <option value="Class 1">Class 1</option>
                      <option value="Class 2">Class 2</option>
                      <option value="Class 3">Class 3</option>
                      <option value="Class 4">Class 4</option>
                      <option value="Class 5">Class 5</option>
                      <option value="Class 6">Class 6</option>
                      <option value="Class 7">Class 7</option>
                      <option value="Class 8">Class 8</option>
                      <option value="Class 9">Class 9</option>
                      <option value="Class 10">Class 10</option>
                      <option value="Class 11 Science">Class 11 (Science: PCM / PCB)</option>
                      <option value="Class 11 Commerce">Class 11 (Commerce)</option>
                      <option value="Class 11 Humanities">Class 11 (Humanities / Arts)</option>
                      <option value="Class 12">Class 12</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Preferred Visit Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 transition-all bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Convenient Time Window
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 transition-all bg-white"
                  >
                    <option value="Morning (9:00 AM - 11:30 AM)">Morning (9:00 AM – 11:30 AM)</option>
                    <option value="Mid-day (12:00 PM - 2:00 PM)">Mid-day (12:00 PM – 2:00 PM)</option>
                    <option value="Afternoon (2:30 PM - 4:30 PM)">Afternoon (2:30 PM – 4:30 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Specific Inquiries or Requirements
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Inquire about residential hostel, bus transport route, or scholarship eligibility..."
                  className="w-full p-3 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 transition-all bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all mt-3"
              >
                Confirm Guided Campus Tour Booking
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
