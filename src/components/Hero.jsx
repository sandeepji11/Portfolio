import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Send, Zap, ChevronRight, Activity, Terminal, Brain, Cpu, Compass, Disc, Radio, ShieldCheck } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20;
    const y = (clientY / innerHeight - 0.5) * -15;
    setMousePos({ x, y });
  };

  const scrollTo = (id) => {
    audioSystem.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const techLabels = [
    {
      index: "01",
      title: "PROBLEM SOLVER",
      desc: "Algorithmic thinking & competitive logic",
      tag: "CORE ALGORITHMS",
      icon: Terminal,
      highlight: "#00A3E0"
    },
    {
      index: "02",
      title: "CREATIVE DEVELOPER",
      desc: "Modern reactive architectures & smooth interfaces",
      tag: "UI / FRONTEND",
      icon: Code2,
      highlight: "#1769AA"
    },
    {
      index: "03",
      title: "AI & ML",
      desc: "Local Gemma 4 inference & intelligent pipelines",
      tag: "LOCAL LLMs",
      icon: Brain,
      highlight: "#8FC9F5"
    },
    {
      index: "04",
      title: "DRIVEN BY CURIOSITY",
      desc: "Turning theoretical concepts into working software",
      tag: "PRACTICAL CODE",
      icon: Compass,
      highlight: "#F4F7FA"
    }
  ];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden circuit-grid"
    >
      {/* GIANT OVERSIZED BACKGROUND TYPOGRAPHY (PURE EXPERIMENTAL AUTOMOTIVE TYPE) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex flex-col items-center opacity-10">
        <span className="font-condensed text-[19vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          M PERFORMANCE
        </span>
        <span className="font-condensed text-[13vw] leading-none text-outline-subtle tracking-widest whitespace-nowrap -mt-6">
          PRECISION ENGINEERING
        </span>
      </div>

      {/* Ambient Blue Studio Spotlights */}
      <div className="absolute top-1/4 right-1/4 w-[650px] h-[650px] bg-gradient-to-br from-[#1769AA]/25 via-[#00A3E0]/15 to-transparent rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/6 w-[450px] h-[450px] bg-[#1769AA]/15 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Continuous Kinetic Marquee Ribbon */}
      <div className="absolute top-20 left-0 right-0 py-2 border-y border-white/5 bg-[#05080D]/75 backdrop-blur-sm overflow-hidden z-10 pointer-events-none">
        <div className="flex whitespace-nowrap animate-marquee font-mono text-[11px] tracking-[0.3em] text-[#8793A3]">
          <span className="mx-6 text-[#00A3E0]">/// BMW M-INSPIRED MOTORSPORT AESTHETICS</span>
          <span className="mx-6 text-[#F4F7FA]">FIRST YEAR CSE — AI &amp; ML</span>
          <span className="mx-6 text-[#8FC9F5]">NEWTON SCHOOL OF TECHNOLOGY × ADYPU</span>
          <span className="mx-6 text-[#00A3E0]">BUILT DIFFERENT. DRIVEN BY CURIOSITY.</span>
          <span className="mx-6 text-[#00A3E0]">/// BMW M-INSPIRED MOTORSPORT AESTHETICS</span>
          <span className="mx-6 text-[#F4F7FA]">FIRST YEAR CSE — AI &amp; ML</span>
          <span className="mx-6 text-[#8FC9F5]">NEWTON SCHOOL OF TECHNOLOGY × ADYPU</span>
          <span className="mx-6 text-[#00A3E0]">BUILT DIFFERENT. DRIVEN BY CURIOSITY.</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 my-auto">
        
        {/* LEFT COLUMN: Editorial Typography & Persona */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col justify-center text-left"
        >
          {/* Tagline Badge */}
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-[#0B1625]/90 border border-[#1769AA]/40 text-xs font-mono text-[#8FC9F5] mb-6 w-fit backdrop-blur-md shadow-[0_0_20px_rgba(23,105,170,0.3)]">
            <span className="w-2 h-2 rounded-full bg-[#00A3E0] animate-pulse" />
            <span className="tracking-widest uppercase font-semibold">BUILT DIFFERENT. DRIVEN BY CURIOSITY.</span>
          </div>

          {/* Masked Kinetic Name Heading */}
          <div className="overflow-hidden mb-2">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-[#F4F7FA] leading-[0.88] uppercase"
            >
              SANDEEP
            </motion.h1>
          </div>

          <div className="overflow-hidden mb-5">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#8FC9F5] via-[#00A3E0] to-[#1769AA] leading-[0.88] uppercase"
            >
              VERMA
            </motion.h1>
          </div>

          {/* Professional Identity Subhead */}
          <div className="flex flex-wrap items-center gap-x-3 text-base sm:text-xl font-bold font-display text-[#F4F7FA] mb-4">
            <span className="text-[#00A3E0]">Problem Solver.</span>
            <span className="text-white">Developer.</span>
            <span className="text-[#8FC9F5]">AI Enthusiast.</span>
          </div>

          {/* Quote Block */}
          <div className="relative pl-4 border-l-2 border-[#00A3E0] mb-6">
            <p className="text-sm sm:text-base italic text-[#F4F7FA]/90 font-light">
              “Turning curiosity into code and ideas into reality.”
            </p>
          </div>

          {/* Authentic Description */}
          <p className="text-xs sm:text-sm text-[#8793A3] max-w-lg leading-relaxed mb-8 font-sans">
            I am a first-year Computer Science Engineering student specializing in AI &amp; Machine Learning at Newton School of Technology × ADYPU. Exploring competitive programming, local AI model deployment, and purposeful software development.
          </p>

          {/* Action Triggers */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollTo('projects')}
              className="group relative inline-flex items-center space-x-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#1769AA] to-[#00A3E0] text-white font-condensed font-bold text-base tracking-widest uppercase shadow-[0_0_30px_rgba(23,105,170,0.5)] hover:shadow-[0_0_45px_rgba(0,163,224,0.7)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>EXPLORE MY WORK</span>
              <Code2 size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center space-x-2.5 px-7 py-4 rounded-xl bg-[#0B1625]/90 border border-[#1769AA]/40 hover:border-[#8FC9F5]/70 text-[#F4F7FA] font-condensed font-bold text-base tracking-widest uppercase transition-all duration-300 hover:bg-[#0B1625] transform hover:-translate-y-0.5 shadow-lg"
            >
              <span>LET’S CONNECT</span>
              <Send size={16} className="text-[#8FC9F5]" />
            </button>
          </div>

          {/* Telemetry Stats */}
          <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 font-mono text-xs text-[#8793A3]">
            <div>
              <span className="block text-[#00A3E0] font-bold text-sm">NST × ADYPU</span>
              <span className="text-[10px]">Academic Base</span>
            </div>
            <div>
              <span className="block text-[#F4F7FA] font-bold text-sm">3 KEY REPOS</span>
              <span className="text-[10px]">Active Production</span>
            </div>
            <div>
              <span className="block text-[#8FC9F5] font-bold text-sm">HACKTOBERFEST</span>
              <span className="text-[10px]">Open Source '26</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: EXPERIMENTAL AUTOMOTIVE TYPOGRAPHY & TELEMETRY MATRIX (NO CAR PHOTO) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative flex flex-col justify-center"
        >
          {/* Parallax Container */}
          <div
            className="relative w-full space-y-4 transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(1000px) rotateY(${mousePos.x * 0.35}deg) rotateX(${mousePos.y * 0.35}deg)`
            }}
          >
            {/* Top Cockpit Matrix HUD Header */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0B1625]/85 border border-[#1769AA]/35 backdrop-blur-md font-mono text-xs shadow-xl">
              <div className="flex items-center space-x-2 text-[#8FC9F5]">
                <Radio size={15} className="text-[#00A3E0] animate-pulse" />
                <span className="tracking-wider">AUTOMOTIVE TELEMETRY MATRIX</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[#00A3E0] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#00A3E0] animate-ping" />
                <span>ACTIVE CALIBRATION</span>
              </div>
            </div>

            {/* 4 Technical Focus Panels (Asymmetrical Composition) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {techLabels.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.index}
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="p-5 rounded-2xl bg-gradient-to-br from-[#0B1625]/90 to-[#05080D]/95 border border-[#1769AA]/25 hover:border-[#00A3E0]/70 transition-all shadow-lg group relative overflow-hidden"
                  >
                    {/* Corner Accent Line */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#00A3E0]/15 to-transparent pointer-events-none" />

                    <div className="flex items-center justify-between mb-3 font-mono">
                      <span className="text-xs font-bold text-[#00A3E0] tracking-wider">
                        {item.index} /
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#1769AA]/20 text-[#8FC9F5] border border-[#1769AA]/30">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-condensed font-black text-2xl text-[#F4F7FA] group-hover:text-white transition-colors uppercase tracking-wide">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#8793A3] mt-2 leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Central Engineering Specs Panel */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0B1625]/90 via-[#05080D]/95 to-[#0B1625]/90 border border-[#1769AA]/30 shadow-2xl relative overflow-hidden font-mono">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs text-[#8793A3]">
                <span>CORE COMPETENCIES &amp; FOUNDATIONS</span>
                <span className="text-[#8FC9F5]">B.TECH CSE (AI &amp; ML)</span>
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-2.5 rounded-xl bg-[#05080D] border border-white/5">
                  <span className="block font-bold text-sm text-[#00A3E0]">PYTHON</span>
                  <span className="text-[10px] text-[#8793A3]">Core Language</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#05080D] border border-white/5">
                  <span className="block font-bold text-sm text-[#F4F7FA]">HTML &amp; CSS</span>
                  <span className="text-[10px] text-[#8793A3]">Web UI</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#05080D] border border-white/5">
                  <span className="block font-bold text-sm text-[#8FC9F5]">GIT &amp; HUB</span>
                  <span className="text-[10px] text-[#8793A3]">Version Control</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#05080D] border border-white/5">
                  <span className="block font-bold text-sm text-[#00A3E0]">VS CODE</span>
                  <span className="text-[10px] text-[#8793A3]">Toolchain</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-[#8793A3]">
                <span className="flex items-center space-x-1.5">
                  <ShieldCheck size={13} className="text-[#00A3E0]" />
                  <span>HONEST STATUS: BEGINNER PROGRESSION</span>
                </span>
                <span className="text-[#8FC9F5]">100% AUTHENTIC</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mx-auto mt-6 flex flex-col items-center cursor-pointer z-20 group"
        onClick={() => scrollTo('about')}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#8793A3] group-hover:text-[#F4F7FA] transition-colors uppercase mb-2">
          SCROLL TO EXPLORE
        </span>

        {/* BMW Blue-White Accent Bar */}
        <div className="flex h-1 w-20 rounded-full overflow-hidden mb-2">
          <div className="w-1/3 bg-[#00A3E0]" />
          <div className="w-1/3 bg-[#1769AA]" />
          <div className="w-1/3 bg-[#8FC9F5]" />
        </div>

        <ArrowDown size={14} className="text-[#8FC9F5] animate-bounce" />
      </motion.div>
    </section>
  );
}
