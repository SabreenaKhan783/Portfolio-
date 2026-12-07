export interface Experience {
  id: number;
  company: string;
  role: string;
  duration: string;
  period: string;
  highlights: string[];
  skills: string[];
}

export const experience: Experience[] = [
  {
    id: 1,
    company: "ZETSOL Technologies",
    role: "MERN Stack Intern",
    duration: "1 Month",
    period: "Internship",
    highlights: [
      "Hands-on experience in a professional development environment",
      "Practical full-stack development exposure",
      "Strengthened technical, problem-solving, and teamwork skills",
    ],
    skills: ["MERN Stack", "Team Collaboration", "Professional Workflow"],
  },
  {
    id: 2,
    company: "Digital Elliptical",
    role: "Internship",
    duration: "1 Month",
    period: "Internship",
    highlights: [
      "Technical development exposure in a digital agency setting",
      "Practical development experience",
      "Continued growth as a full-stack developer",
    ],
    skills: ["Web Development", "Technical Skills", "Agency Environment"],
  },
];
