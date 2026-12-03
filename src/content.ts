/**
 * ALL SITE CONTENT LIVES HERE.
 *
 * Edit this file to update the portfolio; you should not need to touch App.tsx.
 * Rule of thumb: leave a value as an empty string ("") or an empty list ([])
 * and that piece is simply hidden on the site, so nothing unfinished shows.
 *
 * Files such as your CV and photo go in the /public folder; refer to them
 * here by file name only (e.g. "Mahsa-Barzegar-CV.pdf").
 */

export const profile = {
  name: "Mahsa Barzegar",
  tagline: "CS student & researcher exploring how people see, perceive, and interact in virtual worlds.",
  affiliation: "York University · Virtual Reality & Perception Lab",
  /** Put your photo in /public (e.g. "mahsa.jpg"). Empty = neutral placeholder. */
  photo: "",
  /** Put your CV PDF in /public (e.g. "Mahsa-Barzegar-CV.pdf"). Empty = CV buttons hidden. */
  cv: "",
};

export const researchInterests = {
  statement:
    "I study how people perceive and interact with virtual environments, at the intersection of human–computer interaction, virtual reality, and vision science.",
  /** One sentence on what you want to research in your master's. Empty = hidden. */
  graduateGoal: "",
};

export const about = {
  lead: "I’m a Computer Science student at York University and a Research Assistant in the Virtual Reality and Perception Lab.",
  paragraphs: [
    "My work sits at the intersection of human–computer interaction, virtual reality, and vision science. I enjoy translating questions about perception into experiments, building interactive systems, and finding meaningful patterns in data.",
    "I’m preparing for graduate study and seeking opportunities where I can contribute to rigorous, human-centered research on immersive technology.",
  ],
  interests: ["Human–Computer Interaction", "Virtual Reality", "Vision Science"],
};

export const lab = {
  name: "Virtual Reality & Perception Lab",
  institution: "York University, Toronto",
  role: "Research Assistant",
  /** e.g. "Sept 2025". Empty = hidden. */
  startDate: "May 2026",
  supervisor: "Prof. Robert Allison",
  url: "http://percept.eecs.yorku.ca/",
};

export type ResearchProject = {
  title: string;
  summary: string;
  contribution: string;
  tools: string;
  /** e.g. "In progress", "Poster presented". */
  status: string;
  /** Decorative illustration: "depth" (wireframe cubes) or "attention" (gaze rings). */
  art: "depth" | "attention";
};

/** Your lab research projects. Projects with an empty title are hidden. */
export const researchProjects: ResearchProject[] = [
  {
    title: "",
    summary: "",
    contribution: "",
    tools: "",
    status: "",
    art: "depth",
  },
  {
    title: "",
    summary: "",
    contribution: "",
    tools: "",
    status: "",
    art: "attention",
  },
];

export type Project = {
  title: string;
  /** Short label such as "VR", "HCI", "Vision", "Software". */
  category: string;
  description: string;
  tools: string[];
  /** Optional links. Empty = hidden. */
  github: string;
  demo: string;
};

/**
 * Course / personal projects. While this list is empty, the whole
 * "Selected Projects" section and its menu link are hidden.
 *
 * Example:
 * {
 *   title: "Comparing object-selection techniques in VR",
 *   category: "VR",
 *   description: "A Unity study comparing ray-casting and direct grabbing.",
 *   tools: ["Unity", "C#", "OpenXR"],
 *   github: "https://github.com/...",
 *   demo: "",
 * },
 */
export const projects: Project[] = [];

export const education = {
  degree: "BSc in Computer Science",
  school: "York University",
  faculty: "Lassonde School of Engineering · Toronto",
  /** e.g. "April 2027". Empty = hidden. */
  expectedGraduation: "April 2028",
  /** e.g. "8.80 / 9.00". Empty = hidden. */
  gpa: "8.8 / 9.0",
  /** Keep only courses you have taken. Adding codes (e.g. "EECS 4441 Human–Computer Interaction") helps reviewers. */
  coursework: [
    "Human–Computer Interaction",
    "Computer Graphics",
    "Machine Learning",
    "Computer Vision",
    "Data Structures & Algorithms",
    "Statistics",
  ],
};

export type Award = {
  title: string;
  source: string;
  /** e.g. "2024", "Fall 2024 – Winter 2025". Empty = hidden. */
  date: string;
};

export const awards: Award[] = [
  {
    title: "Lassonde Scholarship",
    source: "Lassonde School of Engineering, York University",
    date: "2026",
  },
  {
    title: "York Continuing Studies Scholarship",
    source: "York University",
    date: "2026",
  },
  {
    title: "Dean’s Honour Roll",
    source: "Lassonde School of Engineering",
    date: "2025 – present",
  },
];

/** Keep only skills you would be comfortable being asked about in an interview. */
export const skills: { title: string; items: string[] }[] = [
  { title: "Programming", items: ["Python", "C#", "JavaScript", "C++"] },
  { title: "VR & Graphics", items: ["Unity", "WebXR", "OpenGL"] },
  {
    title: "Research Methods",
    items: ["User studies", "Experiment design", "Statistics", "Eye tracking"],
  },
  { title: "Tools", items: ["Git", "Figma", "LaTeX"] },
];

export const contact = {
  message:
    "I’m applying to master’s programs and open to research, internship, and software roles. If our interests overlap, I’d be glad to connect.",
  /** Empty = hidden. */
  email: "mahsaawb.r@gmail.com",
  linkedin: "",
  github: "",
  scholar: "",
};
