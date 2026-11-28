import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    audioSystem.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070D18] border-t border-slate-800 pt-16 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden font-mono">
      {/* Top Triple M Stripe Accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 flex">
        <div className="w-1/3 bg-[#00A3E0]" />
        <div className="w-1/3 bg-[#1769AA]" />
        <div className="w-1/3 bg-[#38BDF8]" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 z-10 relative">
        
        {/* Left: Branding & Tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
          <div className="flex items-center space-x-2.5">
            <span className="font-condensed font-black text-2xl text-white tracking-tight uppercase">
              SANDEEP VERMA
            </span>
            <span className="px-3 py-0.5 rounded-full bg-blue-900/40 text-sky-300 text-[11px] border border-sky-400/30 font-semibold">
              M-PERFORMANCE EDITION
            </span>
          </div>

          <p className="text-xs text-slate-300 tracking-[0.25em] uppercase font-semibold">
            BUILT DIFFERENT. DRIVEN BY CURIOSITY.
          </p>

          <p className="text-xs text-slate-400 max-w-md pt-1 font-sans">
            Independent personal developer portfolio inspired by BMW M motorsport design language. Not affiliated with or sponsored by Bayerische Motoren Werke AG.
          </p>
        </div>

        {/* Center: Social Quick Links */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/sandeepji11"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audioSystem.playClick()}
            aria-label="GitHub Profile"
            className="p-3.5 rounded-2xl bg-[#101D33] border border-slate-700 hover:border-sky-400 text-slate-300 hover:text-white transition-all shadow-md"
          >
            <Github size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/sandeep-verma-1607aa41b/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audioSystem.playClick()}
            aria-label="LinkedIn Profile"
            className="p-3.5 rounded-2xl bg-[#101D33] border border-slate-700 hover:border-sky-400 text-slate-300 hover:text-white transition-all shadow-md"
          >
            <Linkedin size={20} />
          </a>

          <a
            href="mailto:sandeepjiverma11@gmail.com"
            onClick={() => audioSystem.playClick()}
            aria-label="Send Email"
            className="p-3.5 rounded-2xl bg-[#101D33] border border-slate-700 hover:border-sky-400 text-slate-300 hover:text-white transition-all shadow-md"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Right: Copyright & Back to Top */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#101D33] border border-sky-500/40 hover:border-sky-400 text-xs text-sky-200 transition-all hover:bg-blue-900/40 shadow-lg font-condensed tracking-wider text-sm uppercase font-bold"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={15} className="group-hover:-translate-y-0.5 transition-transform text-sky-400" />
          </button>

          <span className="text-xs text-slate-400">
            © {currentYear} Sandeep Verma. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
