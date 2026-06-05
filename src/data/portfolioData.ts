export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  imageBg: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

// Project Data
export const projects: Project[] = [
  {
    id: 1,
    title: "BombFunding Crowdfunding Platform",
    description:
      "A modern crowdfunding platform designed to launch and support innovative campaigns, built with React, TypeScript, and Tailwind CSS for seamless cross-platform performance.",
    category: "Web Apps",
    tags: ["React", "TypeScript", "Tailwind CSS", "Zustand"],
    liveUrl: "#",
    githubUrl: "https://github.com/BombFunding",
    imageBg: "from-red-600 to-amber-900",
  },
  {
    id: 2,
    title: "Personal Portfolio & CV Site",
    description:
      "A premium, highly interactive portfolio and resume website featuring sleek glassmorphic themes, modular CSS structures, and fully automated deployment via GitHub Actions.",
    category: "Web App",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS v4",
      "GitHub Actions",
      "Static Export",
    ],
    liveUrl: "https://alirwxza.github.io/",
    githubUrl: "https://github.com/AliRwxza/Website",
    imageBg: "from-violet-700 to-indigo-950",
  },
  {
    id: 3,
    title: "xv6 Operating System kernel extension",
    description:
      "Added key OS kernel components including new system calls, virtual memory paging features, and CPU process scheduling policies to the xv6 OS core.",
    category: "Systems & Embedded",
    tags: [
      "C",
      "Operating Systems",
      "xv6",
      "Process Scheduling",
      "System Calls",
    ],
    liveUrl: "https://github.com/AliRwxza/os-project",
    githubUrl: "https://github.com/AliRwxza/os-project",
    imageBg: "from-amber-700 to-orange-950",
  },
  {
    id: 4,
    title: "AVR Alarm System Clock",
    description:
      "A digital alarm clock implemented in embedded C on an AVR microchip, configuring hardware timers, interrupts, and 7-segment displays.",
    category: "Systems & Embedded",
    tags: [
      "C",
      "AVR Microcontroller",
      "Embedded C",
      "Hardware Timers",
      "Alarm Interrupts",
    ],
    liveUrl: "https://github.com/AliRwxza/AVR-Digital-Clock-with-Alarm-System",
    githubUrl:
      "https://github.com/AliRwxza/AVR-Digital-Clock-with-Alarm-System",
    imageBg: "from-rose-700 to-pink-950",
  },
  {
    id: 5,
    title: "Nakheir: A Chromium Extension",
    description:
      "A privacy-focused browser extension that leverages a native C++ backend to provide advanced encryption and E2EE for Bale/Telegram web application users.",
    category: "Open Source",
    tags: ["C++", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://github.com/AliRwxza/Nakheir-Chromium-Extension",
    githubUrl: "https://github.com/AliRwxza/Nakheir-Chromium-Extension",
    imageBg: "from-red-600 to-amber-900",
  },
  {
    id: 6,
    title: "Algorithm Visualizer",
    description:
      "A simple sorting algorithm visualizer project I made to learn about React and TypeScript.",
    category: "Web Apps",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://github.com/AliRwxza/Algorithm-Visualizer",
    githubUrl: "https://github.com/AliRwxza/Algorithm-Visualizer",
    imageBg: "from-violet-700 to-indigo-950",
  },
];

// Experience Data
export const experiences: Experience[] = [
  {
    role: "Frontend Developer",
    company: "BombFunding",
    period: "2025",
    description:
      "Contributed to the development of a cross-platform crowdfunding application using React and TypeScript.",
    bullets: [
      "Collaborated with a team of 3 developers in a fast-paced startup environment",
      "Developed new features for the crowdfunding platform using React, Typescript, and Tailwind.",
    ],
  },
  {
    role: "Scrum Master",
    company: "Pecod Financial Management",
    period: "2025",
    description:
      "Facilitated agile development processes for a team of 5 developers, ensuring alignment with product vision and Scrum framework principles.",
    bullets: [
      "Facilitated Scrum ceremonies, including sprint planning, daily stand-ups, sprint reviews, and retrospectives.",
      "Conducted review and retro sessions fortnightly to ensure alignment and smooth workflow.",
    ],
  },
  {
    role: "Teaching Assistant & Academic Mentor",
    company: "University CE Department",
    period: "2022 - Now",
    description:
      "Mentored junior undergraduates in advanced programming concepts, object-oriented design, algorithms, and more.",
    bullets: [
      "Conducted grading schemes ny leading a group of TAs for class sections of 40+ students in C# and C.",
      "Designed automatic test scripts to verify edge cases and evaluate programming assignments.",
    ],
  },
];

// Education Data
export const education: Education[] = [
  {
    degree: "Bachelor of Science in CE",
    school: "Iran University of Science and Technology",
    period: "2022 - Present",
    description: "Focus on AI, Software Engineering, and Systems Programming.",
  },
  {
    degree: "High School Diploma",
    school: "Shahid Beheshti 2 (NODET)",
    period: "2019 - 2022",
    description: "Mathematics & Physics",
  },
];

// Skills Data
export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React / Next.js", level: 80 },
      { name: "TypeScript", level: 75 },
      { name: "Tailwind CSS", level: 75 },
      { name: "HTML5 / CSS3", level: 70 },
      { name: "Redux / Zustand", level: 70 },
    ],
  },
  {
    name: "Machine Learning & AI",
    skills: [
      { name: "PyTorch", level: 85 },
      { name: "Classic ML", level: 70 },
      { name: "Computer Vision / 3D SSM", level: 80 },
      { name: "Medical Image Processing", level: 78 },
      { name: "Speech & Signal Processing", level: 62 },
    ],
  },
  {
    name: "Systems & Kernel Tracing",
    skills: [
      { name: "perf", level: 80 },
      { name: "ftrace", level: 70 },
      { name: "strace", level: 70 },
      { name: "eBPF", level: 75 },
      { name: "XDP", level: 80 },
      { name: "LTTng", level: 60 },
    ],
  },
  {
    name: "Network Engineering",
    skills: [
      { name: "Wireshark", level: 75 },
      { name: "Cisco Packet Tracer", level: 75 },
      { name: "Mininet", level: 80 },
    ],
  },
  {
    name: "Tools & Methods",
    skills: [
      { name: "Git / GitHub Actions", level: 90 },
      { name: "CI / CD Pipelines", level: 80 },
      { name: "Agile / Scrum", level: 88 },
      { name: "Webpack / Vite", level: 85 },
      { name: "UI/UX Design Concepts", level: 70 },
    ],
  },
];
