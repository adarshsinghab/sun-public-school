import { useState } from 'react';
import { BookOpen, GraduationCap, CheckCircle2, Award, Laptop, Users } from 'lucide-react';

export function Academics() {
  const [activeTab, setActiveTab] = useState<'foundational' | 'primary' | 'middle' | 'senior'>('senior');

  const stages = [
    {
      id: 'foundational' as const,
      name: 'Foundational Stage',
      grades: 'Nursery to UKG',
      focus: 'Joyful Discovery & Sensory Play',
      badge: 'Ages 3–6',
      description: 'A nurturing, warm early childhood environment where young learners develop love for school, social skills, and foundational motor-sensory abilities through activity-based play and safe spaces.',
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
      description: 'Preparing scholars for academic supremacy in CBSE Senior Secondary Board examinations and future competitive arenas. Features complimentary higher education foundation coaching and personalized career guidance.',
      features: [
        'Comprehensive CBSE Senior Secondary Board Curriculum',
        'Free Foundation Coaching for competitive examinations',
        'Career counseling sessions for motivation and goal setting',
        'Advanced Physics, Chemistry, Biology & IT laboratories',
        'Complimentary extra-time remedial classes for syllabus mastery'
      ],
      icon: GraduationCap
    }
  ];

  const currentStage = stages.find((s) => s.id === activeTab)!;

  return (
    <section id="academics" className="py-24 md:py-32 bg-white relative">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-sun-600 block mb-2">
              Academic Continuum
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-950 tracking-tight">
              The Learning Journey: Nursery to Class XII (CBSE)
            </h2>
          </div>
          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sun-50 border border-sun-200 text-sun-800 text-xs font-bold uppercase tracking-wide">
              <Award className="w-4 h-4 text-sun-600" />
              CBSE Affiliation: 3330215
            </span>
          </div>
        </div>

        {/* Stage Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10 p-2 bg-paper-100 rounded-2xl border border-paper-300">
          {stages.map((stage) => {
            const isSelected = activeTab === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveTab(stage.id)}
                className={`py-3.5 px-4 rounded-xl text-left transition-all duration-200 flex flex-col gap-1 ${
                  isSelected
                    ? 'bg-navy-900 text-white shadow-soft'
                    : 'bg-transparent text-slate-700 hover:bg-white/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${isSelected ? 'text-sun-400' : 'text-slate-500'}`}>
                    {stage.grades}
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${isSelected ? 'bg-white/10 text-white' : 'bg-slate-200 text-slate-600'}`}>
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

        {/* Detailed Stage Content Panel */}
        <div className="rounded-3xl bg-paper-50 border border-slate-200/80 p-8 sm:p-12 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sun-100 text-sun-800 text-xs font-bold uppercase tracking-wider mb-4">
                <span>{currentStage.grades}</span>
                <span>•</span>
                <span>{currentStage.focus}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy-950 mb-4">
                {currentStage.name}
              </h3>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-8">
                {currentStage.description}
              </p>

              {/* Verified Features Checklist */}
              <div className="space-y-3">
                {currentStage.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-800">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Academic Proof Card (5 cols) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white p-7 shadow-medium border border-navy-900/10 relative overflow-hidden">
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-sun-400 flex items-center justify-center mb-5">
                  <currentStage.icon className="w-6 h-6" />
                </div>

                <h4 className="text-lg font-bold text-navy-900 mb-2">
                  Key Institutional Advantage
                </h4>
                
                {activeTab === 'senior' ? (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      "Structured foundation coaching and career pathway mentorship for national competitive examinations, integrated seamlessly into the senior academic day."
                    </p>
                    <div className="p-3 rounded-lg bg-sun-50 border border-sun-200 text-sun-900 text-xs font-semibold">
                      ✓ Complimentary Competitive Foundation Coaching<br/>
                      ✓ Motivational Counseling & Career Mentorship
                    </div>
                  </div>
                ) : activeTab === 'primary' ? (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      "Specialized transitional bridge programs enabling vernacular background students to achieve effortless English reading, writing, and spoken fluency."
                    </p>
                    <div className="p-3 rounded-lg bg-navy-50 border border-navy-200 text-navy-900 text-xs font-semibold">
                      ✓ Zero Linguistic Anxiety for First-Generation English Learners<br/>
                      ✓ Phonics, Spoken Fluency & Vocabulary Foundation
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      "Interactive multimedia audio-visual classrooms and experiential lab discovery designed to foster genuine understanding rather than rote memorization."
                    </p>
                    <div className="p-3 rounded-lg bg-paper-100 border border-paper-300 text-slate-800 text-xs font-semibold">
                      ✓ Audio-Visual Smart Classrooms<br/>
                      ✓ Hands-on Lab Demonstrations
                    </div>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>English Medium Continuum</span>
                  <span className="font-bold text-navy-900">Session 2026–27</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
