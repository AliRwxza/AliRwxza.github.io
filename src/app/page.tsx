import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-gray-100 overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-secondary/15 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-20 left-1/3 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] animate-pulse-slow pointer-events-none" />

      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
