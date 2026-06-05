"use client";

import { useState } from "react";
import { skillCategories } from "../../data/portfolioData";

export default function Skills() {
  const [activeSkillCategory, setActiveSkillCategory] = useState("Frontend");

  return (
    <section
      id="skills"
      className="py-24 px-6 md:px-12 relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs md:text-sm font-semibold text-secondary uppercase tracking-widest mb-3">
            Capabilities
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Technical Skillset
          </h3>
          <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
            Interactive categorization of skills that I deploy daily in
            real-world environments.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-12">
          {skillCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveSkillCategory(category.name)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeSkillCategory === category.name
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
                  <span className="text-xs font-semibold text-gray-500">
                    {skill.level}%
                  </span>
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
  );
}
