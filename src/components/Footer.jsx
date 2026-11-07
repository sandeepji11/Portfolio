import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Footer({ onReplayIntro }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    audioSystem.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#05080D] border-t border-white/10 pt-16 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden font-mono">
      {/* Top Triple M Stripe Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 flex">
        <div className="w-1/3 bg-[#00A3E0]" />
        <div className="w-1/3 bg-[#1769AA]" />
        <div className="w-1/3 bg-[#8FC9F5]" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 z-10 relative">
        
        {/* Left: Branding & Tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
          <div className="flex items-center space-x-2">
            <span className="font-condensed font-black text-2xl text-white tracking-tight uppercase">
              SANDEEP VERMA
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#1769AA]/20 text-[#8FC9F5] text-[10px] border border-[#1769AA]/30">
              M-PERFORMANCE EDITION
            </span>
          </div>

          <p className="text-xs text-[#8793A3] tracking-[0.25em] uppercase">
            BUILT DIFFERENT. DRIVEN BY CURIOSITY.
          </p>

          <p className="text-[11px] text-[#8793A3]/60 max-w-md pt-1 font-sans">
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
            className="p-3.5 rounded-2xl bg-[#0B1625] border border-white/10 hover:border-[#00A3E0] text-[#8793A3] hover:text-white transition-all shadow-md"
          >
            <Github size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/sandeep-verma-1607aa41b/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audioSystem.playClick()}
            aria-label="LinkedIn Profile"
            className="p-3.5 rounded-2xl bg-[#0B1625] border border-white/10 hover:border-[#00A3E0] text-[#8793A3] hover:text-white transition-all shadow-md"
          >
            <Linkedin size={18} />
          </a>

          <a
            href="mailto:sandeepjiverma11@gmail.com"
            onClick={() => audioSystem.playClick()}
            aria-label="Send Email"
            className="p-3.5 rounded-2xl bg-[#0B1625] border border-white/10 hover:border-[#00A3E0] text-[#8793A3] hover:text-white transition-all shadow-md"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Right: Copyright & Back to Top */}
        <div className="flex flex-col items-center md:items-end space-y-3">
          <div className="flex items-center space-x-3">
            {onReplayIntro && (
              <button
                onClick={() => {
                  audioSystem.playClick();
                  onReplayIntro();
                }}
                className="group flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0B1625] border border-[#1769AA]/40 hover:border-[#8FC9F5] text-xs text-[#8FC9F5] transition-all hover:bg-[#1769AA]/20 font-condensed tracking-wider text-sm uppercase"
              >
                <span>REPLAY INTRO</span>
              </button>
            )}
            <button
              onClick={scrollToTop}
              className="group flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#0B1625] border border-[#1769AA]/40 hover:border-[#00A3E0] text-xs text-[#8FC9F5] transition-all hover:bg-[#1769AA]/20 shadow-lg font-condensed tracking-wider text-sm uppercase"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform text-[#00A3E0]" />
            </button>
          </div>

          <span className="text-[11px] text-[#8793A3]">
            © {currentYear} Sandeep Verma. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
