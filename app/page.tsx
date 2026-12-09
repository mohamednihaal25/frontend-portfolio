import { Hero }             from "@/components/hero/Hero";
import { About }            from "@/components/about/About";
import { Skills }           from "@/components/skills/Skills";
import { Projects }         from "@/components/projects/Projects";
import { Experience }       from "@/components/experience/Experience";
import { Contact }          from "@/components/contact/Contact";
import { Footer }           from "@/components/footer/Footer";
import { Header }           from "@/components/layout/Header";
import { ScrollProgress }   from "@/components/ui/ScrollProgress";
import { PageReveal }       from "@/components/ui/PageReveal";
import { GlobalBackground } from "@/components/ui/GlobalBackground";

export default function Home() {
  return (
    <>
      <PageReveal />
      <ScrollProgress />
      {/* Animated orbs + particles on top of the CSS grid */}
      <GlobalBackground />
      <main className="relative z-10 overflow-x-hidden">
        <Header />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
