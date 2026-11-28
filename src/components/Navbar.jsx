import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    setSoundEnabled(audioSystem.enabled);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'skills', 'contributions', 'projects', 'education-achievements', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const state = audioSystem.toggle();
    setSoundEnabled(state);
  };

  const navLinks = [
    { label: 'HOME', href: '#home', id: 'home' },
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'SKILLS', href: '#skills', id: 'skills' },
    { label: 'S&AI PRS', href: '#contributions', id: 'contributions' },
    { label: 'PROJECTS', href: '#projects', id: 'projects' },
    { label: 'EDUCATION & AWARDS', href: '#education-achievements', id: 'education-achievements' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href) => {
    audioSystem.playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#070D18]/95 backdrop-blur-md border-b border-sky-500/20 shadow-2xl shadow-black/80'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo with M-Stripe Accents */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="group flex items-center space-x-2.5"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#101D33] border border-sky-500/40 group-hover:border-sky-400 transition-colors shadow-lg">
              <span className="font-condensed font-black text-xl text-white tracking-tight">
                SV<span className="text-sky-400">.</span>
              </span>
              <div className="absolute -bottom-[2px] left-1.5 right-1.5 flex h-[2px]">
                <div className="w-1/3 bg-[#00A3E0]" />
                <div className="w-1/3 bg-[#1769AA]" />
                <div className="w-1/3 bg-[#38BDF8]" />
              </div>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-condensed font-black text-base tracking-wider text-white group-hover:text-sky-300 transition-colors uppercase leading-tight">
                SANDEEP VERMA
              </span>
              <span className="font-mono text-[10px] text-sky-400 tracking-widest uppercase font-bold">
                S&amp;AI PORTFOLIO // 10 MARKS SUITE
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 p-1 rounded-full bg-[#101D33]/90 border border-slate-700/80 backdrop-blur-md shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative px-4 py-1.5 text-xs font-condensed tracking-wider font-bold rounded-full transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navPill"
                      className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-500 rounded-full shadow-[0_0_15px_rgba(56,189,248,0.5)] z-0"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3">
            
            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              title={soundEnabled ? "Mute Sound Effects" : "Enable Sound Effects"}
              className={`p-2.5 rounded-xl border transition-all duration-200 ${
                soundEnabled
                  ? 'bg-blue-600/20 border-sky-400 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                  : 'bg-[#101D33] border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Direct Connect Quick Button */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-condensed font-bold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:shadow-[0_0_25px_rgba(56,189,248,0.6)] transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>CONNECT</span>
              <ArrowUpRight size={14} />
            </a>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => {
                audioSystem.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2.5 rounded-xl bg-[#101D33] border border-slate-700 text-white hover:text-sky-400 transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-30 bg-[#070D18]/95 backdrop-blur-xl border-b border-sky-500/30 p-6 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col space-y-3 font-condensed">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-4 py-3 rounded-xl text-base tracking-wider font-bold transition-all ${
                    activeSection === link.id
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-[#101D33]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
