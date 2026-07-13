import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ProjectLibrary } from "@/components/ProjectLibrary";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { ResumeDownload } from "@/components/ResumeDownload";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <div className="border-t border-slate-100">
        <Experience />
      </div>
      <div className="border-t border-slate-100 bg-paper-soft">
        <FeaturedProjects />
      </div>
      <ProjectLibrary />
      <div className="border-t border-slate-100 bg-paper-soft">
        <Skills />
      </div>
      <Education />
      <div className="border-t border-slate-100 bg-paper-soft">
        <Certifications />
      </div>
      <ResumeDownload />
      <div className="border-t border-slate-100 bg-paper-soft">
        <Contact />
      </div>
    </>
  );
}
