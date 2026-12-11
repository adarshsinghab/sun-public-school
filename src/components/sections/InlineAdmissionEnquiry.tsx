import React, { useState } from 'react';
import { GraduationCap, Phone, CheckCircle2, ArrowRight, User, Mail, Send, Calendar, Sparkles } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { adminStore } from '../../services/adminStore';

export function InlineAdmissionEnquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    studentName: '',
    grade: 'Class 1',
    boardingPreference: 'Day Scholar',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    adminStore.addInquiry({
      source: 'Homepage Fast-Track Form',
      parentName: formData.parentName,
      phone: formData.phone,
      studentName: formData.studentName,
      grade: formData.grade,
      boardingPreference: formData.boardingPreference,
      message: formData.message
    });
    setSubmitted(true);
  };

  return (
    <section className="py-12 lg:py-16 bg-slate-50/70 relative overflow-hidden border-b border-slate-200">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left 5 Cols: Value Proposition & Helplines */}
            <div className="lg:col-span-5 bg-blue-950 p-8 sm:p-10 lg:p-12 text-white flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-bold uppercase tracking-wider mb-6">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Session 2026–27 Open</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight mb-4">
                  Take the First Step Toward Your Child’s Bright Future
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-8">
                  Admissions are currently underway for Nursery to Class XII (Science, Commerce & Humanities). Submit an enquiry to receive the official prospectus, fee schedule, and schedule a campus tour.
                </p>

                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Transparent CBSE Approved Fee Structure</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Day Boarding & Residential Hostels Available</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Special English Language Bridge Program</span>
                  </div>
                </div>
              </div>

              {/* Direct Helpline Badge */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block mb-1">
                  Direct Admissions Desk:
                </span>
                <a
                  href="tel:7898211111"
                  className="font-mono text-base sm:text-lg font-bold text-amber-400 hover:text-amber-300 flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>78982-11111 / 91091-86601</span>
                </a>
              </div>
            </div>

            {/* Right 7 Cols: Interactive Form */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block mb-1">
                  Fast-Track Enquiry
                </span>
                <h4 className="font-display text-2xl font-bold text-navy-950">
                  Admission Enquiry & Campus Visit Form
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Our admissions counselor will contact you within 24 working hours.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-emerald-950">
                    Enquiry Received Successfully!
                  </h4>
                  <p className="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
                    Thank you for your interest in Sun Public School, Chandkhuri. Our admissions office has received your request and will call you on <strong>{formData.phone}</strong> shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2 text-xs font-semibold text-emerald-800 bg-white border border-emerald-300 rounded-xl hover:bg-emerald-100/50 transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Parent / Guardian Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        placeholder="e.g., Rajesh Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Student Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        placeholder="Child's full name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Class Applying For *
                      </label>
                      <select
                        value={formData.grade}
                        onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all bg-white"
                      >
                        <option value="Nursery">Nursery (Age 3+)</option>
                        <option value="LKG / KG-1">LKG / KG-1 (Age 4+)</option>
                        <option value="UKG / KG-2">UKG / KG-2 (Age 5+)</option>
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
                        <option value="Class 11 (Science)">Class 11 — Science (PCB / PCM)</option>
                        <option value="Class 11 (Commerce)">Class 11 — Commerce</option>
                        <option value="Class 11 (Humanities)">Class 11 — Humanities</option>
                        <option value="Class 12">Class 12 (Transfer Cases)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Day Boarding or Hostel Preference
                      </label>
                      <select
                        value={formData.boardingPreference}
                        onChange={(e) => setFormData({ ...formData, boardingPreference: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all bg-white"
                      >
                        <option value="Day Scholar">Day Scholar (General School Timings)</option>
                        <option value="Day Boarding">Day Boarding (Lunch + Evening Study)</option>
                        <option value="Hostel Boys">Residential Hostel (Boys Wing)</option>
                        <option value="Hostel Girls">Residential Hostel (Girls Wing)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Any Questions or Specific Requests?
                      </label>
                      <input
                        type="text"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="e.g. Bus transport route, hostel inquiry"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span>Submit Admission Enquiry</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
