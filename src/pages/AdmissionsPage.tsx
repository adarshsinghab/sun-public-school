import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Phone, CheckCircle2, ArrowRight, Download, Calendar, User, Mail, Users, FileText, ChevronRight, Sparkles } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolInfo';
import { FeeTransparency } from '../components/sections/FeeTransparency';
import { Admissions } from '../components/sections/Admissions';
import { adminStore } from '../services/adminStore';

interface AdmissionsPageProps {
  onOpenTourModal: () => void;
}

export function AdmissionsPage({ onOpenTourModal }: AdmissionsPageProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    studentName: '',
    grade: 'Class 1',
    stream: 'General',
    hostelRequired: 'No',
    message: ''
  });

  const ageMatrix = [
    { grade: "Nursery", minAge: "3 Years as on 31st March 2026", wing: "Early Childhood" },
    { grade: "KG-1 (LKG)", minAge: "4 Years as on 31st March 2026", wing: "Early Childhood" },
    { grade: "KG-2 (UKG)", minAge: "5 Years as on 31st March 2026", wing: "Early Childhood" },
    { grade: "Class 1", minAge: "6 Years as on 31st March 2026", wing: "Primary Wing" },
    { grade: "Class 2 to 5", minAge: "Appropriate age with previous school report card", wing: "Primary Wing" },
    { grade: "Class 6 to 8", minAge: "Age 11–13 with TC & marksheet", wing: "Middle Wing" },
    { grade: "Class 9 & 10", minAge: "CBSE registration transfer or entrance counseling", wing: "Secondary Wing" },
    { grade: "Class 11 & 12", minAge: "Class 10 CBSE / State Board qualifying certificate", wing: "Senior Secondary (Sci/Com/Hum)" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    adminStore.addInquiry({
      source: 'Admissions Page Form',
      parentName: formData.parentName,
      phone: formData.phone,
      email: formData.email,
      studentName: formData.studentName,
      grade: formData.grade,
      stream: formData.stream,
      boardingPreference: formData.hostelRequired === 'Yes' ? 'Hostel Required' : 'Day Scholar',
      message: formData.message
    });
    setFormSubmitted(true);
  };

  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-white">
      {/* Header */}
      <section className="py-10 sm:py-14 bg-slate-50/70 border-b border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
            <Link to="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-950 font-semibold">Admissions 2026–27</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
                <GraduationCap className="w-3.5 h-3.5 text-sky-700" />
                <span>Session {SCHOOL_INFO.session} Admissions Open</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
                Begin Your Child’s Journey of Excellence
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Join a vibrant academic community where every learner is valued. Admissions are open from Nursery through Class XII across Science, Commerce, and Humanities.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onOpenTourModal}
                className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors whitespace-nowrap"
              >
                Schedule Campus Visit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statutory Enrollment Strength Banner */}
      <section className="py-5 bg-blue-900 text-white border-b border-blue-950">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/20">
              <Users className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Certified School Strength (Session 2026–27)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Statutory Audit
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-100 mt-0.5">
                Current active student cohort: <strong className="text-white font-bold">541 scholars</strong> (251 Boys • 290 Girls across Nursery to Class XII).
              </p>
            </div>
          </div>
          <Link
            to="/disclosures#enrollment-strength"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-blue-950 font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-colors shadow-sm whitespace-nowrap self-stretch md:self-auto justify-center"
          >
            <span>View Class-Wise Strength</span>
            <ArrowRight className="w-4 h-4 text-blue-900" />
          </Link>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <Admissions onOpenTourModal={onOpenTourModal} />

      {/* Online Application / Inquiry Form & Age Matrix */}
      <section className="py-16 md:py-20 bg-slate-50/60 border-t border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Instant Online Inquiry Form (7 cols) */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block mb-1">
                  Online Registration Desk
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
                  Admission Inquiry Form (Session {SCHOOL_INFO.session})
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your details below and our Admissions Director will reach out within 24 working hours.
                </p>
              </div>

              {formSubmitted ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-200">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-950 mb-2">
                    Application Successfully Received!
                  </h3>
                  <p className="text-xs text-slate-600 max-w-sm mb-6 leading-relaxed">
                    Thank you, <strong>{formData.parentName}</strong>. Your inquiry for <strong>{formData.studentName || 'your child'}</strong> for <strong>{formData.grade}</strong> has been registered. Our admissions counselor will call <strong>{formData.phone}</strong> shortly.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Parent / Guardian Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.parentName}
                        onChange={e => setFormData({ ...formData, parentName: e.target.value })}
                        placeholder="e.g. Anand Sharma"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Student Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.studentName}
                        onChange={e => setFormData({ ...formData, studentName: e.target.value })}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="10-digit mobile"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="parent@example.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Grade Applying For *
                      </label>
                      <select
                        value={formData.grade}
                        onChange={e => setFormData({ ...formData, grade: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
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
                        <option value="Class 11 Humanities">Class 11 (Humanities)</option>
                        <option value="Class 12">Class 12</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Hostel / Day Boarding Needed?
                      </label>
                      <select
                        value={formData.hostelRequired}
                        onChange={e => setFormData({ ...formData, hostelRequired: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      >
                        <option value="No">No - Day Scholar (School Bus)</option>
                        <option value="Day Boarding">Yes - Day Boarding (Extended Hours + Meals)</option>
                        <option value="Residential Hostel">Yes - Residential Hostel (Full Boarding)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Any Questions or Comments
                    </label>
                    <textarea
                      rows={2}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Inquire about bus routes, fee concessions, or schedule an interaction..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors"
                  >
                    Submit Admission Application
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Age Criteria & Guidelines (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 rounded-3xl bg-white border border-slate-200 shadow-xs">
                <h3 className="font-display text-lg font-bold text-navy-950 mb-3 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span>Age Eligibility Guidelines</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Compliant with NEP 2020 and CBSE foundational stage norms for Session 2026–27:
                </p>

                <div className="divide-y divide-slate-100 text-xs">
                  {ageMatrix.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between">
                      <span className="font-bold text-navy-950">{item.grade}</span>
                      <span className="text-slate-500 text-right">{item.minAge}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Helpline Card */}
              <div className="p-6 rounded-3xl bg-amber-50 border border-amber-200 text-xs text-slate-700 space-y-2">
                <div className="font-bold text-navy-950 text-sm">Need Direct Assistance?</div>
                <p className="leading-relaxed">
                  Our admissions office is open Monday through Saturday from 8:00 AM to 4:00 PM.
                </p>
                <div className="pt-2">
                  <a
                    href="tel:7898211111"
                    className="inline-flex items-center gap-2 text-amber-800 font-bold hover:underline"
                  >
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span>Call Helpline: 78982-11111 / 91091-86601</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Class-Wise Fee Structure */}
      <FeeTransparency />
    </div>
  );
}
