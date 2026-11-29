import { useState } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Projects from './components/Projects';
import EducationCertifications from './components/EducationCertifications';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Cinematic Initial Boot Sequence */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Smooth Trailing Cursor on Mouse Devices */}
      <CustomCursor />

      {/* Interactive Cyber Particle Background & Ambient Lighting */}
      <ParticleBackground />

      {/* Main Layout Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        {/* Core Content Sections */}
        <main className="flex-grow">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <TechStack />
          <Experience />
          <Projects />
          <EducationCertifications />
          <Contact />
        </main>

        {/* Footer with IST Clock and Scroll Progress */}
        <Footer />
      </div>

      {/* Full Resume Preview & Download Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
