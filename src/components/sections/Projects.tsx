"use client";

import { useState } from "react";
import { projects } from "../../data/portfolioData";

export default function Projects() {
  const [selectedProjectCategory, setSelectedProjectCategory] = useState("All");

  const filteredProjects =
    selectedProjectCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === selectedProjectCategory,
        );

  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-12 relative border-t border-white/5 bg-slate-950/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs md:text-sm font-semibold text-accent uppercase tracking-widest mb-3">
            Portfolio
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Featured Work Showcase
          </h3>
          <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
            A curated collection of personal and course projects demonstrating
            capabilities in various fields.
          </p>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {["All", "Web Apps", "Open Source", "Systems & Embedded"].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setSelectedProjectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all ${
                  selectedProjectCategory === cat
                    ? "bg-white text-slate-950 font-bold scale-105 shadow-lg"
                    : "bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-gray-400"
                }`}
              >
                {cat}
              </button>
            ),
          )}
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
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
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
  );
}
