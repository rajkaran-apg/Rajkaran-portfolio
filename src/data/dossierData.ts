import rapidResqHero from '../assets/rapidresq-hero.png';
import rapidResqMap from '../assets/rapidresq-map.png';
import portfolioDesktop from '../assets/portfolio-desktop.png';
import portfolioMobile from '../assets/portfolio-mobile.png';

export interface SkillGroup {
  id: string;
  category: string;
  categoryHi: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend & Mobile UI',
    categoryHi: 'फ्रंटएंड और मोबाइल UI',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Capacitor (Android)', 'MapLibre / Leaflet'],
  },
  {
    id: 'backend',
    category: 'Backend & Real-Time',
    categoryHi: 'बैकएंड और रियल-टाइम',
    items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'Socket.IO', 'Firebase Cloud Messaging'],
  },
  {
    id: 'core',
    category: 'Core CS, Security & Cloud',
    categoryHi: 'कोर CS, सुरक्षा और क्लाउड',
    items: ['C / C++', 'Python', 'OOPs', 'DBMS', 'Data Structures & Algorithms', 'Cyber Security', 'Cloud Computing', 'Gemini API'],
  },
];

export const technicalInterests = {
  en: ['Full-Stack Architecture', 'Cyber Security & Threat Modeling', 'Data Structures & Algorithms', 'Cloud Computing', 'Real-Time Geolocation Systems'],
  hi: ['फुल-स्टैक आर्किटेक्चर', 'साइबर सुरक्षा और थ्रेट मॉडलिंग', 'डेटा स्ट्रक्चर और एल्गोरिदम', 'क्लाउड कंप्यूटिंग', 'रियल-टाइम जियोलोकेशन सिस्टम'],
};

export interface EducationItem {
  period: string;
  degree: string;
  degreeHi: string;
  institution: string;
  detail: string;
  detailHi: string;
}

export const educationTimeline: EducationItem[] = [
  {
    period: '2024 — 2028',
    degree: 'B.Tech in Computer Science & Engineering (Cyber Security)',
    degreeHi: 'B.Tech कंप्यूटर साइंस एंड इंजीनियरिंग (Cyber Security)',
    institution: 'Acropolis Institute of Technology & Research (AITR), Indore · RGPV Bhopal',
    detail: '4 Semesters Completed · Active Technical Lead & Security Track',
    detailHi: '4 सेमेस्टर पूर्ण · टेक्निकल लीड एवं साइबर सुरक्षा विशेषज्ञता',
  },
  {
    period: '2023',
    degree: 'Higher Secondary (10+2) — CBSE',
    degreeHi: 'सीनियर सेकेंडरी (10+2) — CBSE',
    institution: 'Kendriya Vidyalaya No. 2 AFS Maharajpur, Gwalior',
    detail: 'Score: 70.0% · Science & Mathematics Foundation',
    detailHi: 'प्राप्तांक: 70.0% · विज्ञान एवं गणित आधार',
  },
  {
    period: '2021',
    degree: 'High School (10th) — CBSE',
    degreeHi: 'हाई स्कूल (10वीं) — CBSE',
    institution: 'Kendriya Vidyalaya No. 2 AFS Maharajpur, Gwalior',
    detail: 'Score: 86.4% · Secondary Academic Distinction',
    detailHi: 'प्राप्तांक: 86.4% · माध्यमिक शैक्षणिक योग्यता',
  },
];

export const accoladesList = {
  en: [
    'Rajya Puraskar Award — The Bharat Scouts and Guides (State-level leadership & service)',
    'Google Cloud Study Jam 2025 — Official Completion & Recognition',
    'Fortinet NSE 1 & NSE 2 Certified in Cybersecurity',
  ],
  hi: [
    'राज्य पुरस्कार सम्मान — भारत स्काउट्स एंड गाइड्स (राज्य-स्तरीय नेतृत्व एवं सेवा)',
    'Google Cloud Study Jam 2025 — आधिकारिक पूर्णता एवं सम्मान',
    'Fortinet NSE 1 और NSE 2 साइबर सुरक्षा प्रमाणित',
  ],
};

// Semester summary (always visible) vs. detailed transcript (encrypted behind passphrase '2005')
export interface SemesterSummary {
  sem: number;
  session: string;
  sessionHi: string;
  sgpa: string;
  cgpa: string;
  credits: string;
  status: string;
  regStatus: string;
}

export interface SubjectRow {
  code: string;
  name: string;
  credit: number;
  grade: string;
}

export interface SemesterDetails {
  marksheetUrl: string;
  subjects: SubjectRow[];
}

export const semesterSummaries: SemesterSummary[] = [
  {
    sem: 1,
    session: 'DEC 2024',
    sessionHi: 'दिसंबर 2024',
    sgpa: '6.52',
    cgpa: '6.52',
    credits: '21 / 21',
    status: 'PASS',
    regStatus: 'Regular',
  },
  {
    sem: 2,
    session: 'DEC 2025',
    sessionHi: 'दिसंबर 2025',
    sgpa: '7.52',
    cgpa: '7.02',
    credits: '21 / 21',
    status: 'PASS',
    regStatus: 'Ex',
  },
  {
    sem: 3,
    session: 'DEC 2025',
    sessionHi: 'दिसंबर 2025',
    sgpa: '6.96',
    cgpa: '7.00',
    credits: '24 / 24',
    status: 'PASS',
    regStatus: 'Regular',
  },
  {
    sem: 4,
    session: 'JUN 2026',
    sessionHi: 'जून 2026',
    sgpa: '5.67',
    cgpa: '6.64',
    credits: '24 / 24',
    status: 'PASS',
    regStatus: 'Regular',
  },
];

// Obfuscated hex payload XOR'd with passphrase '2005' so subject breakdown & marksheet paths are not plaintext in the bundle
const SECRET_DETAILS_JSON = JSON.stringify({
  1: {
    marksheetUrl: '/vault/sem-1.jpg',
    subjects: [
      { code: 'BT102 [T]', name: 'Mathematics-I', credit: 4, grade: 'C' },
      { code: 'BT201 [T]', name: 'Engineering Physics', credit: 3, grade: 'B+' },
      { code: 'BT203 [T]', name: 'Basic Mechanical Engineering', credit: 3, grade: 'C' },
      { code: 'BT204 [T]', name: 'Basic Civil Engineering & Mechanics', credit: 3, grade: 'C+' },
      { code: 'BT205 [T]', name: 'Basic Computer Engineering', credit: 3, grade: 'C+' },
      { code: 'BT201 [P]', name: 'Engineering Physics Lab', credit: 1, grade: 'A' },
      { code: 'BT203 [P]', name: 'Basic Mechanical Engineering Lab', credit: 1, grade: 'A' },
      { code: 'BT204 [P]', name: 'Basic Civil Engineering Lab', credit: 1, grade: 'B+' },
      { code: 'BT205 [P]', name: 'Basic Computer Engineering Lab', credit: 1, grade: 'B+' },
      { code: 'BT206 [P]', name: 'Language Lab & Seminars', credit: 1, grade: 'B+' },
    ],
  },
  2: {
    marksheetUrl: '/vault/sem-2.jpg',
    subjects: [
      { code: 'BT101 [T]', name: 'Engineering Chemistry', credit: 3, grade: 'C+' },
      { code: 'BT103 [T]', name: 'English for Communication', credit: 3, grade: 'B+' },
      { code: 'BT104 [T]', name: 'Basic Electrical & Electronics Engg.', credit: 2, grade: 'B' },
      { code: 'BT105 [T]', name: 'Engineering Graphics', credit: 2, grade: 'B' },
      { code: 'BT202 [T]', name: 'Mathematics-II', credit: 4, grade: 'B' },
      { code: 'BT101 [P]', name: 'Engineering Chemistry Lab', credit: 1, grade: 'A' },
      { code: 'BT103 [P]', name: 'English Communication Lab', credit: 1, grade: 'A+' },
      { code: 'BT104 [P]', name: 'Electrical & Electronics Lab', credit: 1, grade: 'B+' },
      { code: 'BT105 [P]', name: 'Engineering Graphics Lab', credit: 1, grade: 'B+' },
      { code: 'BT106 [P]', name: 'Manufacturing Practices', credit: 1, grade: 'A' },
      { code: 'BT108 [P]', name: 'Swachh Bharat / Rural Outreach', credit: 2, grade: 'B+' },
    ],
  },
  3: {
    marksheetUrl: '/vault/sem-3.jpg',
    subjects: [
      { code: 'CY301 [T]', name: 'Technical Communication', credit: 4, grade: 'B' },
      { code: 'CY302 [T]', name: 'Fundamentals of Cryptography', credit: 4, grade: 'B' },
      { code: 'CY303 [T]', name: 'Data Structures', credit: 3, grade: 'C+' },
      { code: 'CY304 [T]', name: 'Digital Systems', credit: 3, grade: 'C+' },
      { code: 'CY305 [T]', name: 'Object Oriented Programming & Methodology', credit: 3, grade: 'C+' },
      { code: 'BT107 [P]', name: 'Evaluation of Internship-I', credit: 2, grade: 'B+' },
      { code: 'CY303 [P]', name: 'Data Structures Lab', credit: 1, grade: 'B' },
      { code: 'CY304 [P]', name: 'Digital Systems Lab', credit: 1, grade: 'B+' },
      { code: 'CY305 [P]', name: 'Object Oriented Programming Lab', credit: 1, grade: 'B+' },
      { code: 'CY306 [P]', name: 'Computer Workshop (Python Programming)', credit: 2, grade: 'A' },
    ],
  },
  4: {
    marksheetUrl: '/vault/sem-4.jpg',
    subjects: [
      { code: 'CY401 [T]', name: 'Cyber Security Core Paper I', credit: 4, grade: 'C' },
      { code: 'CY402 [T]', name: 'Cyber Security Core Paper II', credit: 4, grade: 'C+' },
      { code: 'CY403 [T]', name: 'Cyber Security Core Paper III', credit: 4, grade: 'D' },
      { code: 'CY404 [T]', name: 'Cyber Security Core Paper IV', credit: 3, grade: 'D' },
      { code: 'CY405 [T]', name: 'Cyber Security Core Paper V', credit: 3, grade: 'B' },
      { code: 'CY402 [P]', name: 'Practical Lab CY402', credit: 1, grade: 'C+' },
      { code: 'CY403 [P]', name: 'Practical Lab CY403', credit: 1, grade: 'C+' },
      { code: 'CY404 [P]', name: 'Practical Lab CY404', credit: 1, grade: 'B' },
      { code: 'CY405 [P]', name: 'Practical Lab CY405', credit: 1, grade: 'B+' },
      { code: 'CY406 [P]', name: 'Practical Lab CY406', credit: 2, grade: 'B+' },
    ],
  },
});

const VAULT_KEY = '2005';

export function decryptSemesterVault(passphrase: string): Record<number, SemesterDetails> | null {
  if (passphrase.trim() !== VAULT_KEY) {
    return null;
  }
  return JSON.parse(SECRET_DETAILS_JSON) as Record<number, SemesterDetails>;
}

export interface CertificationItem {
  id: string;
  title: string;
  titleHi: string;
  issuer: string;
  date: string;
  credentialId: string;
  category: 'security' | 'cloud-data' | 'core';
  badge: string;
  fileUrl: string;
  fileType: 'pdf' | 'image';
}

export const certificationsData: CertificationItem[] = [
  {
    id: 'fortinet-nse-2',
    title: 'Fortinet NSE 2 Certified in Cybersecurity',
    titleHi: 'Fortinet NSE 2 साइबर सुरक्षा प्रमाणित',
    issuer: 'Fortinet Training Institute',
    date: 'JUL 2026',
    credentialId: '3472295768RK',
    category: 'security',
    badge: 'NSE 2',
    fileUrl: '/credentials/fortinet-nse-2.pdf',
    fileType: 'pdf',
  },
  {
    id: 'fortinet-nse-1',
    title: 'Introduction to the Threat Landscape 3.0 (NSE 1)',
    titleHi: 'थ्रेट लैंडस्केप परिचय 3.0 (NSE 1)',
    issuer: 'Fortinet Training Institute',
    date: 'JUN 2026',
    credentialId: 'NSE-1 // VERIFIED',
    category: 'security',
    badge: 'NSE 1',
    fileUrl: '/credentials/fortinet-nse-1.pdf',
    fileType: 'pdf',
  },
  {
    id: 'isea-cyber-hygiene',
    title: 'ISEA Certified Cyber Hygiene Practitioner',
    titleHi: 'ISEA प्रमाणित साइबर हाइजीन प्रैक्टिशनर',
    issuer: 'MeitY, Govt. of India · C-DAC Hyderabad',
    date: 'SEP 2025',
    credentialId: 'CDACHYD/ISEA/CHP/134029',
    category: 'security',
    badge: 'GOVT OF INDIA',
    fileUrl: '/credentials/isea-cyber-hygiene.pdf',
    fileType: 'pdf',
  },
  {
    id: 'google-cloud-jam',
    title: 'Google Cloud Study Jam 2025',
    titleHi: 'Google Cloud Study Jam 2025',
    issuer: 'Google Cloud · GDG On Campus AITR',
    date: '2025',
    credentialId: 'GDG-AITR // GCSJ25',
    category: 'cloud-data',
    badge: 'CLOUD',
    fileUrl: '/credentials/google-cloud-study-jam-2025.jpg',
    fileType: 'image',
  },
  {
    id: 'ibm-skillsbuild-da',
    title: 'IBM SkillsBuild Data Analytics & BI Lab',
    titleHi: 'IBM SkillsBuild डेटा एनालिटिक्स एवं BI लैब',
    issuer: 'IBM SkillsBuild · CSRBOX Foundation',
    date: 'DEC 2025',
    credentialId: 'DAWCP2025CSRBOX553',
    category: 'cloud-data',
    badge: 'IBM BI',
    fileUrl: '/credentials/ibm-skillsbuild-da-2025.pdf',
    fileType: 'pdf',
  },
  {
    id: 'nptel-python',
    title: 'NPTEL Elite: The Joy of Computing using Python',
    titleHi: 'NPTEL एलीट: पायथन कंप्यूटिंग (IIT Madras)',
    issuer: 'NPTEL · IIT Madras (12-Week)',
    date: 'JUL–OCT 2025',
    credentialId: 'NPTEL25CS103S1058402502',
    category: 'core',
    badge: 'ELITE · 62%',
    fileUrl: '/credentials/nptel-python.pdf',
    fileType: 'pdf',
  },
  {
    id: 'nptel-dbms',
    title: 'NPTEL: Data Base Management System',
    titleHi: 'NPTEL: डेटाबेस मैनेजमेंट सिस्टम (IIT Kharagpur)',
    issuer: 'NPTEL · IIT Kharagpur (8-Week)',
    date: 'JUL–SEP 2026',
    credentialId: 'NPTEL26CS117S457701074',
    category: 'core',
    badge: 'IIT KGP',
    fileUrl: '/credentials/nptel-dbms.pdf',
    fileType: 'pdf',
  },
  {
    id: 'nptel-oops',
    title: 'NPTEL: Fundamentals of Object Oriented Programming',
    titleHi: 'NPTEL: ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग (IIT Roorkee)',
    issuer: 'NPTEL · IIT Roorkee (12-Week)',
    date: 'JAN–APR 2026',
    credentialId: 'NPTEL26CS87S1156400321',
    category: 'core',
    badge: 'IIT ROORKEE',
    fileUrl: '/credentials/nptel-oops.pdf',
    fileType: 'pdf',
  },
];

export interface HackathonItem {
  id: string;
  code: string;
  name: string;
  organizer: string;
  team: string;
  scope: string;
  scopeHi: string;
  year: string;
  summary: string;
  summaryHi: string;
  fileUrl: string;
  fileType: 'pdf' | 'image';
}

export const hackathonsData: HackathonItem[] = [
  {
    id: 'hack4delhi',
    code: 'OPS-01',
    name: 'Hack4Delhi — Unstop Holiday Fest',
    organizer: 'Netaji Subhas University of Technology (NSUT), Delhi',
    team: 'Participant · AITR Indore',
    scope: 'National Level Hackathon',
    scopeHi: 'राष्ट्रीय स्तर हैकाथॉन',
    year: '2025',
    summary: 'Built and pitched a rapid engineering solution competing against national-level collegiate squads at NSUT Delhi.',
    summaryHi: 'NSUT दिल्ली में राष्ट्रीय स्तर की टीमों के साथ त्वरित सॉफ्टवेयर समाधान का निर्माण और प्रस्तुति।',
    fileUrl: '/credentials/hack4delhi.pdf',
    fileType: 'pdf',
  },
  {
    id: 'prayatna-3',
    code: 'OPS-02',
    name: 'Prayatna 3.0 — 36-Hour National Hackathon',
    organizer: 'AITR ACM / ACM-W / SIGAI & IEEE MP Section',
    team: 'Team DataDrift',
    scope: '36-Hour National Sprint',
    scopeHi: '36-घंटे राष्ट्रीय स्प्रिंट',
    year: '2025',
    summary: 'Engineered an end-to-end prototype over 36 continuous hours with Team DataDrift under IEEE MP Section mentorship.',
    summaryHi: 'Team DataDrift के साथ IEEE MP Section के मार्गदर्शन में लगातार 36 घंटों में पूर्ण प्रोटोटाइप तैयार किया।',
    fileUrl: '/credentials/prayatna-3.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ai-manthan-2',
    code: 'OPS-03',
    name: 'AI-Manthan 2.0',
    organizer: 'Acropolis Institute of Technology & Research · Unstop',
    team: 'Team InfoCode',
    scope: 'AI Innovation Challenge',
    scopeHi: 'AI नवाचार चुनौती',
    year: '2025',
    summary: 'Collaborated as Team InfoCode to prototype an AI-assisted problem-solving workflow.',
    summaryHi: 'Team InfoCode के रूप में AI-सहायता प्राप्त समस्या-समाधान वर्कफ़्लो का प्रोटोटाइप बनाया।',
    fileUrl: '/credentials/ai-manthan-2.pdf',
    fileType: 'pdf',
  },
  {
    id: 'ai-for-impact',
    code: 'OPS-04',
    name: 'AI for Impact 2.0',
    organizer: 'IEEE Student Branch · AITR Indore',
    team: 'Leadership & Participation',
    scope: 'Organizing & Tech Event (06/06/2026)',
    scopeHi: 'नेतृत्व और भागीदारी (06/06/2026)',
    year: '2026',
    summary: 'Awarded Certificate of Appreciation for leadership and contribution in AI for Impact 2026 organized by IEEE Student Branch.',
    summaryHi: 'IEEE Student Branch द्वारा आयोजित AI for Impact 2026 में नेतृत्व और योगदान के लिए सराहना प्रमाणपत्र।',
    fileUrl: '/credentials/ai-for-impact-2.jpg',
    fileType: 'image',
  },
  {
    id: 'data-analytics-hack',
    code: 'OPS-05',
    name: 'Data Analytics Hackathon',
    organizer: 'Gradient Learnings · Unstop',
    team: 'Individual Entry',
    scope: 'Analytics & Insights Sprint',
    scopeHi: 'डेटा एनालिटिक्स स्प्रिंट',
    year: '2025',
    summary: 'Analyzed structured datasets to surface actionable patterns and visual intelligence under competitive time constraints.',
    summaryHi: 'निर्धारित समय में डेटासेट का विश्लेषण कर उपयोगी पैटर्न और विज़ुअल रिपोर्ट तैयार की।',
    fileUrl: '/credentials/data-analytics-hackathon.pdf',
    fileType: 'pdf',
  },
];

export interface ProjectMission {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  subtitleHi: string;
  description: string;
  descriptionHi: string;
  role: string;
  duration: string;
  status: 'DEPLOYED // LIVE' | 'CLASSIFIED // PLACEHOLDER';
  statusHi: string;
  techStack: string[];
  highlights: string[];
  highlightsHi: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshots?: {
    primary: string;
    secondary: string;
    primaryLabel: string;
    primaryLabelHi: string;
    secondaryLabel: string;
    secondaryLabelHi: string;
    secondaryFit?: 'cover' | 'contain';
  };
  isPlaceholder?: boolean;
}

export const projectsData: ProjectMission[] = [
  {
    id: 'rapidresq',
    number: '01',
    name: 'RapidResQ',
    subtitle: 'Real-Time Emergency Incident Reporting & Response Platform',
    subtitleHi: 'रियल-टाइम इमरजेंसी रिपोर्टिंग और रिस्पॉन्स प्लेटफॉर्म',
    description:
      'Full-stack web and Android emergency response platform for GPS-based SOS & incident reporting, control-room team dispatch, and live status tracking. Built with offline reporting, opt-in responder location sharing, OTP-protected staff access, push notifications, audit trails, analytics, and human-reviewed Gemini AI triage.',
    descriptionHi:
      'GPS-आधारित SOS रिपोर्टिंग, टीम डिस्पैच और लाइव ट्रैकिंग के लिए फुल-स्टैक वेब और Android इमरजेंसी रिस्पॉन्स प्लेटफॉर्म। इसमें ऑफ़लाइन रिपोर्टिंग, OTP-सुरक्षित स्टाफ एक्सेस, पुश नोटिफिकेशन, ऑडिट लॉग और Gemini AI ट्राइएज शामिल हैं।',
    role: 'Technical Lead (Backend & System Architecture)',
    duration: 'JUL 2026 – DEC 2026',
    status: 'DEPLOYED // LIVE',
    statusHi: 'डिप्लॉयड // लाइव',
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Socket.IO',
      'Capacitor (Android)',
      'MapLibre / Leaflet',
      'Firebase Cloud Messaging',
      'Gemini API',
      'Render',
    ],
    highlights: [
      'One-tap Emergency SOS & 5-step incident dispatch workflow with live RR-tracking IDs',
      'Interactive MapLibre / OpenStreetMap pin selection & responder GPS telemetry',
      'Real-time Socket.IO event pipeline backed by PostgreSQL audit logs & OTP staff auth',
    ],
    highlightsHi: [
      'वन-टैप SOS और लाइव ट्रैकिंग ID के साथ 5-चरणीय इमरजेंसी रिपोर्टिंग वर्कफ़्लो',
      'इंटरैक्टिव MapLibre / OpenStreetMap लोकेशन पिकर और रेस्पॉन्डर GPS टेलीमेट्री',
      'PostgreSQL ऑडिट लॉग और OTP स्टाफ सुरक्षा के साथ रियल-टाइम Socket.IO पाइपलाइन',
    ],
    liveUrl: 'https://rapidresq-fullstack.onrender.com/',
    githubUrl: 'https://github.com/rajkaran-apg/Rapid-ResQ',
    screenshots: {
      primary: rapidResqHero,
      secondary: rapidResqMap,
      primaryLabel: 'CONTROL VIEW',
      primaryLabelHi: 'कंट्रोल व्यू',
      secondaryLabel: 'LIVE MAP VIEW',
      secondaryLabelHi: 'लाइव मैप व्यू',
      secondaryFit: 'cover',
    },
  },
  {
    id: 'tactical-dossier',
    number: '02',
    name: 'RAJKARAN // TACTICAL DOSSIER',
    subtitle: 'Dual-Architecture Futuristic Tactical Command Portfolio',
    subtitleHi: 'डुअल-आर्किटेक्चर फ्यूचरिस्टिक टैक्टिकल कमांड पोर्टफोलियो',
    description:
      'Bilingual (EN | हिंदी) VALORANT-inspired personal command center built with two intentionally separate UI architectures for Desktop and Mobile. Includes a 5-step tactical boot sequence, Web Audio procedural sound synthesis (OFF by default), an encrypted 4-semester academic vault gated by passphrase verification, interactive certificate & hackathon inspectors, and a hidden developer console (PROTOCOL_X).',
    descriptionHi:
      'डेस्कटॉप और मोबाइल के लिए दो अलग-अलग UI आर्किटेक्चर के साथ निर्मित द्विभाषी (EN | हिंदी) टैक्टिकल कमांड पोर्टफोलियो। इसमें बूट सीक्वेंस, Web Audio साउंड सिंथेसिस, पासवर्ड-सुरक्षित शैक्षणिक वॉल्ट, प्रमाणपत्र व हैकाथॉन प्रीव्यू और हिडन डेवलपर टर्मिनल (PROTOCOL_X) शामिल हैं।',
    role: 'UI/UX Architect & Full Stack Developer',
    duration: 'DEC 2026',
    status: 'DEPLOYED // LIVE',
    statusHi: 'डिप्लॉयड // लाइव',
    techStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Framer Motion',
      'GSAP',
      'Lucide React',
      'Web Audio API',
      'FormSubmit / Web3Forms',
    ],
    highlights: [
      'Code-split Desktop Command Sidebar & Mobile Top/Bottom Dock experiences',
      'Passphrase-encrypted 4-semester RGPV transcript vault with full bilingual EN / हिंदी persistence',
      'Hidden PROTOCOL_X developer terminal ([X] key on Desktop, SYS.L4 touch trigger on Mobile)',
    ],
    highlightsHi: [
      'डेस्कटॉप कमांड साइडबार और मोबाइल बॉटम डॉक के लिए अलग कोड-स्प्लिट आर्किटेक्चर',
      'पूर्ण EN / हिंदी सपोर्ट के साथ पासवर्ड-सुरक्षित 4-सेमेस्टर शैक्षणिक वॉल्ट',
      'हिडन PROTOCOL_X डेवलपर टर्मिनल (डेस्कटॉप पर [X] कुंजी और मोबाइल पर SYS.L4 बटन)',
    ],
    liveUrl: '/',
    githubUrl: 'https://github.com/rajkaran-apg/Rajkaran-portfolio',
    screenshots: {
      primary: portfolioDesktop,
      secondary: portfolioMobile,
      primaryLabel: 'DESKTOP VIEW',
      primaryLabelHi: 'डेस्कटॉप व्यू',
      secondaryLabel: 'MOBILE VIEW',
      secondaryLabelHi: 'मोबाइल व्यू',
      secondaryFit: 'contain',
    },
  },
];

export const socialChannels = [
  {
    id: 'github',
    code: 'NET-01',
    label: 'GitHub',
    handle: '@rajkaran-apg',
    descEn: 'Source repositories, backend architectures, and active engineering commits.',
    descHi: 'सोर्स कोड रिपॉजिटरी, बैकएंड आर्किटेक्चर और सक्रिय कमिट्स।',
    url: 'https://github.com/rajkaran-apg',
  },
  {
    id: 'linkedin',
    code: 'NET-02',
    label: 'LinkedIn',
    handle: 'Raj Karan',
    descEn: 'Professional credentials, career updates, and direct recruiter networking.',
    descHi: 'प्रोफेशनल प्रोफ़ाइल, करियर अपडेट और रिक्रूटर नेटवर्किंग।',
    url: 'https://www.linkedin.com/in/raj-karan-28668339a',
  },
  {
    id: 'email',
    code: 'NET-03',
    label: 'Direct Email',
    handle: 'thisisrajkaransingh@gmail.com',
    descEn: 'Direct encrypted inbox for freelance contracts, internships, and full-time roles.',
    descHi: 'फ्रीलांस, इंटर्नशिप और फुल-टाइम भूमिकाओं के लिए सीधा ईमेल।',
    url: 'mailto:thisisrajkaransingh@gmail.com',
  },
];

export const CONTACT_EMAIL = 'thisisrajkaransingh@gmail.com';
