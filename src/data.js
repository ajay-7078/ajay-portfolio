// ─────────────────────────────────────────────────────────────
// Edit this file to update all portfolio content in one place.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Ajay Kumar",
  role: "MERN Stack Developer",
  typedRoles: [
    "Frontend Developer",
    "React.js Developer",
    "MERN Stack Developer",
    "Next.js Developer",
  ],
  tagline:
    "I build fast, responsive web apps and pixel-perfect interfaces — from React.js and Next.js frontends to full MERN stack platforms backed by clean, scalable Node.js APIs.",
  location: "Shamli, Uttar Pradesh, India",
  email: "ajayk889087@gmail.com",
  phone: "+91-7078996443",
  resumeUrl: "/Ajay-Kumar-Resume.pdf",
  socials: {
    github: "https://github.com/ajay-7078",
  },
  about: [
    "I'm a full-stack developer in my final year of BCA at Maa Shakumbhari University, currently working as a Frontend Development Intern at Softles, where I turn Figma designs into responsive, pixel-perfect interfaces and ship features every sprint.",
    "My stack centers on the MERN ecosystem — React.js and Next.js on the frontend, Node.js and Express.js on the backend, with MongoDB for data. I care about clean, maintainable code, and I've kept a 100% code review pass rate across 20+ pull requests at Softles.",
    "Outside my internship, I build full-stack projects end to end — from RESTful APIs and MongoDB data models to responsive, animated UIs — and I'm always looking to learn and take on new challenges.",
  ],
  stats: [
    { value: "1+", label: "Years Experience" },
    { value: "3+", label: "Projects Built" },
    { value: "20+", label: "PRs Reviewed" },
  ],
};

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["JavaScript (ES6+)", "HTML5", "CSS3", "React.js", "Next.js", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "Mongoose", "MongoDB Atlas"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Git & GitHub", "Postman", "Vercel", "VS Code", "Figma"],
  },
];

export const projects = [
  {
    title: "ArtTech",
    subtitle: "Full-Stack Creative Platform",
    description:
      "A full-stack creative platform merging art and technology, with a seamless, responsive UI across all devices. Built RESTful Node.js/Express.js APIs backed by MongoDB data models, dynamic content rendering, and smooth animations — plus optimized asset delivery that pushed load times down and Lighthouse performance above 90.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://arttech-5.vercel.app",
    period: "Feb 2026 — May 2026",
  },
  {
    title: "Visualytics",
    subtitle: "Interactive Data Visualization Platform",
    description:
      "A full-stack platform that lets users upload datasets and generate real-time charts. Engineered a Node.js/Express.js backend to handle dataset uploads, parsing, and processing, feeding a React.js frontend built with Chart.js for dynamic bar, line, pie, and scatter charts — deployed on Vercel with lazy loading and code splitting.",
    tech: ["React.js", "Node.js", "Express.js", "Chart.js"],
    liveUrl: "#",
    period: "Dec 2024 — Feb 2025",
  },
  {
    title: "Password Generator",
    subtitle: "Secure Client-Side Utility",
    description:
      "A secure password generator with customizable length (8–32 characters), selectable character sets, and one-click copy. Implemented cryptographically-informed randomization producing unique passwords across 10,000+ test cases, with sub-50ms generation time and 100% client-side execution — zero data transmission.",
    tech: ["React.js", "JavaScript ES6+", "CSS3"],
    liveUrl: "https://pass-genrater.vercel.app",
    period: "Jan 2025 — Feb 2025",
  },
];

export const experience = [
  {
    role: "Frontend Development Intern",
    company: "Softles",
    period: "May 2025 — Present",
    location: "Shamli, Uttar Pradesh · Remote",
    points: [
      "Improved page load performance by 30% by refactoring legacy components into reusable React.js modules, reducing bundle size and ensuring cross-browser compatibility.",
      "Delivered 4+ pixel-perfect UI features per sprint by translating Figma mockups into responsive layouts with HTML5, CSS3, and JavaScript ES6+, following Agile workflows.",
      "Reduced client-reported UI bugs by 40% by integrating REST APIs via Axios, adding loading states and error handling to all data-fetching components.",
      "Accelerated styling speed 2x by migrating WordPress theme CSS to Tailwind CSS, enabling consistent design across 15+ pages.",
      "Maintained a 100% code review pass rate across 20+ GitHub pull requests, writing clean, maintainable code aligned with team standards.",
    ],
  },
];

export const education = [
  {
    degree: "BCA — Bachelor of Computer Applications",
    institution: "Maa Shakumbhari University (MSU), Saharanpur",
    period: "2023 — 2026",
    detail: "First Division. Final-year student balancing coursework with a frontend internship and full-stack side projects.",
  },
  {
    degree: "Advance Diploma in Information Technology (ADIT)",
    institution: "Diploma Program",
    period: "",
    detail: "Diploma-level coursework in information technology fundamentals.",
  },
  {
    degree: "Intermediate (12th) — Commerce",
    institution: "Higher Secondary, Shamli, Uttar Pradesh",
    period: "",
    detail: "Passed with 77%.",
  },
  {
    degree: "High School (10th) — Mathematics",
    institution: "Secondary School, Shamli, Uttar Pradesh",
    period: "",
    detail: "Passed with 76%.",
  },
];

export const highlights = [
  "Improved React app performance by 30% through component refactors and bundle-size reduction at Softles",
  "Delivered 4+ pixel-perfect UI features every sprint, translating Figma mockups into responsive layouts",
  "Cut client-reported UI bugs by 40% by adding robust loading and error-handling states to data-fetching components",
  "Maintained a 100% code review pass rate across 20+ GitHub pull requests",
];

export const blogPosts = [
  {
    title: "Refactoring Legacy Components into Reusable React Modules",
    excerpt:
      "Notes from breaking down a large legacy codebase into small, reusable React components — how I approached splitting logic, cutting bundle size, and keeping cross-browser behavior consistent along the way.",
    date: "2026-06-12",
    tag: "React",
    readTime: "5 min read",
    url: "#",
  },
  {
    title: "Building a REST API with Node.js, Express & MongoDB",
    excerpt:
      "A practical walkthrough of structuring an Express backend with Mongoose models, from route design and validation to connecting it cleanly to a React frontend.",
    date: "2026-04-03",
    tag: "Backend",
    readTime: "7 min read",
    url: "#",
  },
  {
    title: "Migrating a Site to Tailwind CSS Without Breaking the Design",
    excerpt:
      "How migrating a component library from plain CSS to Tailwind sped up styling work and what I'd do differently — utility classes, design tokens, and keeping consistency across 15+ pages.",
    date: "2026-01-20",
    tag: "CSS",
    readTime: "4 min read",
    url: "#",
  },
];
