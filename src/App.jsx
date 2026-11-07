import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroAnimation from './components/IntroAnimation';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Check if intro has already been viewed in this browsing session
    const introSeen = sessionStorage.getItem('bmw_digital_headlight_assembly_v4');
    if (introSeen === 'true' && !window.location.search.includes('intro')) {
      setShowIntro(false);
    }
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('bmw_digital_headlight_assembly_v4', 'true');
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  return (
    <div className="min-h-screen bg-[#05080D] text-[#F4F7FA] font-sans relative selection:bg-[#1769AA]/30 selection:text-[#8FC9F5]">
      {/* 8-Scene Cinematic BMW M Opening Sequence */}
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroAnimation onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Components */}
      <ScrollProgress />
      <Navbar onReplayIntro={handleReplayIntro} />

      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
}
