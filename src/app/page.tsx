"use client";

import { useState } from "react";

// Project Data
const projects = [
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
    category: "Open Source",
    tags: ["Next.js", "TypeScript", "Tailwind CSS v4", "GitHub Actions", "Static Export"],
    liveUrl: "https://github.com/AliRwxza/Website",
    githubUrl: "https://github.com/AliRwxza/Website",
    imageBg: "from-violet-700 to-indigo-950",
  },
  {
    id: 3,
    title: "xv6 Operating System kernel extension",
    description:
      "Added key OS kernel components including new system calls, virtual memory paging features, and CPU process scheduling policies to the xv6 OS core.",
    category: "Systems & Embedded",
    tags: ["C", "Operating Systems", "xv6", "Process Scheduling", "System Calls"],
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
    tags: ["C", "AVR Microcontroller", "Embedded C", "Hardware Timers", "Alarm Interrupts"],
    liveUrl: "https://github.com/AliRwxza/AVR-Digital-Clock-with-Alarm-System",
    githubUrl: "https://github.com/AliRwxza/AVR-Digital-Clock-with-Alarm-System",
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
const experiences = [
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
const education = [
  {
    degree: "Bachelor of Science in CE",
    school: "Iran University of Science and Technology",
    period: "2022 - Present",
    description: "Focus on AI, Software Engineering, and Systems Programming.",
  },
];

// Skills Data
const skillCategories = [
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

export default function Home() {
  const [activeSkillCategory, setActiveSkillCategory] = useState("Frontend");
  const [selectedProjectCategory, setSelectedProjectCategory] = useState("All");
  const [contactState, setContactState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactState("submitting");

    // Simulate API request delay
    setTimeout(() => {
      if (formData.email.trim() && formData.message.trim()) {
        setContactState("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setContactState("error");
      }
    }, 1500);
  };

  const filteredProjects =
    selectedProjectCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedProjectCategory);

  return (
    <div className="relative min-h-screen bg-slate-950 text-gray-100 overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-secondary/15 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-20 left-1/3 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] animate-pulse-slow pointer-events-none" />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-400 text-xs font-semibold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Available for New Opportunities
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight md:leading-none">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-glow">
                Alireza
              </span>
              <br />
              <span className="text-2xl md:text-4xl text-gray-400 mt-2 block font-bold">
                Developing Robust Systems &amp; Machine Learning Models
              </span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
              I am a Software Engineering student specializing in modern frontend architectures,
              and machine learning. I spend my free time gaming or working
              on fun side projects.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-4">
              <a
                href="#projects"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-center shadow-lg shadow-primary/20 hover:scale-[1.02] hover:brightness-110 active:scale-95 transition-all"
              >
                View My Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold text-center hover:border-white/20 active:scale-95 transition-all"
              >
                Get In Touch
              </a>
            </div>
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 md:gap-12 border-t border-white/5 pt-8 w-full mt-6">
              <div>
                <p className="text-3xl md:text-4xl font-extrabold text-white">2+</p>
                <p className="text-xs md:text-sm text-gray-500 font-medium uppercase tracking-wider">
                  Years Exp
                </p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-extrabold text-white">5+</p>
                <p className="text-xs md:text-sm text-gray-500 font-medium uppercase tracking-wider">
                  Projects Completed
                </p>
              </div>
            </div>
          </div>

          {/* Hero Decorative Card */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-md aspect-square rounded-3xl p-6 glass-panel border border-white/5 shadow-2xl animate-float">
              {/* Graphic element representing coding */}
              <div className="w-full h-full rounded-2xl bg-slate-950/80 p-5 font-mono text-xs text-gray-400 overflow-hidden relative flex flex-col justify-between border border-white/5">
                <div className="flex items-center gap-1.5 border-b border-white/5 pb-3">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-[10px] text-gray-600 ml-2">alireza-portfolio.ts</span>
                </div>
                <div className="flex-1 py-4 flex flex-col gap-2 overflow-y-auto">
                  <p className="text-violet-400"><span className="text-pink-400">const</span> developer = &#123;</p>
                  <p className="pl-4"><span className="text-cyan-400">name</span>: <span className="text-amber-300">&quot;Alireza&quot;</span>,</p>
                  <p className="pl-4"><span className="text-cyan-400">role</span>: <span className="text-amber-300">&quot;Computer Engineering Student&quot;</span>,</p>
                  <p className="pl-4"><span className="text-cyan-400">specialties</span>: [</p>
                  <p className="pl-8 text-amber-300">&quot;Next.js&quot;, &quot;TypeScript&quot;, &quot;Tailwind&quot;, &quot;C-Family&quot;, &quot;Machine Learning&quot;</p>
                  <p className="pl-4">],</p>
                  <p className="pl-4"><span className="text-cyan-400">passion</span>: <span className="text-emerald-400">&quot;Developing fun and useful projects&quot;</span></p>
                  <p className="text-violet-400">&#125;;</p>
                  <p className="mt-2 text-gray-600">// Press tab to see active details</p>
                </div>
                <div className="border-t border-white/5 pt-3 flex items-center justify-between text-[10px] text-gray-600">
                  <span>UTF-8</span>
                  <span>TypeScript 5.0</span>
                </div>
              </div>
              {/* Outer decorative accents */}
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-secondary/20 rounded-full blur-xl pointer-events-none" />
              <div className="absolute -top-4 -left-4 w-28 h-28 bg-primary/20 rounded-full blur-xl pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="py-24 px-6 md:px-12 relative border-t border-white/5 bg-slate-950/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs md:text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              Journey
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">
              Work History &amp; Education
            </h3>
            <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
              A comprehensive overview of my professional timeline and educational milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Work History Timeline */}
            <div className="lg:col-span-7">
              <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Professional Experience
              </h4>
              <div className="space-y-8 relative before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-0.5 before:bg-white/5">
                {experiences.map((exp, i) => (
                  <div key={i} className="group relative pl-10 flex flex-col gap-2">
                    {/* Timeline dot */}
                    <div className="absolute left-[9px] top-1.5 w-[18px] h-[18px] rounded-full border-2 border-primary bg-slate-950 group-hover:bg-primary transition-all duration-300 shadow-md shadow-primary/20" />

                    <div className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                        <div>
                          <h5 className="font-bold text-white text-lg group-hover:text-primary-light transition-colors">
                            {exp.role}
                          </h5>
                          <p className="text-sm text-gray-400 font-medium">{exp.company}</p>
                        </div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-primary bg-primary/10 border border-primary/25 self-start sm:self-center">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">{exp.description}</p>
                      <ul className="list-disc pl-5 text-xs text-gray-500 space-y-1.5">
                        {exp.bullets.map((bullet, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Timeline */}
            <div className="lg:col-span-5">
              <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
                Education
              </h4>
              <div className="space-y-8 relative before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-0.5 before:bg-white/5">
                {education.map((edu, i) => (
                  <div key={i} className="group relative pl-10 flex flex-col gap-2">
                    {/* Timeline dot */}
                    <div className="absolute left-[9px] top-1.5 w-[18px] h-[18px] rounded-full border-2 border-secondary bg-slate-950 group-hover:bg-secondary transition-all duration-300 shadow-md shadow-secondary/20" />

                    <div className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                        <div>
                          <h5 className="font-bold text-white text-md group-hover:text-secondary-light transition-colors">
                            {edu.degree}
                          </h5>
                          <p className="text-sm text-gray-400 font-medium">{edu.school}</p>
                        </div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-secondary bg-secondary/10 border border-secondary/25 self-start sm:self-center">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">{edu.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 md:px-12 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs md:text-sm font-semibold text-secondary uppercase tracking-widest mb-3">
              Capabilities
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">
              Technical Skillset
            </h3>
            <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
              Interactive categorization of skills that I deploy daily in real-world environments.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center justify-center gap-3 md:gap-4 mb-12">
            {skillCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveSkillCategory(category.name)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${activeSkillCategory === category.name
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-md shadow-primary/20 scale-105"
                  : "bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-gray-400"
                  }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories
              .find((cat) => cat.name === activeSkillCategory)
              ?.skills.map((skill, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl glass-panel flex flex-col gap-4 group hover:border-white/10 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white group-hover:text-secondary-light transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">{skill.level}%</span>
                  </div>
                  {/* Progress bar container */}
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/[0.03]">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 md:px-12 relative border-t border-white/5 bg-slate-950/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs md:text-sm font-semibold text-accent uppercase tracking-widest mb-3">
              Portfolio
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">
              Featured Work Showcase
            </h3>
            <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
              A curated collection of personal and course projects demonstrating capabilities in various fields.
            </p>
          </div>

          {/* Project Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {["All", "Web Apps", "Open Source", "Systems & Embedded"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedProjectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all ${selectedProjectCategory === cat
                  ? "bg-white text-slate-950 font-bold scale-105 shadow-lg"
                  : "bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-gray-400"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-3xl overflow-hidden glass-panel border border-white/5 flex flex-col justify-between hover:border-white/10 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5"
              >
                {/* Visual Thumbnail Placeholder with gradient */}
                <div
                  className={`w-full aspect-[16/9] bg-gradient-to-tr ${project.imageBg} relative p-8 flex items-center justify-center overflow-hidden`}
                >
                  {/* Subtle graphical shape */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                  <div className="w-24 h-24 rounded-2xl bg-slate-950/80 flex items-center justify-center text-white border border-white/10 shadow-lg text-4xl font-bold tracking-tight shadow-slate-950/50 group-hover:scale-110 transition-transform duration-500">
                    {project.title.substring(0, 1)}
                  </div>

                  {/* Actions overlay */}
                  <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-full bg-white/10 text-white border border-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all"
                      aria-label="Source Code"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                    </a>
                    <a
                      href={project.liveUrl}
                      className="px-5 py-3.5 rounded-full bg-white text-slate-950 font-bold hover:scale-105 active:scale-95 transition-all text-sm"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 md:p-8 flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {project.category}
                    </span>
                    <h4 className="text-xl font-bold text-white group-hover:text-primary-light transition-colors">
                      {project.title}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-[10px] font-bold text-gray-400 bg-white/5 border border-white/[0.03]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact details */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div>
                <h2 className="text-xs md:text-sm font-semibold text-primary uppercase tracking-widest mb-3">
                  Connect
                </h2>
                <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                  Let&apos;s Build Something Great Together
                </h3>
                <p className="text-sm text-gray-400 mt-3 leading-relaxed max-w-sm">
                  Have an exciting project idea, a position to fill, or just want to chat engineering?
                  Drop me a line!
                </p>
              </div>

              <div className="space-y-6">
                <a
                  href="mailto:alireza.rahimi1328@gmail.com"
                  className="flex items-center gap-4 p-5 rounded-2xl glass-panel glass-panel-hover border border-white/5"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-light">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Email Address
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5">alireza.rahimi1328@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-5 rounded-2xl glass-panel border border-white/5">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary-light">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Location
                    </p>
                    <p className="text-sm font-bold text-white mt-0.5">Tehran, Tehran (Remote)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="p-8 md:p-10 rounded-3xl glass-panel border border-white/5 flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-5 py-3.5 rounded-xl bg-slate-900 border border-white/5 focus:border-primary focus:outline-none text-white text-sm transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full px-5 py-3.5 rounded-xl bg-slate-900 border border-white/5 focus:border-primary focus:outline-none text-white text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full px-5 py-3.5 rounded-xl bg-slate-900 border border-white/5 focus:border-primary focus:outline-none text-white text-sm transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    className="w-full px-5 py-3.5 rounded-xl bg-slate-900 border border-white/5 focus:border-primary focus:outline-none text-white text-sm transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactState === "submitting"}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-center hover:brightness-110 active:scale-98 transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {contactState === "submitting" ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : contactState === "success" ? (
                    "Message Sent Successfully!"
                  ) : contactState === "error" ? (
                    "Error! Try Again"
                  ) : (
                    "Send Message"
                  )}
                </button>

                {/* Form state visual alerts */}
                {contactState === "success" && (
                  <p className="text-xs font-semibold text-emerald-400 text-center animate-fade-in-up">
                    Thank you! Your message has been sent successfully. I will get back to you shortly.
                  </p>
                )}
                {contactState === "error" && (
                  <p className="text-xs font-semibold text-rose-400 text-center animate-fade-in-up">
                    There was an issue sending your message. Please verify fields and try again.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
