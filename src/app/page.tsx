import CustomCursor from "@/components/CustomCursor";
import MouseSpotlight from "@/components/MouseSpotlight";
import InteractiveBackground from "@/components/InteractiveBackground";
import Terminal from "@/components/Terminal";
import Introduction from "@/components/Introduction";
import QuickStats from "@/components/QuickStats";
import About from "@/components/About";
import MyPhilosophy from "@/components/MyPhilosophy";
import TechStack from "@/components/TechStack";
import CurrentFocus from "@/components/CurrentFocus";
import FeaturedProjects from "@/components/FeaturedProjects";
import FindMeOnline from "@/components/FindMeOnline";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import ScrollReset from "@/components/ScrollReset";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-black text-white selection:bg-[#00ff99]/30 selection:text-white">
      <ScrollReset />
      <CustomCursor />
      <MouseSpotlight />
      <InteractiveBackground />
      
      <div className="relative z-10 flex flex-col">
        <Terminal />
        <Introduction />
        <QuickStats />
        <About />
        <MyPhilosophy />
        <TechStack />
        <CurrentFocus />
        <FeaturedProjects />
        <Experience />
        <FindMeOnline />
        <Contact />
      </div>
    </main>
  );
}
