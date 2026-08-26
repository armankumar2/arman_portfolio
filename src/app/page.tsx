import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { SplineSceneBasic } from "@/components/SplineDemo";
import { SplineRobotShowcase } from "@/components/SplineRoboPreview";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import CodeShowcase from "@/components/CodeShowcase";
import PythonCompiler from "@/components/PythonCompiler";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionReveal from "@/components/SectionReveal";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <Hero />
      <SectionReveal>
        <div className="container mx-auto px-6 py-20">
          <SplineSceneBasic />
        </div>
      </SectionReveal>
      <SectionReveal>
        <About />
      </SectionReveal>
      <SectionReveal>
        <Skills />
      </SectionReveal>
      <SectionReveal>
        <Projects />
      </SectionReveal>
      <SectionReveal>
        <CodeShowcase />
      </SectionReveal>
      <SectionReveal>
        <PythonCompiler />
      </SectionReveal>
      <SectionReveal>
        <Testimonials />
      </SectionReveal>
      <SectionReveal>
        <Contact />
      </SectionReveal>
      <Footer />
    </main>
  );
}
