export type LocalizedText = { en: string; ar: string };
export type Project = {
  id: string;
  name: string;
  category: string;
  date: LocalizedText;
  stack: string[];
  description: LocalizedText;
  live?: string;
  repo?: string;
};
export type Experience = {
  id: string;
  name: string;
  date: LocalizedText;
  place: string;
  type: string;
  color: "cyan" | "green" | "amber";
  description: LocalizedText;
  stack: string[];
  impact: LocalizedText;
};

export const profile = {
  name: "Ahmed Asaad Abdel Aziz",
  email: "ahmed.as3ad48@gmail.com",
  phone: "+201019247379",
  location: "Ibrahimia, Alexandria, Egypt (UTC+2)",
  photo: "/images/Ahmed-As3ad.jpg",
  socials: [
    { label: "GitHub", href: "https://github.com/Ahmed-As3ad" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/eng-ahmed-assaad" },
  ],
};

export const skills = [
  {
    group: "frontend-core/",
    version: "v19.x",
    items: [
      "React 19",
      "Next.js 16",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5 / Modern CSS",
    ],
  },
  {
    group: "styling/",
    version: "v4.x",
    items: [
      "Tailwind CSS v4",
      "Shadcn/UI",
      "CSS",
    ],
  },
  {
    group: "state-data/",
    version: "reactive",
    items: [
      "Redux Toolkit",
      "TanStack Query",
      "Context API",
      "Axios",
      "Zod & Yup",
    ],
  },
  {
    group: "backend-ops/",
    version: "runtime",
    items: [
      "Node.js",
      "Express.js",
      "MongoDB / Mongoose",
      "Git & GitHub Actions",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "ottor",
    name: "Ottor — Professional Services Platform",
    category: "UAE MARKET",
    date: { en: "Nov 8, 2025", ar: "٨ نوفمبر ٢٠٢٥" },
    stack: ["Next.js", "Redux Toolkit", "GSAP", "TypeScript", "Bilingual RTL"],
    description: {
      en: "Engineered a comprehensive bilingual enterprise platform. Deployed Next.js with Redux Toolkit for complex client state and GSAP for micro-choreographed transitions.",
      ar: "تطوير منصة مؤسسية متكاملة ثنائية اللغة باستخدام Next.js وRedux Toolkit وGSAP.",
    },
    live: "https://ottor.ae/",
  },
  {
    id: "al-adham",
    name: "Al-Adham — Business Services Suite",
    category: "UAE ENTERPRISE",
    date: { en: "Dec 3, 2025", ar: "٣ ديسمبر ٢٠٢٥" },
    stack: ["React 18", "TypeScript", "Web Validation", "Modular CSS"],
    description: {
      en: "Architected a multi-page enterprise solution featuring reusable components and responsive typography.",
      ar: "تصميم حل مؤسسي متعدد الصفحات بمكونات قابلة لإعادة الاستخدام وواجهة متجاوبة.",
    },
    live: "https://aladham-one.vercel.app/",
  },
  {
    id: "nothom",
    name: "Nothom — Electromechanical Platform",
    category: "KSA ENTERPRISE",
    date: { en: "Jan 11, 2026", ar: "١١ يناير ٢٠٢٦" },
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Saudi Dev Ready"],
    description: {
      en: "Engineered the web portal for Saudi electromechanical contracting serving commercial towers and healthcare facilities.",
      ar: "تطوير بوابة ويب لشركة مقاولات كهروميكانيكية تخدم الأبراج والمرافق الصحية في السعودية.",
    },
    live: "https://nothom-altakeef.vercel.app/",
  },
  {
    id: "markit",
    name: "Markit — E-Commerce Engine & API",
    category: "FULL-STACK",
    date: { en: "Jul 13, 2025", ar: "١٣ يوليو ٢٠٢٥" },
    stack: [
      "Node.js / Express",
      "MongoDB",
      "React 19",
      "JWT Auth",
      "Redux State",
    ],
    description: {
      en: "Built a scalable e-commerce platform with secure authentication, inventory management, and faceted product discovery.",
      ar: "بناء منصة تجارة إلكترونية قابلة للتوسع مع مصادقة آمنة وإدارة المخزون والبحث المتقدم.",
    },
    live: "https://markit-gules.vercel.app/",
  },
];

export const experience: Experience[] = [
  {
    id: "ottor",
    name: "Ottor",
    date: { en: "Nov 8, 2025", ar: "٨ نوفمبر ٢٠٢٥" },
    place: "UAE Market",
    type: "Production",
    color: "cyan",
    description: {
      en: "Engineered a robust bilingual platform focused on low-latency performance and seamless user experience. Achieved a 90+ Lighthouse score.",
      ar: "تطوير منصة ثنائية اللغة عالية الأداء وتجربة مستخدم سلسة، مع تحقيق نتيجة Lighthouse تتجاوز 90.",
    },
    stack: ["Next.js", "TypeScript", "Redux Toolkit", "GSAP"],
    impact: { en: "+4,820 / -185 LOC", ar: "+4,820 / -185 سطر" },
  },
  {
    id: "adham",
    name: "Al-Adham",
    date: { en: "Dec 3, 2025", ar: "٣ ديسمبر ٢٠٢٥" },
    place: "Corporate Portal",
    type: "Enterprise",
    color: "green",
    description: {
      en: "Developed a comprehensive business services platform encompassing more than 15 distinct pages with reusable components.",
      ar: "تطوير منصة خدمات أعمال شاملة تضم أكثر من 15 صفحة ومكونات قابلة لإعادة الاستخدام.",
    },
    stack: ["React", "Next.js", "Atomic Design", "Redux Toolkit"],
    impact: { en: "15 views compiled", ar: "15 صفحة جاهزة" },
  },
  {
    id: "nothom",
    name: "Nothom",
    date: { en: "Jan 11, 2026", ar: "١١ يناير ٢٠٢٦" },
    place: "Saudi Arabia",
    type: "Infrastructure",
    color: "cyan",
    description: {
      en: "Delivered a specialized electromechanical services platform for high-stakes environments across Saudi Arabia.",
      ar: "إنجاز منصة متخصصة للخدمات الكهروميكانيكية للبيئات الحيوية في أنحاء السعودية.",
    },
    stack: ["Frontend Lead", "Next.js", "GSAP", "Enterprise"],
    impact: { en: "+6,200 / -320 LOC", ar: "+6,200 / -320 سطر" },
  },
  {
    id: "markit",
    name: "Markit",
    date: { en: "Jul 13, 2025", ar: "١٣ يوليو ٢٠٢٥" },
    place: "Flagship Project",
    type: "E-Commerce",
    color: "amber",
    description: {
      en: "Built a scalable high-throughput e-commerce platform with secure JWT authentication and advanced product filtering.",
      ar: "بناء منصة تجارة إلكترونية عالية السعة مع مصادقة JWT آمنة وتصفية متقدمة للمنتجات.",
    },
    stack: ["React 19", "JWT", "Tailwind", "Zustand"],
    impact: { en: "0 CVE vulnerabilities", ar: "0 ثغرات CVE" },
  },
];

export const education = [
  {
    title: "Bachelor's in Information Systems",
    org: "Egyptian Institute of Alexandria",
    period: "May 2025",
    details: "Very Good (B+ Equivalent) · High Distinction Web Architecture",
  },
  {
    title: "Full Stack Web Developer Bootcamp",
    org: "Route Academy",
    period: "2024 – 2025",
    details:
      "React.js · Node.js · System Architecture · Production code standards",
  },
];
