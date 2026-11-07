import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X, RotateCcw, ArrowUpRight } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Navbar({ onReplayIntro }) {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    setSoundEnabled(audioSystem.enabled);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'skills', 'projects', 'achievements', 'contact'];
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
    { label: 'PROJECTS', href: '#projects', id: 'projects' },
    { label: 'ACHIEVEMENTS', href: '#achievements', id: 'achievements' },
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
            ? 'py-3 bg-[#05080D]/90 backdrop-blur-md border-b border-[#1769AA]/20 shadow-2xl shadow-black/80'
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
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B1625] border border-[#1769AA]/40 group-hover:border-[#00A3E0] transition-colors shadow-lg">
              <span className="font-condensed font-black text-xl text-[#F4F7FA] tracking-tight">
                SV<span className="text-[#00A3E0]">.</span>
              </span>
              <div className="absolute -bottom-[2px] left-1.5 right-1.5 flex h-[2px]">
                <div className="w-1/3 bg-[#00A3E0]" />
                <div className="w-1/3 bg-[#00205B]" />
                <div className="w-1/3 bg-[#8FC9F5]" />
              </div>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-condensed font-black text-base tracking-wider text-[#F4F7FA] group-hover:text-white transition-colors uppercase leading-tight">
                SANDEEP VERMA
              </span>
              <span className="font-mono text-[9px] text-[#00A3E0] tracking-widest uppercase">
                M PERFORMANCE EDITION
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-[#0B1625]/60 border border-[#1769AA]/20 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.href)}
                  onMouseEnter={() => audioSystem.playHover()}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'text-[#F4F7FA] font-bold'
                      : 'text-[#8793A3] hover:text-[#F4F7FA]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gradient-to-r from-[#1769AA]/30 to-[#00A3E0]/20 rounded-full border border-[#00A3E0]/50 shadow-[0_0_15px_rgba(0,163,224,0.3)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Utilities: Sound, Replay Intro & Mobile Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Replay Intro Button */}
            <button
              onClick={() => {
                audioSystem.playClick();
                onReplayIntro();
              }}
              title="Replay Cinematic Intro"
              className="hidden lg:flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full border border-[#1769AA]/30 bg-[#0B1625]/80 hover:border-[#8FC9F5]/60 text-[#8793A3] hover:text-[#F4F7FA] text-xs font-mono tracking-wider transition-all shadow-md"
            >
              <RotateCcw size={12} className="text-[#00A3E0]" />
              <span>REPLAY INTRO</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={handleSoundToggle}
              title={soundEnabled ? 'Mute Audio' : 'Enable Audio'}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full border border-[#1769AA]/30 bg-[#0B1625]/80 hover:border-[#00A3E0]/70 text-xs font-mono tracking-wider transition-all shadow-md"
            >
              {soundEnabled ? (
                <>
                  <Volume2 size={14} className="text-[#00A3E0] animate-pulse" />
                  <span className="hidden sm:inline text-[#8FC9F5]">AUDIO ON</span>
                </>
              ) : (
                <>
                  <VolumeX size={14} className="text-[#8793A3]" />
                  <span className="hidden sm:inline text-[#8793A3]">AUDIO OFF</span>
                </>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                audioSystem.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-2.5 rounded-xl bg-[#0B1625] border border-[#1769AA]/30 text-[#F4F7FA] hover:border-[#00A3E0]"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 z-30 bg-[#05080D]/98 backdrop-blur-2xl border-b border-[#1769AA]/30 p-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col space-y-3 font-mono">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex items-center justify-between text-left py-3 px-4 rounded-xl text-sm tracking-wider ${
                    activeSection === link.id
                      ? 'bg-[#0B1625] text-[#00A3E0] border-l-2 border-[#00A3E0]'
                      : 'text-[#8793A3] hover:text-[#F4F7FA]'
                  }`}
                >
                  <span className="font-condensed text-lg uppercase">{link.label}</span>
                  <ArrowUpRight size={16} className="opacity-60" />
                </button>
              ))}

              <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onReplayIntro();
                  }}
                  className="flex items-center space-x-2 text-xs text-[#8FC9F5]"
                >
                  <RotateCcw size={14} />
                  <span>REPLAY CINEMATIC INTRO</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
