import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Contributions from './components/Contributions';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070D18] text-[#F8FAFC] font-sans relative selection:bg-[#0284C7]/30 selection:text-[#38BDF8]">
      {/* Top Scroll Indicator */}
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10 flex flex-col">
        {/* Clean Centered Home Screen */}
        <Hero />

        {/* Section 1: About Me (1 Mark) */}
        <About />

        {/* Section 2: Skills (1.5 Marks) */}
        <Skills />

        {/* Section 3: S&AI Open-Source Contributions (3 Marks) */}
        <Contributions />

        {/* Section 4: Projects (2.5 Marks) */}
        <Projects />

        {/* Section 5: Education and Achievements (1 Mark) */}
        <Achievements />

        {/* Section 6: Contact (1 Mark) */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
