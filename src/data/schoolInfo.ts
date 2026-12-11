export interface SchoolHouse {
  name: string;
  hero: string;
  theme: string;
  color: string;
  borderClass: string;
  bgClass: string;
  textClass: string;
  badgeClass: string;
  description: string;
  attributes: string[];
}

export interface SchoolInfo {
  name: string;
  tagline: string;
  motto: {
    english: string;
    transliteration: string;
  };
  established: number;
  affiliation: {
    board: string;
    number: string;
    schoolCode: string;
    authority: string;
    status: string;
  };
  society: {
    name: string;
    registrationNo: string;
    location: string;
  };
  leadership: {
    patron: string;
    chairman: string;
    chairmanPhone: string;
    director: string;
    principal: string;
    principalQualification?: string;
    principalPhone: string;
    coordinator?: string;
  };
  location: {
    address: string;
    locality: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    khasraNo: string;
    landAreaSqMtr: number;
    landAreaAcres: string;
    googleMapsQuery: string;
  };
  infrastructure: {
    buildingType: string;
    classroomsCount: number;
    classroomSizeSqMtr: number;
    laboratoriesCount: number;
    labAvgSizeSqMtr: number;
    internet: boolean;
    washroomsGirls: number;
    washroomsBoys: number;
  };
  contacts: {
    helplines: string[];
    primaryPhone: string;
    phone1: string;
    phone2: string;
    email: string;
    cbseEmail?: string;
    generalEmail?: string;
    website: string;
    officeHours: string;
  };
  session: string;
  classesOffered: string;
  medium: string;
  model: string;
  vision: string;
  mission: string[];
  coreValues: {
    name: string;
    definition: string;
  }[];
  houses: SchoolHouse[];
  facilities: string[];
  institutionalHighlights: string[];
}

export const SCHOOL_INFO: SchoolInfo = {
  name: "SUN PUBLIC SCHOOL",
  tagline: "Nurturing Character, Intellect & Lifelong Purpose",
  motto: {
    transliteration: "Vidya Jeevanam Jyoti",
    english: "Knowledge is the Light of Life",
  },
  established: 2011,
  affiliation: {
    board: "Central Board of Secondary Education (CBSE), New Delhi",
    number: "3330215",
    schoolCode: "15250",
    authority: "Affiliated to CBSE, New Delhi (Senior Secondary Level)",
    status: "Extension of General Affiliation Active (2025–2030 Cycle)",
  },
  society: {
    name: "Holistic Foundation, Bhilai",
    registrationNo: "13053 (Dt. 25.08.2007)",
    location: "Bhilai, Chhattisgarh",
  },
  leadership: {
    patron: "Mr. Sushil Chandrakar",
    chairman: "Mr. Jay Chandrakar",
    chairmanPhone: "78982-11111",
    director: "Mr. H.S. Verma",
    principal: "Mrs. Farhina Qazi",
    principalQualification: "M.A., M.Ed.",
    principalPhone: "93006-31344",
    coordinator: "Mrs. Rachana Soni",
  },
  location: {
    address: "Lake View Road",
    locality: "Chandkhuri",
    city: "Durg",
    district: "Durg",
    state: "Chhattisgarh",
    pincode: "491001",
    khasraNo: "Khasra No. 1268, 1276 ka tukda",
    landAreaSqMtr: 9930,
    landAreaAcres: "2.45 Acres",
    googleMapsQuery: "SUN+PUBLIC+SCHOOL+Chandkhuri+Durg",
  },
  infrastructure: {
    buildingType: "G+3 Multi-Story Institutional Block",
    classroomsCount: 18,
    classroomSizeSqMtr: 50,
    laboratoriesCount: 6,
    labAvgSizeSqMtr: 84,
    internet: true,
    washroomsGirls: 8,
    washroomsBoys: 8,
  },
  contacts: {
    helplines: ["78982-11111", "91091-86601", "91091-86607", "+91 7247271212"],
    primaryPhone: "78982-11111",
    phone1: "78982-11111",
    phone2: "91091-86601",
    email: "cbsesps@gmail.com",
    cbseEmail: "cbsesps@gmail.com",
    generalEmail: "contact@sunschool.co.in",
    website: "www.sunschool.co.in",
    officeHours: "Monday to Saturday: 8:00 AM – 3:30 PM",
  },
  session: "2026–27",
  classesOffered: "Nursery to 12th CBSE (Science & Commerce Streams)",
  medium: "English Medium (with structured transitional bridge for Hindi-medium learners)",
  model: "Day Boarding & Residential (Separate Hostels for Boys & Girls)",
  vision:
    "To emerge as a center of excellence for holistic education, shaping self-reliant, patriotic, and globally competent citizens who uphold the spirit of service and lead with integrity in all spheres of life.",
  mission: [
    "To provide a rigorous academic environment complemented by strong values and character-building.",
    "To create a nurturing ecosystem where students are empowered to explore their potential through academics, co-curriculars, and life skills.",
    "To instill in every learner the ideals of discipline, service, leadership, and resilience, preparing them for success in a dynamic world.",
    "To extend the impact of education beyond city boundaries through our day boarding and residential infrastructure.",
    "To leverage our legacy in education to bridge school learning with meaningful future readiness and competitive success.",
  ],
  coreValues: [
    {
      name: "Excellence",
      definition: "Striving for the highest standards in academics, personal conduct, and ethical responsibility.",
    },
    {
      name: "Humility",
      definition: "Learning with grace, growing with gratitude, and respecting diversity of thought.",
    },
    {
      name: "Service",
      definition: "Nurturing an abiding sense of responsibility towards the nation and the local community.",
    },
    {
      name: "Curiosity",
      definition: "Encouraging fearless questioning, scientific inquiry, innovation, and lifelong learning.",
    },
  ],
  houses: [
    {
      name: "House of Tagore",
      hero: "Gurudev Rabindranath Tagore",
      theme: "Creativity, Cultural Excellence & Global Empathy",
      color: "#d97706",
      borderClass: "border-amber-400/40 hover:border-amber-500",
      bgClass: "bg-amber-500/10",
      textClass: "text-amber-700",
      badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
      description:
        "Nurtures artistic expression, philosophical reflection, global thinking, and deep empathy. A home for the thinkers, dreamers, and cultural changemakers of tomorrow.",
      attributes: ["Artistic Expression", "Global Thinking", "Cultural Harmony", "Poetic Reflection"],
    },
    {
      name: "House of Shivaji",
      hero: "Chhatrapati Shivaji Maharaj",
      theme: "Valor, Strategic Brilliance & Resilience",
      color: "#ea580c",
      borderClass: "border-orange-500/40 hover:border-orange-600",
      bgClass: "bg-orange-500/10",
      textClass: "text-orange-700",
      badgeClass: "bg-orange-100 text-orange-950 border-orange-300",
      description:
        "Fosters courage, leadership, national pride, and strategic discipline. Students learn to stand firm in adversity, lead with wisdom, and serve with unwavering honor.",
      attributes: ["Courage Under Pressure", "Strategic Leadership", "National Pride", "Unyielding Honor"],
    },
    {
      name: "House of Ashoka",
      hero: "Emperor Ashoka the Great",
      theme: "Conscious Leadership, Peace & Compassion",
      color: "#059669",
      borderClass: "border-emerald-500/40 hover:border-emerald-600",
      bgClass: "bg-emerald-500/10",
      textClass: "text-emerald-700",
      badgeClass: "bg-emerald-100 text-emerald-950 border-emerald-300",
      description:
        "Reflects the journey from ambition to mindful leadership. Inspires students to balance strength with compassion, authority with responsibility, and might with justice.",
      attributes: ["Mindful Leadership", "Compassionate Justice", "Universal Peace", "Humble Authority"],
    },
    {
      name: "House of C.V. Raman",
      hero: "Sir C.V. Raman (Nobel Laureate)",
      theme: "Scientific Spirit, Inquiry & Innovation",
      color: "#2563eb",
      borderClass: "border-blue-500/40 hover:border-blue-600",
      bgClass: "bg-blue-500/10",
      textClass: "text-blue-700",
      badgeClass: "bg-blue-100 text-blue-950 border-blue-300",
      description:
        "Champions intellectual rigor, empirical problem-solving, and scientific discovery. Inspires students to look beyond textbooks and question the unknown through logic and reason.",
      attributes: ["Scientific Inquisitiveness", "Empirical Discovery", "Logical Reasoning", "Nobel Spirit"],
    },
  ],
  facilities: [
    "Co-curricular & Activity Based Learning",
    "High-Tech Computer, Maths & Science Laboratories (6 Labs avg. 84 sq.m)",
    "Smart Audio-Visual Classrooms with High-Speed Internet",
    "Educational Excursions to Science Centers & Historic Sites",
    "Comprehensive Medical Facilities & Health Monitoring with Weekly Doctor Check-ups",
    "Eco-Friendly 9,930 sq.m G+3 Campus with Hygienic Infrastructure",
    "Personality Development & Moral Value Curriculum",
    "Sports Grounds, Daily Morning Yoga & GPS-Monitored Bus Fleet",
    "24x7 CCTV Security Surveillance Across All Wings & Perimeters",
    "Experienced & Qualified CBSE Faculty",
    "Free Foundation Coaching for Competitive Examinations (Classes 9–12)",
    "Separate Secure Hostels for Girls & Boys with Nutritious Balanced Meals",
    "Rich Multilingual Library (Hindi & English Biographies and Periodicals)",
    "Arts, Craft, Music, Dance & Model Making",
  ],
  institutionalHighlights: [
    "Rigorous, quality-driven education led by experienced and certified CBSE educators.",
    "Specialized English language bridge immersion ensuring effortless bilingual transition for all learners.",
    "Comprehensive and continuous evaluation (CCE) framework fostering deep mastery rather than rote testing.",
    "Joyful, encouraging academic climate where students discover concepts through self-initiative.",
    "Personalized student counseling and complimentary daily remedial doubt-clearing sessions.",
    "18 audio-visual smart classrooms equipped with interactive multimedia learning technology.",
    "6 advanced high-tech laboratories (Physics, Chemistry, Biology, Mathematics & Computer Science).",
    "Richly resourced library featuring national periodicals, reference literature, and inspiring biographies.",
    "Fearless inquiry and dialogue sessions designed to nurture confident analytical articulation.",
    "Safe, GPS-monitored school bus transit network with trained female attendants and vetted drivers.",
    "Separate, secure residential hostels for boys and girls with freshly prepared nutritious dining.",
    "Holistic physical education encompassing sports grounds, daily morning yoga, dance, and fine arts.",
    "Active parent-teacher collaboration through regular structured PTMs and teacher home visit outreach.",
    "Complimentary competitive exam foundation coaching for senior secondary science and commerce streams.",
    "Enriching educational excursions to national science centers, museums, and historical landmarks.",
    "Hygienic campus infrastructure with RO water coolers, 24x7 CCTV coverage, and on-site infirmary.",
  ],
};
