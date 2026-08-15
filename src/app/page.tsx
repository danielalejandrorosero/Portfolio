import { PipelineRail } from "@/components/pipeline-rail";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <PipelineRail />
      <main className="mx-auto w-full max-w-5xl px-6 pt-12 md:pt-0 md:pl-[calc(4rem+1.5rem)] lg:pl-[calc(5rem+2rem)]">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
