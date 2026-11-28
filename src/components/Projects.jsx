import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import { Github, ExternalLink, ChevronRight, X, CheckCircle2, Layers, Cpu, UserCheck, BookOpen, Terminal, Sparkles, Activity } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenDetail = (project) => {
    audioSystem.playClick();
    setSelectedProject(project);
  };

  const handleCloseDetail = () => {
    audioSystem.playClick();
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070D18] circuit-grid overflow-hidden">
      {/* Background Typography */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-15">
        <span className="font-condensed text-[22vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          PROJECTS
        </span>
      </div>

      {/* Ambient Radial Spotlights */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-sky-400/40 text-xs font-mono text-sky-300 mb-3 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="tracking-widest uppercase font-semibold">CRITERION 4 // 2.5 MARKS</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl font-black text-white tracking-tight uppercase"
            >
              TECHNICAL PROJECTS.
            </motion.h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base mt-2 font-normal max-w-2xl">
            Interactive software architectures combining local AI inference, privacy-first developer tools, and real-time platforms.
          </p>

          <div className="flex h-1.5 w-32 rounded-full overflow-hidden mt-4 shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            <div className="w-1/3 bg-[#00A3E0]" />
            <div className="w-1/3 bg-[#1769AA]" />
            <div className="w-1/3 bg-[#38BDF8]" />
          </div>
        </div>

        {/* 3 DISTINCT PROJECT SHOWCASE CARDS (MATCHING GHOSTCODE SCREENSHOT) */}
        <div className="space-y-16">

          {/* ============================================================== */}
          {/* PROJECT 01: FUTURIX */}
          {/* ============================================================== */}
          {(() => {
            const p = projects[0];
            return (
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="group relative rounded-3xl bg-gradient-to-br from-[#101D33]/95 via-[#0D1728]/95 to-[#101D33]/95 border border-sky-500/30 hover:border-sky-400/70 transition-all duration-300 overflow-hidden shadow-2xl p-6 sm:p-10"
              >
                {/* Top Racing Stripe Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-blue-600 to-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.5)]" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Interactive IDE Terminal Preview */}
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-700/80 font-mono text-xs shadow-2xl relative">
                      {/* Window Controls */}
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-300">
                        <div className="flex space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="text-sky-300">futurix_stream_engine.py (Ollama)</span>
                      </div>

                      {/* Terminal Code Snippet */}
                      <div className="mt-4 space-y-2 text-[11px] leading-relaxed">
                        <div className="text-slate-400"># 1. Student Evaluation Input</div>
                        <div className="text-sky-300">&gt; student.aptitude = ["Math", "AI", "Algorithmic Logic"]</div>
                        <div className="text-slate-400"># 2. Local Gemma 4 Roadmap Synthesis</div>
                        <div className="text-emerald-400">+ gemma4.generate_roadmap(milestones=5)</div>
                        <div className="text-slate-300">✓ Zero Cloud Leakage: 100% Local Storage</div>
                        <div className="text-sky-400">✓ Local Ollama Port: 11434 Connected</div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span>MODEL: GEMMA 4 (OLLAMA)</span>
                        <span className="text-sky-300 font-bold">LOCAL SECURE</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-condensed text-4xl sm:text-5xl font-black text-sky-400 tracking-tighter">
                        {p.number}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-blue-900/40 text-sky-300 border border-sky-400/30 font-semibold">
                        {p.modelCode}
                      </span>
                      <span className="font-mono text-xs text-slate-400 uppercase">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="font-condensed text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-sky-300 font-display">
                      {p.tagline}
                    </p>

                    <p className="text-sm text-slate-200 leading-relaxed font-normal">
                      An AI-powered career exploration platform built for students to evaluate academic streams, simulate professions, and build checklist roadmaps using local open-weight Gemma 4 models without commercial advertising bias.
                    </p>

                    {/* Features list */}
                    <div className="space-y-2 pt-1">
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>AI Stream Decision Trees matching subjects and competencies</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>Workplace Scenario Simulations placing students in real decisions</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>Zero-Cloud local persistence with Ollama inference pipelines</span>
                      </div>
                    </div>

                    {/* Individual Role Pill */}
                    <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#080E1A] border border-slate-700 text-xs font-mono text-slate-300">
                      <UserCheck size={14} className="text-sky-400" />
                      <span><strong>Role:</strong> Lead Frontend Engineer &amp; System Co-Architect</span>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {(p.techStack || p.technologies || []).map((t) => (
                        <span key={t} className="px-3 py-1 rounded-md bg-[#080E1A] border border-slate-700 text-xs font-mono text-white">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => audioSystem.playClick()}
                          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#080E1A] border border-slate-700 hover:border-sky-400 text-xs font-mono text-white hover:text-sky-300 transition-all shadow-md font-semibold"
                        >
                          <Github size={15} />
                          <span>GITHUB REPO</span>
                        </a>

                        {p.demoUrl && (
                          <a
                            href={p.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => audioSystem.playClick()}
                            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-900/30 border border-sky-400/50 hover:bg-blue-900/50 text-xs font-mono text-sky-200 hover:text-white transition-all shadow-sm"
                          >
                            <ExternalLink size={14} />
                            <span>{p.demoLabel || "LIVE DEMO"}</span>
                          </a>
                        )}
                      </div>

                      <button
                        onClick={() => handleOpenDetail(p)}
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 font-bold transition-colors"
                      >
                        <span>FULL SPECIFICATION</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* ============================================================== */}
          {/* PROJECT 02: GHOSTCODE (EXACT MATCH TO USER'S SCREENSHOT) */}
          {/* ============================================================== */}
          {(() => {
            const p = projects[1];
            return (
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="group relative rounded-3xl bg-gradient-to-br from-[#101D33]/95 via-[#0D1728]/95 to-[#101D33]/95 border border-sky-500/30 hover:border-sky-400/70 transition-all duration-300 overflow-hidden shadow-2xl p-6 sm:p-10"
              >
                {/* Top Racing Stripe Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-blue-600 to-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.5)]" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Interactive IDE Terminal Preview (EXACT USER SCREENSHOT) */}
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-700/80 font-mono text-xs shadow-2xl relative">
                      {/* Window Controls */}
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-300">
                        <div className="flex space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="text-sky-300">legacy_resurrect.py (AST)</span>
                      </div>

                      {/* Code Snippet */}
                      <div className="mt-4 space-y-1.5 text-[11px] leading-relaxed">
                        <div className="text-slate-400"># 1. Python 2 Legacy Detected</div>
                        <div className="text-red-400">- for i in xrange(100): print i</div>
                        <div className="text-slate-400"># 2. Gemma 4 AST Modernization</div>
                        <div className="text-emerald-400">+ for i in range(100): print(i)</div>
                        <div className="mt-3 text-[10px] text-slate-300">
                          ✓ Static Metrics: 0 Cloud Transmission
                        </div>
                        <div className="text-[10px] text-sky-400">
                          ✓ Local Ollama Port: 11434 Connected
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span>AST PARSER: PYTHON 3.12</span>
                        <span className="text-sky-300 font-bold">SANDBOXED</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-condensed text-4xl sm:text-5xl font-black text-sky-400 tracking-tighter">
                        {p.number}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-blue-900/40 text-sky-300 border border-sky-400/30 font-semibold">
                        {p.modelCode}
                      </span>
                      <span className="font-mono text-xs text-slate-400 uppercase">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="font-condensed text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-sky-300 font-display">
                      {p.tagline}
                    </p>

                    <p className="text-sm text-slate-200 leading-relaxed font-normal">
                      A privacy-centric, local-first code archaeology workspace. Developers paste legacy source or upload files up to 100KB to generate plain-language explanations, structural breakdowns, and safe modernization without cloud leakage.
                    </p>

                    {/* Features list */}
                    <div className="space-y-2 pt-1">
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>Code Resurrection: summaries, function breakdown, and evidence-based legacy notes</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>Code Archaeologist: execution flow, dependencies, and maintainability heuristics</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>Modernization Lab: AI-guided modern refactoring with unexecuted sandboxing</span>
                      </div>
                    </div>

                    {/* Individual Role Pill */}
                    <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#080E1A] border border-slate-700 text-xs font-mono text-slate-300">
                      <UserCheck size={14} className="text-sky-400" />
                      <span><strong>Role:</strong> Sole Creator &amp; Lead Engineer — Python AST &amp; UI Architecture</span>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {(p.techStack || p.technologies || []).map((t) => (
                        <span key={t} className="px-3 py-1 rounded-md bg-[#080E1A] border border-slate-700 text-xs font-mono text-white">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => audioSystem.playClick()}
                          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#080E1A] border border-slate-700 hover:border-sky-400 text-xs font-mono text-white hover:text-sky-300 transition-all shadow-md font-semibold"
                        >
                          <Github size={15} />
                          <span>GITHUB REPO</span>
                        </a>

                        <a
                          href={p.documentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => audioSystem.playClick()}
                          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-900/30 border border-sky-400/50 hover:bg-blue-900/50 text-xs font-mono text-sky-200 hover:text-white transition-all shadow-sm"
                        >
                          <BookOpen size={14} />
                          <span>DOCUMENTATION</span>
                        </a>
                      </div>

                      <button
                        onClick={() => handleOpenDetail(p)}
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 font-bold transition-colors"
                      >
                        <span>FULL SPECIFICATION</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* ============================================================== */}
          {/* PROJECT 03: LIFELINK AI */}
          {/* ============================================================== */}
          {(() => {
            const p = projects[2];
            return (
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="group relative rounded-3xl bg-gradient-to-br from-[#101D33]/95 via-[#0D1728]/95 to-[#101D33]/95 border border-sky-500/30 hover:border-sky-400/70 transition-all duration-300 overflow-hidden shadow-2xl p-6 sm:p-10"
              >
                {/* Top Racing Stripe Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-blue-600 to-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.5)]" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Interactive IDE Terminal Preview */}
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-700/80 font-mono text-xs shadow-2xl relative">
                      {/* Window Controls */}
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-300">
                        <div className="flex space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="text-sky-300">lifelink_dispatch.json (Realtime)</span>
                      </div>

                      {/* Code Snippet */}
                      <div className="mt-4 space-y-2 text-[11px] leading-relaxed">
                        <div className="text-slate-400"># 1. Live Emergency Severity Assessment</div>
                        <div className="text-amber-300">&gt; triage_severity: "CRITICAL" [Score: 0.94]</div>
                        <div className="text-slate-400"># 2. Bed Routing &amp; Ambulance Dispatch</div>
                        <div className="text-emerald-400">+ dispatch_nearest_hospital(distance="3.2 km")</div>
                        <div className="text-slate-300">✓ Volunteer Network: 2 Responders Assigned</div>
                        <div className="text-sky-400">✓ Firestore Sync Latency: 14ms (Sub-Second)</div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span>ENGINE: GROQ LLM + FIRESTORE</span>
                        <span className="text-sky-300 font-bold">REALTIME SYNC</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-condensed text-4xl sm:text-5xl font-black text-sky-400 tracking-tighter">
                        {p.number}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-blue-900/40 text-sky-300 border border-sky-400/30 font-semibold">
                        {p.modelCode}
                      </span>
                      <span className="font-mono text-xs text-slate-400 uppercase">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="font-condensed text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-sky-300 font-display">
                      {p.tagline}
                    </p>

                    <p className="text-sm text-slate-200 leading-relaxed font-normal">
                      An emergency response network uniting 6 key stakeholders—Patients, Hospitals, Ambulance Drivers, Volunteers, Families, and Dispatchers—powered by live AI triage and real-time database synchronization.
                    </p>

                    {/* Features list */}
                    <div className="space-y-2 pt-1">
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>AI Emergency Severity Detection via low-latency Groq LLM inference</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>Sub-second hospital bed distance recommendation with triage reasoning</span>
                      </div>
                      <div className="flex items-start space-x-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 size={16} className="text-sky-400 shrink-0 mt-0.5" />
                        <span>Real-time synchronized status timeline across 6 stakeholder dashboards</span>
                      </div>
                    </div>

                    {/* Individual Role Pill */}
                    <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#080E1A] border border-slate-700 text-xs font-mono text-slate-300">
                      <UserCheck size={14} className="text-sky-400" />
                      <span><strong>Role:</strong> Core Frontend &amp; Emergency State Workflow Developer (5-Member Sprint)</span>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {(p.techStack || p.technologies || []).map((t) => (
                        <span key={t} className="px-3 py-1 rounded-md bg-[#080E1A] border border-slate-700 text-xs font-mono text-white">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => audioSystem.playClick()}
                          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#080E1A] border border-slate-700 hover:border-sky-400 text-xs font-mono text-white hover:text-sky-300 transition-all shadow-md font-semibold"
                        >
                          <Github size={15} />
                          <span>GITHUB REPO</span>
                        </a>

                        <a
                          href={p.documentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => audioSystem.playClick()}
                          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-900/30 border border-sky-400/50 hover:bg-blue-900/50 text-xs font-mono text-sky-200 hover:text-white transition-all shadow-sm"
                        >
                          <BookOpen size={14} />
                          <span>DOCUMENTATION</span>
                        </a>
                      </div>

                      <button
                        onClick={() => handleOpenDetail(p)}
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 font-bold transition-colors"
                      >
                        <span>FULL SPECIFICATION</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </div>
      </div>

      {/* FULL SPECIFICATION MODAL (FOR DEEP TECHNICAL RUBRIC EVALUATION) */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0B1424] border border-sky-500/40 p-6 sm:p-10 shadow-2xl space-y-6 text-left"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseDetail}
                className="absolute top-6 right-6 p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                <span className="font-condensed text-4xl font-black text-sky-400">
                  {selectedProject.number}
                </span>
                <div>
                  <h3 className="font-condensed font-black text-3xl text-white uppercase">
                    {selectedProject.title} — TECHNICAL SPECIFICATION
                  </h3>
                  <span className="font-mono text-xs text-sky-400 font-semibold">
                    {selectedProject.modelCode} • {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* Rubric Breakdown */}
              <div className="space-y-6 text-sm">
                <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-800 space-y-2">
                  <span className="font-mono text-xs text-sky-400 font-bold uppercase flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    <span>1. PROBLEM STATEMENT</span>
                  </span>
                  <p className="text-slate-200 leading-relaxed font-normal">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-800 space-y-2">
                  <span className="font-mono text-xs text-sky-300 font-bold uppercase flex items-center space-x-2">
                    <Layers size={14} />
                    <span>2. SOLUTION ARCHITECTURE</span>
                  </span>
                  <p className="text-slate-200 leading-relaxed font-normal">
                    {selectedProject.solutionArchitecture}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-800 space-y-3">
                  <span className="font-mono text-xs text-white font-bold uppercase flex items-center space-x-2">
                    <Cpu size={14} className="text-sky-400" />
                    <span>3. TECH STACK USED</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(selectedProject.techStack || selectedProject.technologies || []).map(tech => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-[#101D33] border border-sky-500/30 text-xs font-mono text-white font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-800 space-y-2">
                  <span className="font-mono text-xs text-sky-400 font-bold uppercase flex items-center space-x-2">
                    <UserCheck size={14} />
                    <span>4. INDIVIDUAL CONTRIBUTION &amp; ROLE</span>
                  </span>
                  <p className="text-slate-200 leading-relaxed font-normal">
                    {selectedProject.individualContribution}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-xs text-sky-300 font-bold uppercase">
                    5. REPOSITORY &amp; VERIFICATION LINKS
                  </span>
                  <div className="flex items-center space-x-3">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-sky-400 text-xs font-mono text-white"
                    >
                      <Github size={14} />
                      <span>REPOSITORY</span>
                      <ExternalLink size={12} />
                    </a>
                    <a
                      href={selectedProject.documentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-900/40 border border-sky-400/40 text-xs font-mono text-sky-200"
                    >
                      <BookOpen size={14} />
                      <span>DOCUMENTATION</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
