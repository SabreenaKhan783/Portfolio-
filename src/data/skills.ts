export interface Skill {
  name: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  tagline: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    tagline: "Interfaces that feel alive",
    skills: [
      { name: "HTML5", description: "Semantic, accessible markup foundations." },
      { name: "CSS3", description: "Advanced styling, layouts, and animations." },
      { name: "JavaScript", description: "ES6+ logic, DOM, and async patterns." },
      { name: "TypeScript", description: "Type-safe, maintainable codebases." },
      { name: "React.js", description: "Component-driven UI architecture." },
      { name: "Next.js", description: "SSR, routing, and production apps." },
      { name: "Tailwind CSS", description: "Utility-first responsive styling." },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    tagline: "APIs and services that scale",
    skills: [
      { name: "Node.js", description: "Event-driven server-side runtime." },
      { name: "Express.js", description: "REST APIs, middleware, routing." },
    ],
  },
  {
    id: "database",
    label: "Database",
    tagline: "Data modeled for real use",
    skills: [
      { name: "MongoDB", description: "NoSQL schemas, queries, and indexing." },
    ],
  },
  {
    id: "design",
    label: "Design",
    tagline: "Experiences built around people",
    skills: [
      { name: "UI/UX Design", description: "User flows, wireframes, and interfaces." },
      { name: "Responsive Design", description: "Pixel-perfect across every screen." },
    ],
  },
];

export const marqueeSkills = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js",
  "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "UI/UX Design", "Responsive Design",
];
