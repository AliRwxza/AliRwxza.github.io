import { experiences, education } from "../../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 md:px-12 relative border-t border-white/5 bg-slate-950/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs md:text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Journey
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Work History &amp; Education
          </h3>
          <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
            A comprehensive overview of my professional timeline and
            educational milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Work History Timeline */}
          <div className="lg:col-span-7">
            <h4 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Professional Experience
            </h4>
            <div className="space-y-8 relative before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-0.5 before:bg-white/5">
              {experiences.map((exp, i) => (
                <div
                  key={i}
                  className="group relative pl-10 flex flex-col gap-2"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[9px] top-1.5 w-[18px] h-[18px] rounded-full border-2 border-primary bg-slate-950 group-hover:bg-primary transition-all duration-300 shadow-md shadow-primary/20" />

                  <div className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                      <div>
                        <h5 className="font-bold text-white text-lg group-hover:text-primary-light transition-colors">
                          {exp.role}
                        </h5>
                        <p className="text-sm text-gray-400 font-medium">
                          {exp.company}
                        </p>
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-primary bg-primary/10 border border-primary/25 self-start sm:self-center">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {exp.description}
                    </p>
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
              <svg
                className="w-5 h-5 text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                />
              </svg>
              Education
            </h4>
            <div className="space-y-8 relative before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-0.5 before:bg-white/5">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="group relative pl-10 flex flex-col gap-2"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[9px] top-1.5 w-[18px] h-[18px] rounded-full border-2 border-secondary bg-slate-950 group-hover:bg-secondary transition-all duration-300 shadow-md shadow-secondary/20" />

                  <div className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                      <div>
                        <h5 className="font-bold text-white text-md group-hover:text-secondary-light transition-colors">
                          {edu.degree}
                        </h5>
                        <p className="text-sm text-gray-400 font-medium">
                          {edu.school}
                        </p>
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-secondary bg-secondary/10 border border-secondary/25 self-start sm:self-center">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
