export default function Hero() {
  return (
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
            I am a Software Engineering student specializing in modern
            frontend architectures, and machine learning. I spend my free time
            gaming or working on fun side projects.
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
              <p className="text-3xl md:text-4xl font-extrabold text-white">
                2+
              </p>
              <p className="text-xs md:text-sm text-gray-500 font-medium uppercase tracking-wider">
                Years Exp
              </p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-white">
                10+
              </p>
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
                <span className="text-[10px] text-gray-600 ml-2">
                  alireza-portfolio.ts
                </span>
              </div>
              <div className="flex-1 py-4 flex flex-col gap-2 overflow-y-auto">
                <p className="text-violet-400">
                  <span className="text-pink-400">const</span> developer =
                  &#123;
                </p>
                <p className="pl-4">
                  <span className="text-cyan-400">name</span>:{" "}
                  <span className="text-amber-300">&quot;Alireza&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-cyan-400">role</span>:{" "}
                  <span className="text-amber-300">
                    &quot;Computer Engineering Student&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  <span className="text-cyan-400">specialties</span>: [
                </p>
                <p className="pl-8 text-amber-300">
                  &quot;Next.js&quot;, &quot;TypeScript&quot;,
                  &quot;Tailwind&quot;, &quot;C-Family&quot;, &quot;Machine
                  Learning&quot;
                </p>
                <p className="pl-4">],</p>
                <p className="pl-4">
                  <span className="text-cyan-400">passion</span>:{" "}
                  <span className="text-emerald-400">
                    &quot;Developing fun and useful projects&quot;
                  </span>
                </p>
                <p className="text-violet-400">&#125;;</p>
                <p className="mt-2 text-gray-600">
                  // Press tab to see active details
                </p>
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
  );
}
