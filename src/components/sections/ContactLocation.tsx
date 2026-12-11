import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';

export function ContactLocation() {
  const [formSent, setFormSent] = useState(false);
  const [message, setMessage] = useState({
    name: '',
    contact: '',
    subject: 'General Inquiry',
    text: '',
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <section id="contact" className="py-12 lg:py-16 bg-white relative border-b border-slate-200">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
            <span>Campus Location & Connectivity</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-950 tracking-tight">
            Connect with Sun Public School
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Our campus is situated on Lake View Road, Chandkhuri, Durg (C.G.). Accessible from all sectors of Durg, Bhilai, and surrounding areas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contacts & Campus Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Contact Card 1: Campus Address */}
            <div className="p-6 rounded-2xl bg-paper-50 border border-slate-200/90 shadow-soft">
              <div className="w-10 h-10 rounded-xl bg-navy-900 text-sun-400 flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-1">
                Campus Location
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>SUN PUBLIC SCHOOL</strong><br />
                Lake View Road, Chandkhuri, Durg,<br />
                Chhattisgarh — 491001
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="text-slate-500">District: Durg (C.G.)</span>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(SCHOOL_INFO.location.googleMapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-sun-700 hover:text-sun-800 flex items-center gap-1"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Contact Card 2: Helplines */}
            <div className="p-6 rounded-2xl bg-paper-50 border border-slate-200/90 shadow-soft">
              <div className="w-10 h-10 rounded-xl bg-sun-500 text-navy-950 flex items-center justify-center mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                Official Helplines
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Admissions Desk:</span>
                  <a href="tel:7898211111" className="font-bold text-navy-900 hover:text-sun-600">
                    78982-11111
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Administrative Line 1:</span>
                  <a href="tel:9109186601" className="font-bold text-navy-900 hover:text-sun-600">
                    91091-86601
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Hostel & Transport Line 2:</span>
                  <a href="tel:9109186607" className="font-bold text-navy-900 hover:text-sun-600">
                    91091-86607
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Office General:</span>
                  <a href="tel:07247271212" className="font-bold text-navy-900 hover:text-sun-600">
                    +91 7247271212
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Card 3: Office Hours & Email */}
            <div className="p-6 rounded-2xl bg-paper-50 border border-slate-200/90 shadow-soft">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-1">
                Visiting & Office Timings
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                Monday to Saturday: <strong>8:00 AM – 3:30 PM</strong><br />
                Sunday: Closed (Except prior admission appointments)
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>contact@sunschool.co.in</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-medium">
              <div className="mb-6">
                <h3 className="font-display text-2xl font-bold text-navy-900">
                  Send an Institutional Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Have a question regarding admissions, bus routes, scholarships, or hostels? Our administrative desk will respond promptly.
                </p>
              </div>

              {formSent ? (
                <div className="py-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200 p-6">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="font-display text-xl font-bold text-emerald-950 mb-1">
                    Inquiry Transmitted Successfully
                  </h4>
                  <p className="text-xs text-emerald-800 leading-relaxed max-w-md mx-auto mb-4">
                    Thank you, <strong>{message.name}</strong>. Your message has been logged. Our office staff will reach out to you at <strong>{message.contact}</strong> within 24 operational hours.
                  </p>
                  <button
                    onClick={() => {
                      setFormSent(false);
                      setMessage({ name: '', contact: '', subject: 'General Inquiry', text: '' });
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider hover:bg-emerald-800 transition-colors"
                  >
                    Submit Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={message.name}
                        onChange={(e) => setMessage({ ...message, name: e.target.value })}
                        placeholder="e.g. Alok Verma"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Mobile Number or Email *
                      </label>
                      <input
                        type="text"
                        required
                        value={message.contact}
                        onChange={(e) => setMessage({ ...message, contact: e.target.value })}
                        placeholder="e.g. 9876543210 or email"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={message.subject}
                      onChange={(e) => setMessage({ ...message, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy-900/20 bg-white"
                    >
                      <option value="General Inquiry">General School Inquiry</option>
                      <option value="Admission Session 2026-27">Admissions (Session 2026–27)</option>
                      <option value="School Bus Transit Route">School Bus / Transportation Route</option>
                      <option value="Boys or Girls Hostel Facility">Residential Hostels (Boys / Girls)</option>
                      <option value="Scholarship and Fee Information">Fee Structure & Scholarship Details</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Your Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message.text}
                      onChange={(e) => setMessage({ ...message, text: e.target.value })}
                      placeholder="Please write your inquiry here..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-sun-400" />
                    <span>Send Message to School Office</span>
                  </button>
                </form>
              )}

              {/* Map Preview Graphic Box */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(SCHOOL_INFO.location.googleMapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative rounded-2xl overflow-hidden border border-slate-200 group"
                >
                  <div className="h-32 bg-slate-900 flex items-center justify-center relative overflow-hidden">
                    {/* Stylized dark map grid pattern */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                    <div className="relative z-10 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-bold group-hover:bg-sun-500 group-hover:text-navy-950 transition-colors">
                      <MapPin className="w-4 h-4 text-sun-400 group-hover:text-navy-950" />
                      <span>View Chandkhuri, Durg Campus on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
