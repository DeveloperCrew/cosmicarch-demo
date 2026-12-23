import { ScrollReveal } from "@/components/ui/ScrollReveal/ScrollReveal";
import { Header } from "@/components/layout/Header/Header";
import { Hero } from "@/components/sections/Hero/Hero";
import { About } from "@/components/sections/About/About";
import { LightStudy } from "@/components/sections/LightStudy/LightStudy";
import { PlanStudy } from "@/components/sections/PlanStudy/PlanStudy";
import { Compare } from "@/components/sections/Compare/Compare";
import { Disciplines } from "@/components/sections/Disciplines/Disciplines";
import { Process } from "@/components/sections/Process/Process";
import { Footer } from "@/components/layout/Footer/Footer";
import { MaterialLibrary } from "@/components/sections/MaterialLibrary/MaterialLibrary";
import { Projects } from "@/components/sections/Projects/Projects";

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        <Hero />
        <About />
        <LightStudy />
        <Projects />
        <PlanStudy />
        <Compare />
        <Disciplines />
        <Process />
        <MaterialLibrary />
      </main>
      <Footer />
    </>
  );
}
