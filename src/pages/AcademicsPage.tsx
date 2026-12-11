import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, CheckCircle2, Award, Laptop, Users, Download, FileText, ChevronRight, Sparkles } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolInfo';

interface AcademicsPageProps {
  onOpenTourModal: () => void;
}

export function AcademicsPage({ onOpenTourModal }: AcademicsPageProps) {
  const [activeTab, setActiveTab] = useState<'foundational' | 'primary' | 'middle' | 'senior'>('senior');

  const stages = [
    {
      id: 'foundational' as const,
      name: 'Foundational Stage',
      grades: 'Nursery to UKG',
      focus: 'Joyful Discovery & Sensory Play',
      badge: 'Ages 3–6',
      image: '/assets/images/students/early-years-splash.jpg',
      imageCaption: 'Activity-based sensory play and kindergarten motor development',
      description: 'A nurturing early childhood environment where young learners develop love for school, social skills, and foundational motor-sensory abilities through activity-based play and safe spaces.',
      features: [
        'Hygienic, vibrant and child-safe classrooms',
        'Activity-based play-way learning methodology',
        'Early phonics and bilingual storytelling',
        'Attentive care with compassionate teacher assistants',
        'Dedicated kindergarten play equipment and outdoor activity'
      ],
      icon: Users
    },
    {
      id: 'primary' as const,
      name: 'Primary Wing',
      grades: 'Classes 1 to 5',
      focus: 'Bilingual Transition & Core Literacy',
      badge: 'Ages 6–10',
      image: '/assets/images/students/guru-purnima-project.jpg',
      imageCaption: 'Primary students exhibiting hands-on creative crafts and cultural projects',
      description: 'Building solid numerical literacy, scientific observation, and communicative confidence. Specially designed bridge classes ensure children from Hindi backgrounds effortlessly transition to fluent English comprehension.',
      features: [
        'Dedicated English language transition bridge program',
        'Audio-visual smart classroom visual learning modules',
        'Interactive mathematics and environmental discovery',
        'Library reading hours featuring Hindi & English biographies',
        'Continuous & Comprehensive Evaluation (CCE) pattern'
      ],
      icon: BookOpen
    },
    {
      id: 'middle' as const,
      name: 'Middle Wing',
      grades: 'Classes 6 to 8',
      focus: 'Experiential Science & Analytical Thinking',
      badge: 'Ages 11–13',
      image: '/assets/images/students/regional-culture-craft.jpg',
      imageCaption: 'Middle wing scholars constructing regional geography and social science models',
      description: 'Transitioning from foundational concepts to empirical application. Students engage in practical science laboratories, computer classes, arts, crafts, and model making, cultivating independent reasoning.',
      features: [
        'High-tech computer lab workstations and coding basics',
        'Hands-on experimental science and math laboratories',
        'Fearless question-and-answer interactive discussion hours',
        'Fine arts, craft, model-making and cultural stage training',
        'Regular Parent-Teacher Meetings & progress feedback'
      ],
      icon: Laptop
    },
    {
      id: 'senior' as const,
      name: 'Senior Secondary',
      grades: 'Classes 9 to 12 (CBSE)',
      focus: 'Board Mastery & Free Foundation Coaching',
      badge: 'Ages 14–18',
      image: '/assets/images/students/smart-city-commerce.jpg',
      imageCaption: 'Senior secondary students demonstrating smart city, commerce and scientific research',
      description: 'Preparing scholars for academic supremacy in CBSE Senior Secondary Board examinations and future competitive arenas. Features complimentary higher education foundation coaching and personalized career guidance.',
      features: [
        'Comprehensive CBSE Senior Secondary Board Curriculum',
        'Science (Physics, Chemistry, Math / Biology, Computer Science)',
        'Commerce (Accountancy, Business Studies, Economics, Mathematics)',
        'Humanities / Arts streams with distinguished subject specialists',
        'Free Foundation Coaching for national competitive examinations',
        'Complimentary extra-time remedial classes for syllabus mastery'
      ],
      icon: GraduationCap
    }
  ];

  const currentStage = stages.find((s) => s.id === activeTab)!;

  return (
    <div className="pt-36 sm:pt-40 pb-16 bg-white">
      {/* Page Header */}
      <section className="py-10 sm:py-14 bg-slate-50/70 border-b border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4 font-medium">
            <Link to="/" className="hover:text-blue-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-blue-950 font-semibold">Academics</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200">
                <Award className="w-3.5 h-3.5 text-sky-700" />
                <span>CBSE Affiliation: {SCHOOL_INFO.affiliation.number}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight mb-4">
                A Continuum of Intellectual Rigor & Discovery
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                From foundational kindergarten play-way discovery to rigorous Senior Secondary board mastery, Sun Public School empowers students through experiential learning, bilingual mentorship, and free foundation coaching.
              </p>
            </div>

            <div className="flex-shrink-0 flex items-center gap-3">
              <Link
                to="/admissions"
                className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors"
              >
                Enroll for 2026–27
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stage Selector Tabs */}
      <section className="py-12 md:py-16 bg-white">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          
          {/* Statutory Session 2026-27 Enrollment Strength Strip */}
          <div className="mb-8 p-5 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-900 border border-sky-200 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-sky-700" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-blue-950 text-sm">Official Enrollment Strength: 541 Enrolled Scholars (Session 2026–27)</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200">CBSE Verified</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  251 Boys • 290 Girls across Nursery to Class 12
                </p>
              </div>
            </div>
            <Link
              to="/disclosures#enrollment-strength"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-blue-950 font-bold text-xs border border-slate-200 shadow-2xs transition-colors self-start md:self-auto flex-shrink-0"
            >
              <span>View Class-Wise Table</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10 p-2 bg-slate-50 rounded-2xl border border-slate-200">
            {stages.map((stage) => {
              const isSelected = activeTab === stage.id;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveTab(stage.id)}
                  className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 flex flex-col gap-1 ${
                    isSelected
                      ? 'bg-blue-900 text-white shadow-sm font-bold'
                      : 'bg-transparent text-slate-700 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${isSelected ? 'text-sky-200' : 'text-slate-500'}`}>
                      {stage.grades}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                      {stage.badge}
                    </span>
                  </div>
                  <span className="text-sm font-bold truncate">
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Panel */}
          <div className="rounded-3xl bg-slate-50/70 border border-slate-200/80 p-8 sm:p-12 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Left Content (7 cols) */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-200">
                  <span>{currentStage.grades}</span>
                  <span>•</span>
                  <span>{currentStage.focus}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 mb-4">
                  {currentStage.name}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 font-normal">
                  {currentStage.description}
                </p>

                {/* Features Checklist */}
                <div className="space-y-3 mb-8">
                  {currentStage.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onOpenTourModal}
                  className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-all"
                >
                  Schedule an Academic Consultation
                </button>
              </div>

              {/* Right Proof Card (5 cols) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 relative overflow-hidden flex flex-col">
                  {/* Real Student Image in Action */}
                  <div className="relative rounded-xl overflow-hidden aspect-[16/11] mb-5 bg-slate-100 border border-slate-200/80 group">
                    <img
                      src={currentStage.image}
                      alt={currentStage.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-slate-950/85 backdrop-blur-2xs p-3 text-white text-xs">
                      <span className="font-semibold block leading-snug">{currentStage.imageCaption}</span>
                      <span className="text-[10px] text-sky-300 font-medium">Sun Public School • Live Activities</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center flex-shrink-0">
                      <currentStage.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-navy-950">
                        Key Institutional Advantage
                      </h3>
                      <span className="text-[11px] text-slate-500 font-medium">Academic Continuum Hallmark</span>
                    </div>
                  </div>
                  
                  {activeTab === 'senior' ? (
                    <div className="space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        "Structured foundation coaching and career pathway mentorship for national competitive examinations, integrated seamlessly into the senior secondary timetable."
                      </p>
                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold space-y-1">
                        <div>✓ Complimentary Competitive Foundation Coaching</div>
                        <div>✓ Motivational Counseling & Stream Selection</div>
                        <div>✓ Science, Commerce & Humanities Specialization</div>
                      </div>
                    </div>
                  ) : activeTab === 'primary' ? (
                    <div className="space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        "Specialized transitional bridge programs enabling vernacular background students to achieve effortless English reading, writing, and spoken fluency."
                      </p>
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold space-y-1">
                        <div>✓ Zero Linguistic Anxiety for First-Generation English Learners</div>
                        <div>✓ Phonics, Spoken Fluency & Vocabulary Foundation</div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        "Interactive multimedia audio-visual classrooms and experiential lab discovery designed to foster genuine understanding rather than rote memorization."
                      </p>
                      <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold space-y-1">
                        <div>✓ Audio-Visual Smart Classrooms</div>
                        <div>✓ Hands-on Lab Demonstrations & Practical Experiments</div>
                      </div>
                    </div>
                  )}

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>English Medium Continuum</span>
                    <span className="font-bold text-navy-950">Session {SCHOOL_INFO.session}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Official Downloadable Academic Resources */}
      <section className="py-14 bg-slate-50/50 border-t border-slate-200">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-800 block mb-1">
                Official Academic Downloads
              </span>
              <h3 className="font-display text-2xl font-bold text-blue-950">
                Curriculum, Book Lists & Calendars (Session {SCHOOL_INFO.session})
              </h3>
            </div>
            <Link
              to="/disclosures"
              className="text-xs font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-1"
            >
              <span>View all mandatory CBSE disclosures</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href="/documents/academic-calendar-2026-27.pdf"
              download
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all flex items-start gap-4 group"
            >
              <div className="p-3 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-navy-950 mb-1 group-hover:text-amber-700 transition-colors">
                  Academic Calendar 2026–27
                </h4>
                <p className="text-xs text-slate-500 mb-2">Examination schedules, terms, holidays & activity dates</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700">
                  <Download className="w-3 h-3" /> Download PDF (401 KB)
                </span>
              </div>
            </a>

            <a
              href="/documents/book-list-2026-27.pdf"
              download
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all flex items-start gap-4 group"
            >
              <div className="p-3 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-navy-950 mb-1 group-hover:text-amber-700 transition-colors">
                  Official Book List 2026–27
                </h4>
                <p className="text-xs text-slate-500 mb-2">Class-wise NCERT and supplementary textbooks</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700">
                  <Download className="w-3 h-3" /> Download PDF (371 KB)
                </span>
              </div>
            </a>

            <a
              href="/documents/academic-activity-planner.pdf"
              download
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all flex items-start gap-4 group"
            >
              <div className="p-3 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-navy-950 mb-1 group-hover:text-amber-700 transition-colors">
                  Co-Curricular Planner
                </h4>
                <p className="text-xs text-slate-500 mb-2">Inter-house debates, sports leagues, cultural fests</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700">
                  <Download className="w-3 h-3" /> Download PDF (1.2 MB)
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
