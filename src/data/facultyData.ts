export interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  roleCategory: 'management' | 'administration' | 'academic';
  qualification: string;
  image: string;
  quote: string;
  message: string[];
  responsibilities: string[];
  contactEmail?: string;
  phone?: string;
}

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'jay-chandrakar',
    name: 'Mr. Jay Chandrakar',
    designation: 'Chairman & Joint Management',
    roleCategory: 'management',
    qualification: 'Executive Leadership & Educational Governance',
    image: '/assets/images/faculty/jay-chandrakar-chairman.jpg',
    quote: 'Geography must never limit a child’s ambition. We provide rural and suburban scholars the exact same world-class infrastructure, technology, and mentorship found in premier metropolitan academies.',
    message: [
      'Welcome to Sun Public School, Chandkhuri. Our founding vision has always been rooted in democratic access to extraordinary education. We firmly believe that every child in Chhattisgarh possesses boundless potential, requiring only the right sanctuary of discipline, modern laboratories, and compassionate mentors to blossom.',
      'Over the past decades, our governance framework has focused on continuous infrastructure expansion — from advanced composite STEM laboratories to a comprehensive, GPS-tracked transportation fleet and separate residential hostels. We look forward to partnering with parents to build a future of uncompromised excellence.'
    ],
    responsibilities: [
      'Institutional Strategic Vision & Long-Term Growth',
      'Campus Infrastructure & Technological Advancement',
      'Holistic Foundation Society Governance',
      'Community Outreach & Merit Scholarships'
    ],
    phone: '78982-11111'
  },
  {
    id: 'farhina-qazi',
    name: 'Mrs. Farhina Qazi',
    designation: 'Principal',
    roleCategory: 'academic',
    qualification: 'M.A., M.Ed.',
    image: '/assets/images/faculty/farhina-qazi-principal.jpg',
    quote: 'True education does not merely fill the mind with facts; it ignites innate curiosity, builds moral courage, and equips each learner to stand as an enlightened global citizen.',
    message: [
      'At Sun Public School, we view schooling as a sacred journey of transformation. As Principal, my daily commitment is to cultivate an atmosphere where academic rigor coexists harmoniously with kindness, emotional resilience, and fearless inquiry.',
      'Our pedagogic framework seamlessly integrates NEP 2020 competencies. Through our specialized bilingual transition program, students from regional linguistic backgrounds transition with effortless confidence into fluent English communicative mastery, while retaining deep reverence for Indian cultural heritage and ethics.'
    ],
    responsibilities: [
      'Academic Administration & CBSE Curriculum Execution',
      'Faculty Mentorship & Pedagogical Innovation',
      'Student Welfare, Pastoral Care & Discipline',
      'Parent-School Educational Partnerships'
    ],
    contactEmail: 'cbsesps@gmail.com',
    phone: '93006-31344'
  },
  {
    id: 'hs-verma',
    name: 'Mr. H.S. Verma',
    designation: 'Director',
    roleCategory: 'management',
    qualification: 'Senior Educational Administrator & Former Academic Advisor',
    image: '/assets/images/faculty/hs-verma-director.jpg',
    quote: 'Institutional greatness is built on disciplined systems, passionate educators, and an unshakeable institutional ethos prioritizing every student’s character above mere marks.',
    message: [
      'An effective school functions as a living, breathing ecosystem of continuous self-improvement. As Director, I work alongside our administrative and teaching cadres to ensure that our operational standards, CBSE compliance norms, and faculty development protocols remain exemplary.',
      'By maintaining rigorous safety audits, regular diagnostic teacher training, and transparent communication with families, we guarantee that the trust parents place in Sun Public School is honored every single academic day.'
    ],
    responsibilities: [
      'Institutional Governance & Statutory Compliance',
      'Faculty Professional Development & Capacity Building',
      'Financial Transparency & Resource Allocation',
      'CBSE Affiliation Standards & Quality Assurance'
    ]
  },
  {
    id: 'rachana-soni',
    name: 'Mrs. Rachana Soni',
    designation: 'School Academic Coordinator',
    roleCategory: 'academic',
    qualification: 'M.Sc., B.Ed. • Senior Educational Practitioner',
    image: '/assets/images/faculty/rachana-soni-coordinator.jpg',
    quote: 'Every child blossoms at their own pace. Through individualized observation, joyful hands-on discovery, and structured lesson pacing, we guide every scholar to achieve personal brilliance.',
    message: [
      'Academic coordination is the vital bridge connecting curriculum design with classroom reality. My endeavor is to ensure that lesson plans across our Foundational, Primary, Middle, and Senior wings are dynamic, experiential, and inquiry-driven.',
      'From organizing inter-house exhibitions, science fairs, and cultural celebrations to monitoring remedial classes for students needing additional attention, our academic desk ensures complete harmony between academic milestones and holistic joy.'
    ],
    responsibilities: [
      'Inter-Wing Curriculum Harmonization (Foundational to Senior)',
      'Continuous & Comprehensive Evaluation (CCE) Monitoring',
      'Co-Curricular Events, Science Expos & Annual Days',
      'Student Academic Guidance & Remedial Support'
    ]
  }
];

export interface FacultyCadreStat {
  wing: string;
  ratio: string;
  designations: string;
  qualifications: string;
}

export const FACULTY_CADRE_STATS: FacultyCadreStat[] = [
  {
    wing: 'Senior Secondary Wing (Classes XI – XII)',
    ratio: '1 : 15',
    designations: 'PGTs (Post Graduate Teachers in Physics, Chemistry, Math, Biology, Accountancy, Economics, English)',
    qualifications: 'M.Sc. / M.Com / M.A. with B.Ed. & specialized senior board evaluation certification'
  },
  {
    wing: 'Secondary Wing (Classes IX – X)',
    ratio: '1 : 20',
    designations: 'TGTs (Trained Graduate Teachers in Mathematics, Science, Social Sciences, Hindi, English)',
    qualifications: 'Post Graduate / Graduate degrees with B.Ed. & CTET / State TET qualifications'
  },
  {
    wing: 'Middle & Primary Wings (Classes I – VIII)',
    ratio: '1 : 22',
    designations: 'PRTs & Specialist Educators in Environmental Studies, Foundation Hindi, Vedic Math, Computer Science',
    qualifications: 'Graduate educators with D.El.Ed. / B.Ed. and specialized child pedagogy training'
  },
  {
    wing: 'Foundational Stage (Nursery – KG)',
    ratio: '1 : 12',
    designations: 'Early Childhood Educators & Compassionate Teacher Assistants',
    qualifications: 'NTT (Nursery Teacher Training) / Montessori certified with child-care accreditations'
  },
  {
    wing: 'Specialist Faculty Cadre',
    ratio: 'Full Campus Access',
    designations: 'Special Educator, Health & Wellness Counselor, Physical Education Directors, Fine Arts & Music Masters',
    qualifications: 'RCI-recognized degrees in Clinical Psychology, Physical Education (M.P.Ed.), and Fine Arts'
  }
];
