export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  overview: string;
  features: string[];
  stack: string[];
  image?: string;
  accent?: string;
  demoLink?: string;
  codeLink?: string;
  extraLinks?: ProjectLink[];
  demos?: ProjectLink[];
  repositories?: ProjectLink[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "OLX Auction Platform",
    subtitle: "Full-Stack MERN Application",
    category: "Full-Stack",
    description:
      "A complete auction platform with a customer-facing frontend, dedicated backend API, and a separate admin panel — structured as three coordinated applications.",
    overview:
      "The OLX Auction Platform is a full-stack project split into three repositories: a React frontend for browsing and participating in auctions, an Express + MongoDB backend powering the API, and a dedicated admin panel for platform management. It demonstrates end-to-end ownership of a multi-app system.",
    features: [
      "Customer-facing auction interface",
      "Dedicated REST API backend",
      "Separate admin management panel",
      "Multi-repository architecture",
      "Responsive deployment on Vercel",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    image: "https://image.thum.io/get/width/1200/https://olx-auction-web.vercel.app",
    accent: "from-violet-600/40 via-fuchsia-500/20 to-transparent",
    demoLink: "https://olx-auction-web.vercel.app",
    codeLink: "https://github.com/SabreenaKhan783/olx-auction-frontend",
    demos: [
      { label: "Customer App", url: "https://olx-auction-web.vercel.app" },
      { label: "Admin Panel", url: "https://olx-auction-admin.vercel.app" },
    ],
    repositories: [
      { label: "Frontend", url: "https://github.com/SabreenaKhan783/olx-auction-frontend" },
      { label: "Admin Panel", url: "https://github.com/SabreenaKhan783/olx-auction-adminpanel" },
      { label: "Backend", url: "https://github.com/SabreenaKhan783/olx-auction-backend" },
    ],
    featured: true,
  },
  {
    id: 2,
    title: "Restaurant Booking System",
    subtitle: "Full-Stack Web Application",
    category: "Full-Stack",
    description:
      "A full-stack restaurant booking and table reservation system that lets users browse restaurants, check table availability, and make reservations online.",
    overview:
      "The Restaurant Booking System connects a restaurant discovery interface with a booking engine and an owner-side management dashboard. Users browse restaurants, check real-time table availability, and reserve tables — while owners manage their listings and reservations.",
    features: [
      "Restaurant browsing and discovery",
      "Table availability checking",
      "Online reservation flow",
      "Owner management dashboard",
      "Deployed full-stack application",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
    accent: "from-cyan-500/40 via-blue-500/20 to-transparent",
    demoLink: "https://booking-owner-management-system.vercel.app",
    codeLink: "https://github.com/SabreenaKhan783/booking-owner-management-system",
    featured: true,
  },
  {
    id: 3,
    title: "Safety Lifes",
    subtitle: "Web Application",
    category: "Full-Stack",
    description:
      "A responsive safety-focused web application designed to inform users about health guidance, emergency contacts, and safe practices across home and work environments.",
    overview:
      "Safety Lifes is a full-stack web application built to make safety information accessible and easy to navigate. It combines a modern Next.js + TypeScript interface with an Express and MongoDB backend for delivering safety-related content reliably.",
    features: [
      "Responsive, mobile-first interface",
      "Health and safety guidance content",
      "Emergency contact information",
      "Safe practices across home and work environments",
      "Full-stack architecture with database persistence",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Express.js"],
    image: "https://image.thum.io/get/width/1200/https://safetylife.vercel.app",
    accent: "from-emerald-500/40 via-teal-500/20 to-transparent",
    demoLink: "https://safetylife.vercel.app/",
    codeLink: "https://github.com/SabreenaKhan783/Safety",
    featured: true,
  },
  {
    id: 4,
    title: "Food Website",
    subtitle: "Frontend Experience",
    category: "Frontend",
    description:
      "A clean, user-friendly food website built with HTML, CSS, and JavaScript, focused on layout structuring, styling, and responsiveness.",
    overview:
      "The Food Website is a frontend-focused project showcasing core web development fundamentals — semantic layout structuring, thoughtful styling, and fully responsive behavior across devices.",
    features: [
      "Semantic HTML layout structuring",
      "Custom CSS styling and responsive design",
      "Vanilla JavaScript interactivity",
      "User-friendly browsing experience",
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
    image: "https://image.thum.io/get/width/1200/https://sabreena-khan.github.io/Food-Website/",
    accent: "from-amber-500/40 via-orange-500/20 to-transparent",
    demoLink: "https://sabreena-khan.github.io/Food-Website/",
    codeLink: "https://sabreena-khan.github.io/Food-Website/",
  },
  {
    id: 5,
    title: "Interactive Quiz App",
    subtitle: "Quiz Master Pro",
    category: "Frontend",
    description:
      "A high-performance assessment platform with real-time score tracking, category filtering, and dynamic difficulty scaling.",
    overview:
      "Quiz Master Pro is an interactive quiz application built with React that delivers a smooth assessment experience with instant feedback and score tracking.",
    features: [
      "Real-time score tracking",
      "Category-based question filtering",
      "Dynamic difficulty scaling",
      "Responsive quiz interface",
    ],
    stack: ["React", "Tailwind CSS"],
    image: "https://image.thum.io/get/width/1200/https://sabreenakhanquizapp.netlify.app/",
    accent: "from-pink-500/40 via-rose-500/20 to-transparent",
    demoLink: "https://sabreenakhanquizapp.netlify.app/",
    codeLink: "https://github.com/SabreenaKhan783/Quiz-App",
  },
];
