import { Quote, ShieldCheck, Mail, Phone, CheckCircle2, GraduationCap, Users } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../../data/facultyData';

export function LeadershipShowcase() {
  return (
    <section id="leadership" className="py-16 md:py-24 bg-white border-b border-slate-200">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
            <Users className="w-3.5 h-3.5 text-sky-700" />
            <span>Visionary Institutional Stewardship</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight">
            Leadership & Academic Directorate
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Meet the educational pioneers, administrators, and coordinators steering Sun Public School toward holistic academic distinction, values, and student safety.
          </p>
        </div>

        {/* 4 Full Executive Profiles (2x2 Grid with Complete Content, Zero Dead Links) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          {LEADERSHIP_TEAM.map((leader) => (
            <div
              key={leader.id}
              className="rounded-3xl bg-slate-50/80 border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-300 p-5 sm:p-7 md:p-8 flex flex-col justify-between"
            >
              <div>
                {/* Header: Photo + Info Row */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 mb-6">
                  
                  {/* Portrait Frame */}
                  <div className="w-36 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden shadow-sm border-2 border-white bg-slate-200 flex-shrink-0">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>

                  {/* Leader Header Info */}
                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <span className="inline-block px-3 py-1 rounded-full bg-white text-blue-950 text-[10px] font-bold uppercase tracking-wider border border-slate-200 shadow-xs mb-2">
                      {leader.roleCategory === 'management' ? 'Management Desk' : 'Academic Directorate'}
                    </span>

                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-blue-950 mb-1 leading-snug">
                      {leader.name}
                    </h3>

                    <div className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-1">
                      {leader.designation}
                    </div>

                    <div className="text-xs text-slate-500 font-medium mb-3">
                      {leader.qualification}
                    </div>

                    {/* Direct Contact info if available */}
                    <div className="flex flex-wrap gap-2 text-[11px] justify-center sm:justify-start">
                      {leader.contactEmail && (
                        <a
                          href={`mailto:${leader.contactEmail}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-blue-900 font-medium transition-colors max-w-full"
                        >
                          <Mail className="w-3 h-3 text-blue-700 flex-shrink-0" />
                          <span className="truncate">{leader.contactEmail}</span>
                        </a>
                      )}
                      {leader.phone && (
                        <a
                          href={`tel:${leader.phone.replace(/[^0-9]/g, '')}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-blue-900 font-medium transition-colors"
                        >
                          <Phone className="w-3 h-3 text-blue-700 flex-shrink-0" />
                          <span>{leader.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pull Quote Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs mb-5 relative">
                  <Quote className="w-6 h-6 text-amber-400/25 absolute top-3 right-3 pointer-events-none" />
                  <p className="text-xs sm:text-sm font-medium italic text-slate-800 leading-relaxed pr-6">
                    "{leader.quote}"
                  </p>
                </div>

                {/* Message Paragraphs */}
                <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed font-normal mb-6">
                  {leader.message.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Responsibilities Cadre */}
              <div className="pt-4 border-t border-slate-200/80">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Key Institutional Responsibilities</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-700 font-medium">
                  {leader.responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-blue-700 flex-shrink-0" />
                      <span className="leading-snug">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
