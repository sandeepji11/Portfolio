import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Brain, Code, Cpu, Target, CheckCircle2, ShieldCheck, Compass } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function About() {
  const pillars = [
    {
      number: "01",
      title: "COMPUTER SCIENCE",
      tagline: "Foundations & Architectural Discipline",
      description: "Mastering core CS principles, computational logic, object-oriented concepts, and robust software patterns.",
      metrics: "B.Tech CSE • Core Algorithms"
    },
    {
      number: "02",
      title: "ARTIFICIAL INTELLIGENCE",
      tagline: "Local LLMs & Intelligent Systems",
      description: "Exploring machine learning pipelines, local-first inference using Gemma 4 with Ollama, and agentic workflows.",
      metrics: "AI & ML Specialization • Prompt Pipelines"
    },
    {
      number: "03",
      title: "PROBLEM SOLVING",
      tagline: "Competitive Thinking & Practical Execution",
      description: "Tackling algorithmic challenges, structuring clean logic, and turning real-world friction into elegant software.",
      metrics: "Competitive Programming • Hackathons"
    }
  ];

  const interests = [
    { name: "Artificial Intelligence", icon: Brain },
    { name: "Competitive Programming", icon: Target },
    { name: "Software Development", icon: Code },
    { name: "Coding & Problem Solving", icon: Cpu }
  ];

  return (
    <section id="about" className="py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#05080D]">
      {/* GIANT OVERSIZED BACKGROUND TYPOGRAPHY: "DRIVEN" */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-10">
        <span className="font-condensed text-[24vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          DRIVEN
        </span>
      </div>

      {/* Top subtle track glow */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1769AA]/40 to-transparent" />
      <div className="absolute -left-48 top-1/3 w-96 h-96 bg-[#1769AA]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header with Masked Kinetic Reveal */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center space-x-2 font-mono text-xs text-[#00A3E0] tracking-[0.3em] uppercase mb-3">
            <span className="w-2 h-0.5 bg-[#00A3E0]" />
            <span>01 // TELEMETRY &amp; IDENTITY</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl md:text-8xl font-black text-[#F4F7FA] tracking-tight uppercase"
            >
              BEHIND THE CODE.
            </motion.h2>
          </div>

          <p className="text-[#8793A3] text-sm sm:text-base mt-2 font-light">
            The person behind the code.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-[#00A3E0] via-[#1769AA] to-[#8FC9F5] mt-4" />
        </div>

        {/* Editorial Split-Screen Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Authentic Personal Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col space-y-6"
          >
            <div className="card-carbon p-8 rounded-3xl border border-[#1769AA]/30 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#1769AA]/20 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-[#8FC9F5] uppercase tracking-widest">
                  DRIVER BIOGRAPHY
                </span>
                <span className="font-mono text-[11px] text-[#00A3E0]">VERIFIED DOSSIER</span>
              </div>

              {/* Authentic Personal Introduction */}
              <div className="space-y-4 text-[#F4F7FA]/90 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  “I am <strong className="font-semibold text-white">Sandeep Verma</strong>, a first-year Computer Science Engineering student specializing in <strong className="text-[#8FC9F5] font-semibold">Artificial Intelligence and Machine Learning</strong> at Newton School of Technology × ADYPU.
                </p>
                <p>
                  I love coding, solving problems, and exploring how technology can turn ideas into meaningful solutions.
                </p>
                <p>
                  I am currently developing my programming skills, exploring artificial intelligence, and building projects that help me learn through practical experience.”
                </p>
              </div>

              {/* Status Verification */}
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between flex-wrap gap-3 font-mono text-xs">
                <div className="flex items-center space-x-2 text-[#00A3E0]">
                  <CheckCircle2 size={16} />
                  <span>AUTHENTIC &amp; CONFIRMED CREDENTIALS</span>
                </div>
                <span className="text-[#8793A3]">ACADEMIC YEAR: FIRST YEAR</span>
              </div>
            </div>

            {/* Academic Dossier Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#0B1625]/70 border border-[#1769AA]/30 flex items-start space-x-4 shadow-lg">
                <div className="p-3 rounded-xl bg-[#1769AA]/20 text-[#8FC9F5]">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-[#8793A3] uppercase block">INSTITUTION</span>
                  <h4 className="text-sm font-semibold text-[#F4F7FA] mt-0.5">Newton School of Technology × ADYPU</h4>
                  <p className="text-xs text-[#8793A3] mt-1">Pune, Maharashtra</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0B1625]/70 border border-[#1769AA]/30 flex items-start space-x-4 shadow-lg">
                <div className="p-3 rounded-xl bg-[#1769AA]/20 text-[#8FC9F5]">
                  <Brain size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-[#8793A3] uppercase block">DEGREE &amp; MAJOR</span>
                  <h4 className="text-sm font-semibold text-[#F4F7FA] mt-0.5">B.Tech Computer Science</h4>
                  <p className="text-xs text-[#8FC9F5] mt-1">Spec: AI &amp; Machine Learning</p>
                </div>
              </div>
            </div>

            {/* Core Interests Grid */}
            <div>
              <span className="font-mono text-xs text-[#8793A3] tracking-[0.25em] uppercase block mb-3">
                AREAS OF ACTIVE INTEREST
              </span>
              <div className="grid grid-cols-2 gap-3">
                {interests.map((interest, idx) => {
                  const Icon = interest.icon;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => audioSystem.playHover()}
                      className="flex items-center space-x-3 p-3.5 rounded-xl bg-[#05080D] border border-white/10 hover:border-[#00A3E0]/60 transition-all group shadow-md"
                    >
                      <Icon size={17} className="text-[#00A3E0] group-hover:scale-110 transition-transform" />
                      <span className="text-xs text-[#F4F7FA] font-medium">{interest.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Strategic Pillars & Cockpit Telemetry Panels */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/10 font-mono text-xs text-[#8793A3]">
              <span>COCKPIT TELEMETRY PANELS</span>
              <span className="text-[#00A3E0]">3 CORE FOCUS AREAS</span>
            </div>

            {pillars.map((pillar, i) => (
              <div
                key={pillar.number}
                onMouseEnter={() => audioSystem.playHover()}
                className="group relative p-6 rounded-2xl bg-gradient-to-r from-[#0B1625]/90 to-[#05080D]/95 border border-[#1769AA]/25 hover:border-[#00A3E0]/70 transition-all duration-300 shadow-xl"
              >
                {/* Left Racing Line Accent */}
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[#00A3E0] to-transparent rounded-l-2xl group-hover:w-1.5 transition-all" />

                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#00A3E0] tracking-widest">
                      {pillar.number} — {pillar.title}
                    </span>
                    <h3 className="text-lg font-bold text-[#F4F7FA] mt-1 group-hover:text-[#8FC9F5] transition-colors font-display">
                      {pillar.tagline}
                    </h3>
                  </div>
                  <span className="font-condensed text-4xl font-black text-white/10 group-hover:text-white/25 transition-colors">
                    {pillar.number}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#8793A3] mt-3 leading-relaxed font-light">
                  {pillar.description}
                </p>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-[#8FC9F5]">
                  <span>DIAGNOSTIC: {pillar.metrics}</span>
                  <div className="flex space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00205B]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8FC9F5]" />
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
