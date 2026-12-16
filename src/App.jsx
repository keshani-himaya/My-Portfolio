import React, { Suspense, lazy, useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import BackToTop from './components/layout/BackToTop';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import Preloader from './components/layout/Preloader';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import CvSection from './sections/CvSection';
import EducationSection from './sections/EducationSection';
import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';

const CvModal = lazy(() => import('./components/cv/CvModal'));

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [booting, setBooting] = useState(true);
  const handleBootComplete = useCallback(() => setBooting(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-transparent text-brand-ink">
        <AnimatePresence>
          {booting && <Preloader onComplete={handleBootComplete} />}
        </AnimatePresence>

        <Navbar />

        <main id="main-content">
          <HeroSection onOpenCv={() => setCvModalOpen(true)} />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <CvSection onOpenCv={() => setCvModalOpen(true)} />
          <ContactSection />
        </main>

        <Footer />
        <BackToTop />

        <Suspense fallback={null}>
          <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
