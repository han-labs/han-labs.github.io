import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Contributions } from './components/Contributions';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { BeyondCode } from './components/BeyondCode';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollSpy } from './components/ScrollSpy';
import { AmbientScene } from './components/AmbientScene';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <>
      <AmbientScene />
      <Navbar />
      <ScrollSpy />
      <main>
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <About />
        <Skills />
        <div className="hidden">
          <Contributions />
        </div>
        <Projects />
        <Timeline />
        <BeyondCode />
        <Certificates />
        <Contact onOpenResume={() => setIsResumeModalOpen(true)} />
      </main>
      <Footer />
      <ResumeModal isOpen={isResumeModalOpen} onClose={() => setIsResumeModalOpen(false)} />
    </>
  );
}
