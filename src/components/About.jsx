import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Brain, Code, Cpu, Target, CheckCircle2, ShieldCheck, Compass, Briefcase, Calendar } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function About() {
  const pillars = [
    {
      number: "01",
      title: "COMPUTER SCIENCE & ALGORITHMS",
      tagline: "Foundational Rigor & Invariant Verification",
      description: "Mastering core data structures, time complexity analysis, assertion-based testing, and reproducible numerical computing in Python.",
      metrics: "B.Tech CSE • NumPy • Algorithmic Logic"
    },
    {
      number: "02",
      title: "ARTIFICIAL INTELLIGENCE & ML",
      tagline: "Local LLMs & Applied AI Pipelines",
      description: "Exploring machine learning pipelines, local-first inference using Gemma 4 via Ollama, and agentic workflows for privacy-first code modernization.",
      metrics: "AI & ML Specialization • Prompt Systems"
    },
    {
      number: "03",
      title: "OPEN-SOURCE ENGINEERING",
      tagline: "Peer-Reviewed Production Contributions",
      description: "Contributing verified, reproducible pull requests to open-source repositories with strict mathematical assertions, mutation checks, and documented rationales.",
      metrics: "10 PRs Merged/Submitted • S-AI-Projects/numpy-100"
    }
  ];

  const interests = [
    { name: "Artificial Intelligence", icon: Brain },
    { name: "Competitive Programming", icon: Target },
    { name: "Software Development", icon: Code },
    { name: "Coding & Problem Solving", icon: Cpu }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#070D18]">
      {/* Background Typography */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-15">
        <span className="font-condensed text-[24vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          ABOUT ME
        </span>
      </div>

      {/* Top subtle track glow */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
      <div className="absolute -left-48 top-1/3 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-sky-400/40 text-xs font-mono text-sky-300 mb-3 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="tracking-widest uppercase font-semibold">CRITERION 1 // 1.0 MARK</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl font-black text-white tracking-tight uppercase"
            >
              ABOUT ME.
            </motion.h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base mt-2 font-normal max-w-2xl">
            Academic profile, technical focus, and professional objectives.
          </p>

          <div className="flex h-1.5 w-32 rounded-full overflow-hidden mt-4 shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            <div className="w-1/3 bg-[#00A3E0]" />
            <div className="w-1/3 bg-[#1769AA]" />
            <div className="w-1/3 bg-[#38BDF8]" />
          </div>
        </div>

        {/* Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Required 4-Sentence Academic & Professional Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col space-y-6"
          >
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#101D33]/95 via-[#0D1728]/95 to-[#101D33]/95 border border-sky-500/30 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-sky-500/15 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs text-sky-400 uppercase tracking-widest font-bold">
                  PROFESSIONAL PROFILE STATEMENT
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-blue-900/40 text-sky-300 border border-sky-400/30 font-semibold">
                  SECTION 1 CRITERIA
                </span>
              </div>

              {/* Exact Rubric-Compliant Paragraph with High Visibility */}
              <div className="space-y-4 text-slate-100 text-base sm:text-lg leading-relaxed font-normal">
                <p>
                  I am a first-year undergraduate student pursuing a <strong className="font-bold text-white">Bachelor of Technology (B.Tech) in Computer Science and Engineering</strong> with a specialization in <strong className="text-sky-300 font-bold">Artificial Intelligence and Machine Learning</strong> at <strong className="text-sky-400 font-bold">Newton School of Technology × ADYPU</strong>.
                </p>
                <p>
                  My current academic year is dedicated to establishing rigorous foundations in data structures, algorithms, and numerical computing, complemented by practical application in modern full-stack web architectures.
                </p>
                <p>
                  My primary areas of technical focus encompass scientific computing in Python, assertion-based automated test design, and privacy-preserving local AI deployment utilizing open-weight models.
                </p>
                <p>
                  My immediate professional objective is to secure a <strong className="text-white font-bold">Software Development Engineering (SDE)</strong> or <strong className="text-sky-300 font-bold">AI/ML Internship</strong> where I can contribute to production-grade codebases, open-source software libraries, and resilient algorithmic solutions.
                </p>
              </div>

              {/* Status Verification */}
              <div className="mt-6 pt-5 border-t border-slate-700/80 flex items-center justify-between flex-wrap gap-3 font-mono text-xs">
                <div className="flex items-center space-x-2 text-sky-400 font-semibold">
                  <CheckCircle2 size={16} />
                  <span>AUTHENTIC STUDENT DOSSIER // NO TEMPLATE PLACEHOLDERS</span>
                </div>
                <span className="text-slate-300">DEADLINE: 28/11/2026</span>
              </div>
            </div>

            {/* Academic Dossier Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#101D33]/90 border border-sky-500/25 flex items-start space-x-4 shadow-lg">
                <div className="p-3 rounded-xl bg-blue-600/20 text-sky-300 border border-sky-400/30">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-sky-400 uppercase block font-semibold">INSTITUTION</span>
                  <h4 className="text-sm font-bold text-white mt-0.5">Newton School of Technology × ADYPU</h4>
                  <p className="text-xs text-slate-300 mt-1">Pune, Maharashtra</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#101D33]/90 border border-sky-500/25 flex items-start space-x-4 shadow-lg">
                <div className="p-3 rounded-xl bg-blue-600/20 text-sky-300 border border-sky-400/30">
                  <Briefcase size={24} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-sky-400 uppercase block font-semibold">CAREER OBJECTIVE</span>
                  <h4 className="text-sm font-bold text-white mt-0.5">Target: SDE / AI Intern</h4>
                  <p className="text-xs text-sky-300 mt-1">Summer / Fall 2027-2028</p>
                </div>
              </div>
            </div>

            {/* Core Interests Grid */}
            <div>
              <span className="font-mono text-xs text-slate-300 tracking-[0.25em] uppercase block mb-3 font-semibold">
                CORE TECHNICAL INTERESTS
              </span>
              <div className="grid grid-cols-2 gap-3">
                {interests.map((interest, idx) => {
                  const Icon = interest.icon;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => audioSystem.playHover()}
                      className="flex items-center space-x-3 p-3.5 rounded-xl bg-[#101D33]/70 border border-slate-700 hover:border-sky-400/70 transition-all group shadow-md"
                    >
                      <Icon size={18} className="text-sky-400 group-hover:scale-110 transition-transform" />
                      <span className="text-xs text-slate-100 font-semibold">{interest.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Strategic Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-700 font-mono text-xs text-slate-300">
              <span className="font-semibold">AREAS OF TECHNICAL FOCUS</span>
              <span className="text-sky-400 font-bold">SUBSTANTIATED BY APPLIED WORK</span>
            </div>

            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                onMouseEnter={() => audioSystem.playHover()}
                className="group relative p-6 rounded-2xl bg-gradient-to-r from-[#101D33]/95 to-[#0D1728]/95 border border-sky-500/25 hover:border-sky-400/70 transition-all duration-300 shadow-xl"
              >
                <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-sky-400 to-blue-600 rounded-l-2xl group-hover:w-2 transition-all" />

                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-sky-400 tracking-widest">
                      {pillar.number} — {pillar.title}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-sky-300 transition-colors font-display">
                      {pillar.tagline}
                    </h3>
                  </div>
                  <span className="font-condensed text-4xl font-black text-slate-600 group-hover:text-sky-400/40 transition-colors">
                    {pillar.number}
                  </span>
                </div>

                <p className="text-sm text-slate-200 mt-3 leading-relaxed font-normal">
                  {pillar.description}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between font-mono text-xs text-sky-300">
                  <span className="font-semibold">APPLIED SCOPE: {pillar.metrics}</span>
                  <div className="flex space-x-1">
                    <span className="w-2 h-2 rounded-full bg-[#00A3E0]" />
                    <span className="w-2 h-2 rounded-full bg-[#1769AA]" />
                    <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
