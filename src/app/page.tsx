import Navbar from "@/components/Navbar";
import ProjectsPreview from "@/components/ProjectsPreview";
import About from "@/components/About";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F5F0] text-[#1C1C1C]">
      <Navbar />
      <Hero />
      <About />
      <ProjectsPreview />    
      <Skills/>  
      <Experience/>
      <Contact/>
      <Footer/>
    </main>
  );
}