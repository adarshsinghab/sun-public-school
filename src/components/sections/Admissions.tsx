import { GraduationCap, ArrowRight, Phone, CheckCircle2, Users, HelpCircle, FileCheck } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';

interface AdmissionsProps {
  onOpenTourModal: () => void;
}

export function Admissions({ onOpenTourModal }: AdmissionsProps) {
  const steps = [
    {
      id: "inquiry",
      stage: "Initial Step",
      title: "Inquiry & Campus Tour",
      description: "Connect with our admissions desk via helpline or schedule an on-campus tour of our classrooms, science labs, hostels, and sports grounds.",
      icon: Users
    },
    {
      id: "counseling",
      stage: "Interaction",
      title: "Interactive Academic Counseling",
      description: "A welcoming, low-stress interaction between teachers, parents, and student to understand academic strengths and bilingual transition needs.",
      icon: HelpCircle
    },
    {
      id: "verification",
      stage: "Documentation",
      title: "Registration & Verification",
      description: "Submission of standard student documentation (date of birth proof, previous academic marksheets/transfer certificate, student photographs).",
      icon: FileCheck
    },
    {
      id: "induction",
      stage: "Enrollment",
      title: "Induction & Welcome",
      description: "Confirmation of admission for Session 2026–27, allocation of curriculum booklist, school uniform guidelines, and bus/hostel route mapping.",
      icon: GraduationCap
    }
  ];

  return (
    <section id="admissions" className="py-20 md:py-28 bg-white relative border-b border-slate-100">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Banner Card - Pure Light Ivory/Gold Aesthetic, Zero Black UI */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-12 md:p-14 shadow-sm relative overflow-hidden mb-16">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-4 border border-sky-200">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                <span>Official Notification</span>
                <span>•</span>
                <span>Session {SCHOOL_INFO.session}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
                Admissions Open: Nursery to Class 12th (CBSE)
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mb-6 font-normal">
                Sun Public School, Chandkhuri, Durg invites applications for the upcoming academic session <strong>{SCHOOL_INFO.session}</strong>.
                Providing day boarding facilities, safe bus connectivity across Durg and Bhilai, and separate residential hostels for girls and boys.
              </p>

              <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> English Medium
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> CBSE Affiliation {SCHOOL_INFO.affiliation.number}
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Day Boarding & Hostels
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Free Foundation Coaching
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                onClick={onOpenTourModal}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all whitespace-nowrap"
              >
                <span>Request Prospectus & Tour</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="tel:7898211111"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-200 shadow-xs transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Helpline: 78982-11111</span>
              </a>
            </div>

          </div>
        </div>

        {/* Admission Process Section */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block mb-2">
            Clear & Transparent Procedure
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-blue-950">
            Admissions & Onboarding Process
          </h3>
          <p className="mt-2 text-sm text-slate-600 font-normal">
            Designed to ensure smooth onboarding and clear communication for every parent and student.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 border border-blue-100 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-700" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider">
                      {step.stage}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-blue-950 mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
