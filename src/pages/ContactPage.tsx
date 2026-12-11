import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ChevronRight, MessageSquare, Building2 } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolInfo';
import { adminStore } from '../services/adminStore';

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    department: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    adminStore.addInquiry({
      source: 'Contact Page Desk',
      parentName: form.name,
      phone: form.phone,
      email: form.email,
      department: form.department,
      message: `[Department: ${form.department}] ${form.message}`
    });
    setSent(true);
  };

  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-white">
      {/* Header */}
      <section className="py-12 md:py-16 bg-slate-50/70 border-b border-slate-100">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <Link to="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-blue-950 font-semibold">Contact & Campus Location</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-200">
              <MapPin className="w-3.5 h-3.5 text-sky-700" />
              <span>Chandkhuri, Durg Campus</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
              Connect with Sun Public School
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Whether you are seeking admissions information, directions to our Chandkhuri campus, or wish to schedule an in-person meeting with our Principal, we are here to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left 5 Cols: Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Campus Address Card */}
              <div className="p-7 rounded-3xl bg-slate-50/70 border border-slate-200 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-950 mb-1.5">
                  Campus Address
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {SCHOOL_INFO.name}<br />
                  Lake View Road, Chandkhuri, Durg,<br />
                  Chhattisgarh — 491001, India.
                </p>
                <div className="pt-3 border-t border-slate-200/80 text-[11px] text-slate-500 font-medium">
                  Landmark: Near Chandkhuri Lake • 20 mins from Durg Railway Station
                </div>
              </div>

              {/* Direct Telephone Helplines */}
              <div className="p-7 rounded-3xl bg-slate-50/70 border border-slate-200 shadow-xs space-y-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-950 mb-1">
                    Telephone Helplines
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">Direct lines for admissions, hostel, and general office:</p>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                      <span className="font-semibold text-slate-700">Admissions Desk</span>
                      <a href="tel:7898211111" className="font-mono font-bold text-amber-700 hover:underline">78982-11111</a>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                      <span className="font-semibold text-slate-700">Administrative Office</span>
                      <a href="tel:9109186601" className="font-mono font-bold text-navy-950 hover:underline">91091-86601</a>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200">
                      <span className="font-semibold text-slate-700">Hostel & Transport Desk</span>
                      <a href="tel:9109186607" className="font-mono font-bold text-navy-950 hover:underline">91091-86607</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email & Visiting Hours */}
              <div className="p-7 rounded-3xl bg-slate-50/70 border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wider">Official Email</h4>
                    <a href={`mailto:${SCHOOL_INFO.contacts.email}`} className="text-xs font-mono text-amber-800 hover:underline">
                      {SCHOOL_INFO.contacts.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-slate-200/80">
                  <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-navy-950 uppercase tracking-wider">Office Hours</h4>
                    <p className="text-xs text-slate-600">
                      Monday to Saturday: 8:00 AM – 4:00 PM<br />
                      Sunday: Closed (Except scheduled admission drives)
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right 7 Cols: Interactive Send Message Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block mb-1">
                  Send an Inquiry
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950">
                  Leave a Message for the School Administration
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  We respond to all email messages within one business day.
                </p>
              </div>

              {sent ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-200">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-950 mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs text-slate-600 max-w-sm mb-6 leading-relaxed">
                    Thank you, <strong>{form.name}</strong>. Our administrative officer will respond to your inquiry via phone (<strong>{form.phone}</strong>) or email shortly.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Meera Verma"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit phone"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Department
                      </label>
                      <select
                        value={form.department}
                        onChange={e => setForm({ ...form, department: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white"
                      >
                        <option value="General Inquiry">General School Inquiry</option>
                        <option value="Admissions 2026-27">Admissions (Session 2026–27)</option>
                        <option value="Hostel & Boarding">Hostel & Boarding Facility</option>
                        <option value="Bus Transport">School Bus & Transport Routes</option>
                        <option value="Principal Desk">Office of the Principal</option>
                        <option value="Accounts & Fees">Accounts & Fee Receipts</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Please write your questions or details here..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200/50 outline-none text-xs text-slate-900 bg-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry Message</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
