export const PROFILE = {
  brand: "kris.",
  fullName: "chrisper mwangi wambui", // Kept for CV/resume metadata
  heroName: "chris",
  shortName: "Kris",
  role: "Full-Stack Software Developer",
  availability: "Open for Full-Stack Roles & Freelance Projects · 2027",
  location: "Nakuru, Kenya",
  timezone: "Africa/Nairobi",
  responseTime: "Usually responds within 24 hours",
  github: "https://github.com/kris4509",
  githubHandle: "kris4509",
  email: "chrispermwash@gmail.com",
  whatsapp: "254707546201",
  whatsappDisplay: "+254 707 546 201",
  linkedin: "https://www.linkedin.com/in/kris4509/",
  linkedinHandle: "in/kris4509",
  cvPath: "/resume/chrisper-mwangi-wambui-cv.pdf",
  pitch:
    "I design and ship full-stack web applications, payment-enabled APIs, and responsive dashboards using React, Python/Django, TypeScript, and MySQL.",
  aboutBio:
    "I'm a fourth-year Computer Science undergraduate at Egerton University, a recent graduate of the 3-month Web Development bootcamp at eMobilis Technology Training Institute, and a former software development attaché at Skyfalke Limited. Most of my work centers on full-stack web applications—turning everyday business and community workflows into clean, reliable, well-tested software.",
  stats: [
    { label: "Shipped Projects", value: "9" },
    { label: "Full-Stack Layers", value: "4" },
    { label: "Live Deployments", value: "5+" },
  ],
};
export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const PROJECTS = [
  {
    id: "jengajamii",
    title: "JengaJamii",
    subtitle: "Civic Accountability & Community Aid Platform",
    category: "Full-Stack",
    year: "2026",
    featured: true,
    image: "/images/projects/jengajamii.png",
    summary:
      "Bilingual (English & Kiswahili) web platform combining infrastructure issue reporting, verified community aid campaigns, interactive maps, and an AI assistant.",
    problem:
      "Communities lacked a single transparent channel to report local infrastructure issues and coordinate verified aid campaigns in both English and Kiswahili.",
    solution:
      "Engineered a React/Vite frontend connected to a Django backend with Leaflet geospatial mapping, multilingual switching, and role-safe campaign tracking.",
    highlights: [
      "Bilingual English and Kiswahili UI workflows",
      "Interactive Leaflet maps for Infrastructure Watch reporting",
      "Verified community aid campaign module with integrated AI assistant",
    ],
    stack: ["React", "Vite", "Django", "Leaflet", "Tailwind CSS"],
    liveUrl: "",
    repoUrl: "https://github.com/kris4509",
  },
  {
    id: "campusconnect",
    title: "CampusConnect",
    subtitle: "Event Ticketing with M-Pesa STK Push & QR Passes",
    category: "Full-Stack",
    year: "2026",
    featured: true,
    image: "/images/projects/campusconnect.png",
    summary:
      "Campus event discovery and ticketing app integrating Safaricom M-Pesa Daraja STK Push payments and instant QR digital passes.",
    problem:
      "Student organizers relied on manual cash lists and unverified screenshots to confirm event payments and check attendees in.",
    solution:
      "Implemented Django payment callbacks using the Safaricom M-Pesa Daraja API alongside automated QR pass generation for fast door verification.",
    highlights: [
      "Safaricom M-Pesa Daraja STK Push checkout workflow",
      "Automated QR digital ticket issuance",
      "Event discovery and organizer management dashboard",
    ],
    stack: ["Python", "Django", "M-Pesa Daraja API", "QR Code", "MySQL"],
    liveUrl: "https://campusconnect-shna.onrender.com/",
    repoUrl: "https://github.com/kris4509",
  },
  {
    id: "smartattend",
    title: "SmartAttend",
    subtitle: "Campus QR-Code Lecture Attendance System",
    category: "Full-Stack",
    year: "2026",
    featured: true,
    image: "/images/projects/smartattend.png",
    summary:
      "Campus attendance platform where students scan QR codes during lecture sessions, backed by admin/lecturer dashboards, CSV bulk imports, and Vitest test coverage.",
    problem:
      "Paper sign-in sheets slow down large lecture halls, invite proxy signing, and create heavy manual entry work for lecturers and academic admins.",
    solution:
      "Built separate admin and lecturer workspaces in React/Vite and Django with QR-code session check-ins, lecture scheduling, two-step CSV student bulk import, and dark/light theme support.",
    highlights: [
      "QR-code lecture attendance workflow tailored for campus classes",
      "Two-step CSV student bulk import verified with Vitest",
      "Dedicated admin and lecturer dashboards with theme toggle",
    ],
    stack: ["React", "Vite", "Django", "QR Code", "Tailwind CSS", "Vitest"],
    liveUrl: "",
    repoUrl: "https://github.com/kris4509",
  },
  {
    id: "botmarket",
    title: "BotMarket",
    subtitle: "Deriv XML Bot Marketplace & Digit Pulse Analyzer",
    category: "Automation & Data",
    year: "2026",
    featured: true,
    image: "/images/projects/botmarket.png",
    summary:
      "Kenyan digital marketplace for XML Deriv trading bots focused on digit strategies, supporting M-Pesa, PayPal, and Paystack checkouts alongside the free Digit Pulse analyzer.",
    problem:
      "Retail traders looking for rule-based Deriv digit bots faced scattered links, manual payment confirmations, and no paired analysis utility.",
    solution:
      "Built a storefront that brings bot discovery, multi-gateway checkout (M-Pesa, Paystack, and PayPal), and the free Digit Pulse analysis tool under one roof.",
    highlights: [
      "Multi-rail payments supporting M-Pesa, PayPal, and Paystack",
      "Catalog built specifically for XML Deriv digit-strategy bots",
      "Paired with the free Digit Pulse market analyzer utility",
    ],
    stack: ["Deriv XML Bots", "Digit Pulse", "M-Pesa", "Paystack", "PayPal", "Vercel"],
    liveUrl: "https://botmarket-ke.vercel.app/",
    repoUrl: "https://github.com/kris4509",
  },
  {
    id: "printpesa",
    title: "PrintPesa",
    subtitle: "Trading Analytics & Strategy Utility Web App",
    category: "Automation & Data",
    year: "2026",
    featured: false,
    image: "/images/projects/printpesa.png",
    summary:
      "Deployed TypeScript web application providing live market analytics views, structured strategy tooling, and risk-management calculators in the browser.",
    problem:
      "Traders relying on manual spreadsheets struggled to evaluate live signals and keep stop-loss and recovery sizing consistent during sessions.",
    solution:
      "Shipped a fast, dark-mode TypeScript interface deployed on Vercel with real-time WebSocket data handling and structured risk guardrails.",
    highlights: [
      "TypeScript frontend deployed continuously on Vercel",
      "Real-time WebSocket data handling and dark-mode layout",
      "Built-in calculators supporting strict risk-management rules",
    ],
    stack: ["TypeScript", "React", "JavaScript", "WebSockets", "Vercel"],
    liveUrl: "https://printpesa.vercel.app",
    repoUrl: "https://github.com/kris4509/printpesa",
  },
  {
    id: "workpulse",
    title: "WorkPulse",
    subtitle: "Employee Attendance & Leave Management System",
    category: "Full-Stack",
    year: "2026",
    featured: false,
    image: "", // Drop workpulse.png into public/images/projects/ when captured
    summary:
      "Employee-focused HR platform centered on smart check-in attendance tracking, leave requests, and manager approval dashboards—built separately from campus QR attendance.",
    problem:
      "Teams managing employee attendance and leave via spreadsheets and messages lacked a clear audit trail for daily check-ins, time off, and approvals.",
    solution:
      "Architected distinct employee and manager workspaces powered by React/Vite and Django with smart check-in flows, leave status tracking, and MySQL persistence.",
    highlights: [
      "Smart check-in attendance flow designed specifically for employees",
      "Separate employee and manager dashboards for leave workflows",
      "Clean relational data model supporting audit-ready reporting",
    ],
    stack: ["React", "Vite", "Python", "Django", "MySQL", "Tailwind CSS"],
    liveUrl: "",
    repoUrl: "https://github.com/kris4509",
  },
  {
    id: "smart-water",
    title: "Smart Water Pumping System",
    subtitle: "Automated Arduino Tank Monitoring & Surge Detection",
    category: "IoT & Systems",
    year: "2026",
    featured: false,
    image: "",
    summary:
      "Embedded prototype using Arduino Uno, HC-SR04 ultrasonic sensor, relay control, I2C LCD, and buzzer alerts to automate pumping between 15% and 95% tank capacity.",
    problem:
      "Unmonitored storage tanks waste water through overflows and run pumps dry when levels drop below safe thresholds.",
    solution:
      "Programmed real-time ultrasonic level sensing with hysteresis relay thresholds (15%–95%) plus outlet-surge alerting on an I2C 16x2 LCD.",
    highlights: [
      "Automated hysteresis pumping between 15% and 95% tank levels",
      "Multi-tap outlet surge detection and audible piezo warning",
      "Live status readouts via I2C 16x2 LCD and LED indicators",
    ],
    stack: ["C/C++", "Arduino Uno", "HC-SR04", "Relay Control", "I2C LCD"],
    liveUrl: "",
    repoUrl: "https://github.com/kris4509",
  },
  {
    id: "remarket",
    title: "ReMarket",
    subtitle: "Second-Hand Inventory Marketplace",
    category: "Full-Stack",
    year: "2026",
    featured: false,
    image: "",
    summary:
      "Web platform built for listing, browsing, and managing second-hand furniture and electronics inventory.",
    problem:
      "Local resellers tracked available stock across scattered chat messages with no structured catalog or status tracking.",
    solution:
      "Created a centralized catalog interface for organizing item listings, categories, and inventory updates.",
    highlights: [
      "Structured listing & inventory management workflow",
      "Fast category browsing tailored to furniture and electronics",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "REST API"],
    liveUrl: "",
    repoUrl: "https://github.com/kris4509",
  },
  {
    id: "kali-lab",
    title: "Virtual Network Security Lab",
    subtitle: "Multi-Node Kali Linux Learning Environment",
    category: "Coursework & Labs",
    year: "2026",
    featured: false,
    image: "",
    summary:
      "Isolated multi-node coursework lab built in Oracle VirtualBox (`Node1-server` & `Node2-Client`) to practice foundational networking commands and packet inspection.",
    problem:
      "Learning foundational network inspection concepts requires safe, reproducible environments isolated from live networks.",
    solution:
      "Configured networked Kali Linux virtual nodes for controlled port scanning and traffic inspection exercises.",
    highlights: [
      "Isolated two-node VirtualBox lab topology",
      "Foundational nmap and packet analysis coursework drills",
    ],
    stack: ["Kali Linux", "VirtualBox", "nmap"],
    liveUrl: "",
    repoUrl: "https://github.com/kris4509",
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: "emobilis",
    type: "Certifications",
    period: "Oct 2026 – Dec 2026",
    title: "Web Development Bootcamp (Cohort 6 — Cipher)",
    org: "eMobilis Technology Training Institute",
    location: "Kenya",
    description:
      "Completed an intensive 3-month, project-based web development bootcamp at Nairobi's TVET-accredited coding institute, sharpening practical skills across responsive frontend interfaces, backend web workflows, databases, and deployment.",
    tags: ["Full-Stack", "Bootcamp", "Completed"],
  },
  {
    id: "skyfalke",
    type: "Experience",
    period: "May 2026 – Sep 2026",
    title: "Software Development Industrial Attachment",
    org: "Skyfalke Limited",
    location: "Nairobi, Kenya",
    description:
      "Delivered a full-stack Leave and Attendance Dashboard backed by MySQL, collaborated with team lead Matekwa Ronald on delivery milestones, and earned a formal company recommendation letter.",
    tags: ["Full-Stack", "MySQL", "Internal Tools"],
  },
  {
    id: "egerton",
    type: "Education",
    period: "4th Year · Present",
    title: "BSc in Computer Science",
    org: "Egerton University",
    location: "Nakuru, Kenya",
    description:
      "Undergraduate computer science curriculum covering Data Structures & Algorithms, Web Design & Development, Object-Oriented Programming, Computer Networks, Operating Systems, Software Project Management, Compiler Design, and Senior Systems Project (COMP 493).",
    tags: ["Computer Science", "Software Engineering", "COMP 493"],
  },
  {
    id: "atf-ai",
    type: "Certifications",
    period: "2026",
    title: "ATF AI School Certificate",
    org: "African Technology Forum",
    location: "Remote",
    description:
      "Completed the ATF AI School learning phase, earning official program certification in applied AI fundamentals.",
    tags: ["Applied AI", "Certified"],
  },
  {
    id: "betechified",
    type: "Certifications",
    period: "2026",
    title: "Frontend Engineering Cohort",
    org: "BeTechified Africa",
    location: "Remote",
    description:
      "Focused frontend engineering training emphasizing responsive interfaces, component architecture, and modern browser tooling.",
    tags: ["Frontend", "UI Engineering"],
  },
];

export const SKILL_GROUPS = [
  {
    category: "Frontend",
    items: [
      { name: "React & Vite", tier: "Strong", projectCount: 5, filterCategory: "All" },
      { name: "JavaScript / TypeScript", tier: "Strong", projectCount: 5, filterCategory: "All" },
      { name: "Tailwind CSS & Bootstrap", tier: "Strong", projectCount: 4, filterCategory: "Full-Stack" },
      { name: "HTML5 & CSS3", tier: "Strong", projectCount: 6, filterCategory: "All" },
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      { name: "Python (Django / FastAPI / Flask)", tier: "Strong", projectCount: 4, filterCategory: "Full-Stack" },
      { name: "MySQL & Relational Design", tier: "Strong", projectCount: 2, filterCategory: "Full-Stack" },
      { name: "M-Pesa Daraja & Payment APIs", tier: "Proficient", projectCount: 2, filterCategory: "All" },
      { name: "REST APIs & Auth Flows", tier: "Proficient", projectCount: 4, filterCategory: "Full-Stack" },
    ],
  },
  {
    category: "Tooling & Testing",
    items: [
      { name: "Git, GitHub & Vercel", tier: "Strong", projectCount: 7, filterCategory: "All" },
      { name: "Vitest & Component Testing", tier: "Proficient", projectCount: 1, filterCategory: "Full-Stack" },
      { name: "Linux & VirtualBox Basics", tier: "Fundamentals", projectCount: 1, filterCategory: "Coursework & Labs" },
      { name: "Networking Fundamentals", tier: "Fundamentals", projectCount: 1, filterCategory: "Coursework & Labs" },
    ],
  },
  {
    category: "Automation & Embedded",
    items: [
      { name: "Deriv XML Bots & WebSockets", tier: "Proficient", projectCount: 2, filterCategory: "Automation & Data" },
      { name: "Pandas & NumPy", tier: "Working", projectCount: 1, filterCategory: "Automation & Data" },
      { name: "C/C++ & Arduino Uno", tier: "Proficient", projectCount: 1, filterCategory: "IoT & Systems" },
    ],
  },
];

export const SERVICES = [
  {
    title: "Full-Stack Web Apps",
    description:
      "End-to-end React + Django systems with responsive dark/light UIs, authentication, role-based dashboards, and structured MySQL databases.",
    icon: "Layers",
  },
  {
    title: "M-Pesa & API Integrations",
    description:
      "Safaricom Daraja STK Push checkouts, QR verification flows, webhook handling, and clean REST API connectors for Kenyan and global clients.",
    icon: "CreditCard",
  },
  {
    title: "Frontend UI & Testing",
    description:
      "Component-driven interfaces built with React, TypeScript, and Tailwind CSS, backed by practical Vitest test workflows and clean accessibility.",
    icon: "Code2",
  },
  {
    title: "Automation & Dashboards",
    description:
      "Data-driven calculators, live WebSocket dashboards, workflow scripts, and embedded monitoring prototypes built for clarity and speed.",
    icon: "Cpu",
  },
];