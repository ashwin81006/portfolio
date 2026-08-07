import CustomCursor from "@/components/CustomCursor";
import MouseSpotlight from "@/components/MouseSpotlight";
import Terminal from "@/components/Terminal";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MyPhilosophy from "@/components/MyPhilosophy";
import TechJourney from "@/components/TechJourney";
import Skills from "@/components/Skills";
import CurrentFocus from "@/components/CurrentFocus";
import FeaturedProjects from "@/components/FeaturedProjects";
import GithubActivity from "@/components/GithubActivity";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <CustomCursor />
      <MouseSpotlight />
      
      {/* Background Grid */}
      <div className="fixed inset-0 z-[-2] h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="relative z-10 flex flex-col">
        <Terminal />
        <Hero />
        <About />
        <MyPhilosophy />
        <TechJourney />
        <Skills />
        <CurrentFocus />
        <FeaturedProjects />
        <GithubActivity />
        <Experience />
        <Contact />
      </div>
    </main>
  );
}
