"use client";

import LoadingScreen from "./components/common/LoadingScreen";
import ScrollProgress from "./components/common/ScrollProgress";
import ParticleBackground from "./components/common/ParticleBackground";
import Navbar from "./components/common/Navbar";
import ScrollToTop from "./components/common/ScrollToTop";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Services from "./components/sections/Services";
import ExperienceTimeline from "./components/sections/ExperienceTimeline";
import FeaturedProjects from "./components/sections/FeaturedProjects";
import Statistics from "./components/sections/Statistics";
import GitHubSection from "./components/sections/GitHubSection";
import Certifications from "./components/sections/Certifications";
import ResumeSection from "./components/sections/ResumeSection";
import Contact from "./components/sections/Contact";
import FloatingWhatsApp from "./components/common/FloatingWhatsApp";
import Footer from "./components/sections/Footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <ParticleBackground />
      <Navbar />

      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Services />
        <ExperienceTimeline />
        <FeaturedProjects />
        <Statistics />
        <GitHubSection />
        <Certifications />
        <ResumeSection />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
      <FloatingWhatsApp />
    </>
  );
}
