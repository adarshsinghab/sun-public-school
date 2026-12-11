import { PUBLIC_DOCUMENTS, PublicDocument } from '../data/documentsData';
import { SCHOOL_INFO } from '../data/schoolInfo';

export interface GalleryImageItem {
  id: string;
  title: string;
  category: 'campus' | 'labs' | 'cultural' | 'sports' | 'foundational' | 'leadership';
  categoryLabel: string;
  imageUrl: string;
  description: string;
  date?: string;
  aspect: 'standard' | 'wide' | 'tall'; // placement pattern
  featured?: boolean;
}

export interface InquiryLead {
  id: string;
  source: 'Homepage Fast-Track Form' | 'Admissions Page Form' | 'Campus Tour Modal' | 'Contact Page Desk';
  createdAt: string;
  parentName: string;
  phone: string;
  email?: string;
  studentName?: string;
  grade?: string;
  stream?: string;
  preferredDate?: string;
  preferredTime?: string;
  boardingPreference?: string;
  department?: string;
  message?: string;
  status: 'new' | 'contacted' | 'follow_up' | 'enrolled' | 'closed';
  notes?: string;
}

export interface AnnouncementItem {
  id: string;
  text: string;
  active: boolean;
  priority?: number;
}

export interface CircularNoticeItem {
  id: string;
  date: string;
  title: string;
  category: string;
  description: string;
  badgeColor: string;
  active: boolean;
  linkUrl?: string;
}

export interface SchoolSettings {
  admissionsHelpline1: string;
  admissionsHelpline2: string;
  hostelHelpline: string;
  officialEmail: string;
  officeHours: string;
  currentSession: string;
  campusAddress: string;
}

export const DEFAULT_GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: 'gal-01',
    title: 'Senior Secondary Science & Research Laboratories',
    category: 'labs',
    categoryLabel: 'Laboratories & STEM',
    imageUrl: '/assets/images/lab-science.jpg',
    description: 'Hands-on experiential learning where students conduct real chemistry, physics, and biology experiments under faculty supervision.',
    date: '2026',
    aspect: 'wide',
    featured: true
  },
  {
    id: 'gal-02',
    title: 'Smart City & Commerce Innovation Fair',
    category: 'labs',
    categoryLabel: 'Laboratories & STEM',
    imageUrl: '/assets/images/students/smart-city-commerce.jpg',
    description: 'Senior students designing practical models of smart infrastructure, commerce, and sustainable urban ecosystems in the annual project exhibition.',
    date: '2026',
    aspect: 'standard',
    featured: true
  },
  {
    id: 'gal-03',
    title: 'GPS-Monitored School Bus Transit Fleet',
    category: 'campus',
    categoryLabel: 'Campus & Infrastructure',
    imageUrl: '/assets/images/transport-bus.jpg',
    description: 'RTO-certified fleet of GPS-equipped yellow school buses providing secure transit across Durg, Bhilai, and Chandkhuri with female attendants.',
    date: '2026',
    aspect: 'standard',
    featured: true
  },
  {
    id: 'gal-04',
    title: 'Annual Cultural Stage Performances & Traditional Dance',
    category: 'cultural',
    categoryLabel: 'Cultural & Annual Events',
    imageUrl: '/assets/images/cultural-annual.jpg',
    description: 'Students showcasing classical and contemporary dance performances fostering stage confidence and teamwork.',
    date: '2026',
    aspect: 'wide',
    featured: true
  },
  {
    id: 'gal-05',
    title: 'Social Science & Heritage Craft Exhibition',
    category: 'cultural',
    categoryLabel: 'Cultural & Annual Events',
    imageUrl: '/assets/images/students/regional-culture-craft.jpg',
    description: 'Experiential social science exhibition where students construct handcrafted geographic and cultural dioramas showcasing India’s diversity.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-06',
    title: 'Outdoor Sports & Athletics Grounds',
    category: 'sports',
    categoryLabel: 'Sports, Yoga & Wellness',
    imageUrl: '/assets/images/sports-ground.jpg',
    description: 'Expansive fields for football, athletics, team sports, and daily physical education fostering endurance and camaraderie.',
    date: '2026',
    aspect: 'tall',
    featured: true
  },
  {
    id: 'gal-07',
    title: 'Investiture Ceremony & Student Council Swearing-In',
    category: 'leadership',
    categoryLabel: 'Student Leadership & Houses',
    imageUrl: '/assets/images/student-council.jpg',
    description: 'Head Boy, Head Girl, Prefects and House Captains taking oath with school leadership and faculty mentors.',
    date: '2026',
    aspect: 'standard',
    featured: true
  },
  {
    id: 'gal-08',
    title: 'Early Childhood Joyful Splash & Water Play Day',
    category: 'foundational',
    categoryLabel: 'Foundational & Early Years',
    imageUrl: '/assets/images/students/early-years-splash.jpg',
    description: 'Safe, colorful, and joyful experiential water play day designed specifically for kindergarten sensory exploration.',
    date: '2026',
    aspect: 'standard',
    featured: true
  },
  {
    id: 'gal-09',
    title: 'Interactive Smart Digital Classrooms',
    category: 'campus',
    categoryLabel: 'Campus & Infrastructure',
    imageUrl: '/assets/images/smart-classroom.jpg',
    description: 'Airy, well-ventilated classrooms equipped with multimedia visual aids for immersive conceptual learning.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-10',
    title: 'Modern High-Speed Computer Technology Lab',
    category: 'labs',
    categoryLabel: 'Laboratories & STEM',
    imageUrl: '/assets/images/lab-computer.jpg',
    description: 'Dedicated networked IT laboratory fostering computer science, digital literacy, and computational thinking from primary years.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-11',
    title: 'Patriotic Independence Day Parade & Festivities',
    category: 'cultural',
    categoryLabel: 'Cultural & Annual Events',
    imageUrl: '/assets/images/students/patriotic-independence-day.jpg',
    description: 'Flag hoisting ceremony, national anthem, and student march past celebrating national pride and unity in diversity.',
    date: '2026',
    aspect: 'tall',
    featured: false
  },
  {
    id: 'gal-12',
    title: 'Traditional Fine Arts & Visual Expression Fair',
    category: 'cultural',
    categoryLabel: 'Cultural & Annual Events',
    imageUrl: '/assets/images/students/fine-arts-traditional.jpg',
    description: 'Student paintings, rangoli, and pottery expressions cultivating artistic appreciation and fine motor skills.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-13',
    title: 'Applied Science & Renewable Energy Projects',
    category: 'labs',
    categoryLabel: 'Laboratories & STEM',
    imageUrl: '/assets/images/students/science-coffee-project.jpg',
    description: 'Junior science models demonstrating botanical extraction, chemical reactions, and sustainable environmental solutions.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-14',
    title: 'Foundational Years Festival Celebrations (Rakshabandhan)',
    category: 'foundational',
    categoryLabel: 'Foundational & Early Years',
    imageUrl: '/assets/images/students/early-years-rakhi.jpg',
    description: 'Nursery and KG scholars engaging in cultural traditions, handcrafted card making, and values of mutual respect.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-15',
    title: 'Guru Purnima Reverence & Teacher Mentorship Assembly',
    category: 'leadership',
    categoryLabel: 'Student Leadership & Houses',
    imageUrl: '/assets/images/students/guru-purnima-project.jpg',
    description: 'Special morning assembly honoring the venerable teacher-disciple tradition and values of lifelong gratitude.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-16',
    title: 'Morning Assembly & Campus Courtyard Gathering',
    category: 'campus',
    categoryLabel: 'Campus & Infrastructure',
    imageUrl: '/assets/images/assembly-courtyard.jpg',
    description: 'Daily morning assembly featuring prayer, news recitation, thought of the day, and national pledge.',
    date: '2026',
    aspect: 'wide',
    featured: true
  },
  {
    id: 'gal-17',
    title: 'Student Fraternity & Scholar Comradeship',
    category: 'leadership',
    categoryLabel: 'Student Leadership & Houses',
    imageUrl: '/assets/images/album/photo_01.jpg',
    description: 'Sun Public School scholars gathered in their official uniform representing unity and scholarly pride.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-18',
    title: 'Annual Co-Curricular & Sports Exhibition',
    category: 'sports',
    categoryLabel: 'Sports, Yoga & Wellness',
    imageUrl: '/assets/images/album/photo_02.jpg',
    description: 'Student athletes and participants during the inter-house championship track and field events.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-19',
    title: 'Experiential Classroom Learning Moments',
    category: 'campus',
    categoryLabel: 'Campus & Infrastructure',
    imageUrl: '/assets/images/album/photo_03.jpg',
    description: 'Interactive peer learning and problem-solving exercises guided by attentive subject teachers.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-20',
    title: 'Creative Model Showcase & Public Presentation',
    category: 'cultural',
    categoryLabel: 'Cultural & Annual Events',
    imageUrl: '/assets/images/album/photo_05.jpg',
    description: 'Scholars proudly demonstrating their handmade working models to visiting parents and dignitaries.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-21',
    title: 'Primary Wing Literacy & Reading Workshop',
    category: 'foundational',
    categoryLabel: 'Foundational & Early Years',
    imageUrl: '/assets/images/album/photo_06.jpg',
    description: 'Young readers developing phonics, vocabulary, and storytelling enthusiasm in our library reading corner.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-22',
    title: 'House Trophy Ceremony & Inter-House Sports Champions',
    category: 'leadership',
    categoryLabel: 'Student Leadership & Houses',
    imageUrl: '/assets/images/album/photo_07.jpg',
    description: 'Presentation of the coveted inter-house championship shield celebrating team excellence and sportsman spirit.',
    date: '2026',
    aspect: 'wide',
    featured: true
  },
  {
    id: 'gal-23',
    title: 'Practical Physics & Optics Experimentation',
    category: 'labs',
    categoryLabel: 'Laboratories & STEM',
    imageUrl: '/assets/images/album/photo_08.jpg',
    description: 'Secondary students verifying ray diagrams, focal length calculations, and electrical circuits.',
    date: '2026',
    aspect: 'standard',
    featured: false
  },
  {
    id: 'gal-24',
    title: 'Joyful Playpen Activities & Kindergarten Games',
    category: 'foundational',
    categoryLabel: 'Foundational & Early Years',
    imageUrl: '/assets/images/album/photo_09.jpg',
    description: 'Kindergarten children enjoying social interaction, gross motor skill development, and structured outdoor games.',
    date: '2026',
    aspect: 'standard',
    featured: false
  }
];

export const DEFAULT_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    text: "ADMISSIONS OPEN FOR SESSION 2026–27: NURSERY TO CLASS 12TH (CBSE ENGLISH MEDIUM)",
    active: true,
    priority: 1
  },
  {
    id: 'ann-2',
    text: "DAY BOARDING & SEPARATE RESIDENTIAL HOSTELS FOR BOYS & GIRLS WITH NUTRITIOUS MEALS",
    active: true,
    priority: 2
  },
  {
    id: 'ann-3',
    text: "SPECIAL ENGLISH TRANSITION BRIDGE PROGRAM FOR STUDENTS FROM HINDI BACKGROUNDS",
    active: true,
    priority: 3
  },
  {
    id: 'ann-4',
    text: "FREE FOUNDATION COACHING & CAREER COUNSELING FOR SENIOR SECONDARY STUDENTS (JEE / NEET)",
    active: true,
    priority: 4
  },
  {
    id: 'ann-5',
    text: "SAFE FLEET BUS TRANSPORTATION WITH TRAINED FEMALE ATTENDANTS ACROSS DURG, BHILAI & CHANDKHURI",
    active: true,
    priority: 5
  },
  {
    id: 'ann-6',
    text: "ADMISSIONS HELPLINE: 78982-11111 / 91091-86601 / 91091-86607",
    active: true,
    priority: 6
  }
];

export const DEFAULT_CIRCULAR_NOTICES: CircularNoticeItem[] = [
  {
    id: 'not-1',
    date: "Session 2026–27",
    title: "Admissions Open for Nursery through Class XII",
    category: "Admissions",
    description: "Registration forms available online and at the Chandkhuri campus admissions desk. Early enrollment scholarships active.",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    active: true,
    linkUrl: "/admissions"
  },
  {
    id: 'not-2',
    date: "Academic Year",
    title: "Complimentary Competitive Foundation Coaching",
    category: "Academics",
    description: "Integrated preparation for national competitive examinations (JEE, NEET, CUET) starting with Class XI & XII batches.",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    active: true,
    linkUrl: "/academics"
  },
  {
    id: 'not-3',
    date: "Compliance",
    title: "CBSE Mandatory Disclosure Appendix-IX Updated",
    category: "Regulatory",
    description: "All statutory safety clearances, PWD structural stability, fire safety certificates (2025 & 2026), and water sanitation certificates published.",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    active: true,
    linkUrl: "/disclosures"
  },
  {
    id: 'not-4',
    date: "Campus Life",
    title: "Inter-House Championship & Four-House Induction",
    category: "Events",
    description: "Tagore, Shivaji, Ashoka, and Raman houses announce upcoming literary debates, science exhibition, and sports league.",
    badgeColor: "bg-purple-50 text-purple-800 border-purple-200",
    active: true,
    linkUrl: "/houses"
  }
];

export const DEFAULT_INQUIRIES: InquiryLead[] = [];

export const DEFAULT_SETTINGS: SchoolSettings = {
  admissionsHelpline1: '78982-11111',
  admissionsHelpline2: '91091-86601',
  hostelHelpline: '91091-86607',
  officialEmail: SCHOOL_INFO.contacts.email,
  officeHours: 'Monday to Saturday: 8:00 AM – 4:00 PM',
  currentSession: '2026–2027',
  campusAddress: 'Lake View Road, Chandkhuri, Durg, Chhattisgarh — 491001'
};

