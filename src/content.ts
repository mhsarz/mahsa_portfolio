/**
 * ALL SITE CONTENT LIVES HERE.
 *
 * Edit this file to update the portfolio; you should not need to touch App.tsx.
 * Rule of thumb: leave a value as an empty string ("") or an empty list ([])
 * and that piece is simply hidden on the site, so nothing unfinished shows.
 *
 * Files such as your CV and photo go in the /public folder; refer to them
 * here by file name only (e.g. "Mahsa-Barzegarsakhvidi-CV.pdf").
 */

export const profile = {
  name: "Mahsa Barzegar",
  tagline:
    "CS student & researcher exploring how people see, perceive, and interact in virtual worlds.",
  affiliation: "York University · Virtual Reality & Perception Lab",
  /** Put your photo in /public (e.g. "mahsa.jpg"). Empty = neutral placeholder. */
  photo: "mahsa.jpg",
  /** Your CV PDF in /public. Empty = CV buttons hidden. */
  cv: "Mahsa-Barzegarsakhvidi-CV.pdf",
};

export const researchInterests = {
  statement:
    "I study how people perceive and interact with virtual environments, at the intersection of human–computer interaction, virtual reality, and vision science.",
  /** One sentence on what you want to research in your master's. Empty = hidden. */
  graduateGoal: "",
};

export const about = {
  lead: "I’m a Computer Science student at York University and an Undergraduate Research Assistant in the Virtual Reality and Perception Lab.",
  paragraphs: [
    "In the lab I build and run perception experiments in virtual reality: designing stereoscopic vision tests for the Varjo XR-4, studying whether people notice visual compression in VR, and creating haptic shape-perception tasks. I enjoy the whole pipeline, from designing a study and implementing it in Unity to running participants and analyzing the data.",
    "I’m preparing for graduate study and seeking opportunities where I can contribute to rigorous, human-centered research on immersive technology.",
  ],
  interests: ["Human–Computer Interaction", "Virtual Reality", "Vision Science"],
};

export const lab = {
  name: "Virtual Reality & Perception Lab",
  institution: "York University, Toronto",
  role: "Undergraduate Research Assistant",
  /** e.g. "Sept 2025". Empty = hidden. */
  startDate: "May 2026",
  supervisor: "Dr. Robert Allison",
  url: "http://percept.eecs.yorku.ca/",
};

export type ResearchProject = {
  title: string;
  summary: string;
  /** Bullet points describing what you did. */
  contribution: string[];
  tools: string;
  /** e.g. "In progress", "Manuscript in preparation". Empty = hidden. */
  status: string;
  /** Decorative illustration. */
  art: "depth" | "compression" | "haptic" | "attention";
};

/** Your lab research projects. Projects with an empty title are hidden. */
export const researchProjects: ResearchProject[] = [
  {
    title: "Stereoscopic Vision Assessment in VR",
    summary:
      "Can computerized stereoacuity tests in a VR headset stand in for clinical tests of 3D vision?",
    contribution: [
      "Designed stereoscopic vision tests in Unity (C#) for the Varjo XR-4 headset as a VR counterpart to clinical stereoacuity testing.",
      "Validated the VR tests against clinical Randot and Titmus tests using Pearson/Spearman correlations and Bland–Altman analysis in Python.",
      "Produced analysis figures in Python and MATLAB; co-authoring the manuscript.",
    ],
    tools: "Unity, C#, Varjo XR-4, Python, MATLAB",
    status: "Manuscript for SIGGRAPH 2027",
    art: "depth",
  },
  {
    title: "Perceptual Effects of Visual Compression in VR",
    summary:
      "Do people detect compression artifacts in 2D and 3D images and videos while performing a task in VR?",
    contribution: [
      "Contributed to the design, implementation, and running of a team VR study.",
      "Optimized the study’s Unity code, improving headset frame rate by at least 10%.",
      "Ran experimental sessions with 50+ participants and managed data collection.",
    ],
    tools: "Unity, HTC Vive Pro 2",
    status: "",
    art: "compression",
  },
  {
    title: "Haptic Shape Perception",
    summary: "How well can people identify shapes by touch alone?",
    contribution: [
      "Designed interactive Unity games with a Touch haptic device in which participants identify shapes by touch alone.",
    ],
    tools: "Unity, 3D Systems Touch haptic device",
    status: "",
    art: "haptic",
  },
];

export type Publication = {
  title: string;
  /** Full author list; your name (see `authorName`) is shown in bold. Empty = hidden. */
  authors: string;
  /** e.g. "Co-author" when the author list isn't public yet. */
  role: string;
  venue: string;
  /** e.g. "Forthcoming", "In preparation". */
  status: string;
  /** DOI or paper link. Empty = hidden. */
  link: string;
};

/** How your name appears in author lists (shown in bold). */
export const authorName = "M. Barzegarsakhvidi";

/** While this list is empty, the Publications block is hidden. */
export const publications: Publication[] = [
  {
    title:
      "Frozen Vision Foundation Models with Out-of-Fold Stacking for the SHL Recognition Challenge 2026",
    authors:
      "M. E. Gooneh, B. Hemati Aghabagheri, M. Barzegarsakhvidi, A. Mazinani, B. BabaAli, and B. Marashi",
    role: "",
    venue: "UbiComp/ISWC 2026 Companion (workshop)",
    status: "Forthcoming",
    link: "https://doi.org/10.1145/3798063.3842619",
  },
  {
    title: "Can computerized stereoacuity tests predict 3D performance in virtual reality?",
    authors: "",
    role: "Co-author",
    venue: "SIGGRAPH 2027",
    status: "In preparation",
    link: "",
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
 * "Projects" section and its menu link are hidden.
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

export type Experience = {
  role: string;
  organization: string;
  location: string;
  dates: string;
  points: string[];
};

/** Industry, teaching and leadership. While empty, the section is hidden. */
export const experience: Experience[] = [
  {
    role: "VP Academics",
    organization: "Computing Students Hub, York University",
    location: "Toronto, ON",
    dates: "Jul 2025 – Present",
    points: [
      "VP Academics since May 2026; Community Engagement team Jul 2025 – May 2026.",
      "Lead workshops and peer-learning programs for York’s largest computing student organization.",
      "Teach weekly problem-solving sessions to 15+ students on data structures and algorithmic patterns.",
      "Organized a Women in Tech networking event with 40+ attendees.",
    ],
  },
  {
    role: "Internet of Things (IoT) Intern",
    organization: "NOICT",
    location: "Tehran, Iran",
    dates: "Jan 2024 – May 2024",
    points: [
      "Engineered C++ firmware for Arduino and ESP32 boards powering smart-home receiver applications.",
      "Optimized receiver libraries to improve signal reliability, cutting processing latency by 15%.",
      "Implemented low-power communication protocols from specifications, coordinating with hardware engineers.",
    ],
  },
];

export const education = {
  degree: "BSc (Hons.) in Computer Science",
  school: "York University",
  faculty: "Lassonde School of Engineering · Toronto",
  /** e.g. "April 2027". Empty = hidden. */
  expectedGraduation: "April 2028",
  /** Empty = hidden. */
  gpa: "A+ (8.80 / 9.00)",
  /** Keep only courses you have taken. Empty list = hidden. */
  coursework: [
    "Data Structures & Algorithms",
    "User Interfaces",
    "Software Design",
    "Linear Algebra",
    "Computer Vision (in progress)",
    "Human–Computer Interaction (in progress)",
  ] as string[],
};

export type Award = {
  title: string;
  source: string;
  /** Optional one-line detail, e.g. value. Empty = hidden. */
  detail: string;
  /** e.g. "2024", "Fall 2024 – Winter 2025". Empty = hidden. */
  date: string;
};

export const awards: Award[] = [
  {
    title: "Lassonde Scholarship",
    source: "Lassonde School of Engineering, York University",
    detail: "$15,000 merit-based award, renewable for up to four years",
    date: "2026",
  },
  {
    title: "Continuing Studies at York Scholarship",
    source: "York University",
    detail: "Up to $1,000, renewable for up to four years",
    date: "2026",
  },
  {
    title: "Dean’s Honour Roll",
    source: "Lassonde School of Engineering",
    detail: "",
    date: "2025 – Present",
  },
];

export const skills: { title: string; items: string[] }[] = [
  {
    title: "Research Methods",
    items: [
      "Psychophysical testing",
      "Experimental design",
      "Human-participant studies",
      "Correlation & Bland–Altman analysis",
    ],
  },
  { title: "Programming", items: ["Python", "C#", "C/C++", "MATLAB", "Java"] },
  {
    title: "XR Development",
    items: [
      "Unity",
      "XR Interaction Toolkit",
      "Stereoscopic rendering",
      "OpenXR",
      "Varjo XR-4",
      "HTC Vive Pro 2",
      "3D Systems Touch",
    ],
  },
  {
    title: "Data Analysis & Tools",
    items: ["NumPy", "Pandas", "SciPy", "Matplotlib", "Git", "Unix/Shell", "Arduino/ESP32"],
  },
];

export const contact = {
  message:
    "I’m applying to master’s programs and open to research, internship, and software roles. If our interests overlap, I’d be glad to connect.",
  /** Empty = hidden. */
  email: "mahsaawb.r@gmail.com",
  linkedin: "https://www.linkedin.com/in/mahsabarzegar",
  github: "https://github.com/mhsarz",
  scholar: "",
};
