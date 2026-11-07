import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import { Github, ExternalLink, ChevronRight, X, Cpu, Sparkles, CheckCircle2, Shield, Layers, Terminal, AlertTriangle, Activity, Disc3 } from 'lucide-react';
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
    <section id="projects" className="py-28 px-4 sm:px-6 lg:px-8 relative bg-[#05080D] overflow-hidden">
      {/* GIANT OVERSIZED BACKGROUND TYPOGRAPHY: "ENGINEERING IN MOTION" */}
      <div className="absolute top-1/4 left-0 w-full select-none pointer-events-none z-0 overflow-hidden flex flex-col items-center opacity-10">
        <span className="font-condensed text-[16vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          ENGINEERING
        </span>
        <span className="font-condensed text-[16vw] leading-none text-outline-subtle tracking-tight whitespace-nowrap -mt-6">
          IN MOTION
        </span>
      </div>

      {/* Ambient Radial Spotlights */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#1769AA]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-[#00A3E0]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header with Masked Kinetic Reveal */}
        <div className="flex flex-col items-start mb-20">
          <div className="flex items-center space-x-2 font-mono text-xs text-[#00A3E0] tracking-[0.3em] uppercase mb-3">
            <span className="w-2 h-0.5 bg-[#00A3E0]" />
            <span>03 // SHOWCASE VEHICLES</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl md:text-8xl font-black text-[#F4F7FA] tracking-tight uppercase"
            >
              MY ENGINEERING GARAGE.
            </motion.h2>
          </div>

          <p className="text-[#8793A3] text-sm sm:text-base mt-2 font-light">
            Ideas transformed into functional software.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-[#00A3E0] via-[#1769AA] to-[#8FC9F5] mt-4" />
        </div>

        {/* 3 DISTINCT PROJECT SHOWCASE COMPOSITIONS (Not identical cards!) */}
        <div className="space-y-24">

          {/* ============================================================== */}
          {/* PROJECT 01: FUTURIX — EDITORIAL CAREER SIMULATION CHASSIS */}
          {/* ============================================================== */}
          {(() => {
            const p = projects[0];
            return (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group relative rounded-3xl bg-gradient-to-br from-[#0B1625]/90 via-[#05080D]/95 to-[#0B1625]/70 border border-[#00A3E0]/30 hover:border-[#00A3E0]/70 transition-all duration-500 overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12"
              >
                {/* Top Racing Stripe Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00A3E0] via-[#1769AA] to-[#8FC9F5]" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  {/* Left Editorial Info */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="font-condensed text-4xl sm:text-5xl font-black text-[#00A3E0] tracking-tighter">
                        {p.number}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#00A3E0]/15 text-[#8FC9F5] border border-[#00A3E0]/30">
                        {p.modelCode}
                      </span>
                      <span className="font-mono text-xs text-[#8793A3] uppercase">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="font-condensed text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#8FC9F5] font-display mt-1">
                      {p.tagline}
                    </p>

                    <p className="text-xs sm:text-sm text-[#8793A3] mt-5 leading-relaxed font-light max-w-xl">
                      {p.summary}
                    </p>

                    {/* Features list */}
                    <div className="mt-6 space-y-2.5">
                      {p.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#F4F7FA]/90">
                          <CheckCircle2 size={16} className="text-[#00A3E0] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mt-6">
                      {p.technologies.map((t) => (
                        <span key={t} className="px-3 py-1 rounded-lg bg-[#05080D] border border-white/10 text-xs font-mono text-[#8FC9F5]">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => audioSystem.playClick()}
                          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#05080D] border border-[#00A3E0]/40 hover:border-[#00A3E0] text-xs font-mono text-[#F4F7FA] hover:text-[#00A3E0] transition-colors"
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
                            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#1769AA]/30 border border-[#00A3E0]/60 hover:bg-[#1769AA]/60 text-xs font-mono text-[#8FC9F5] hover:text-white transition-all shadow-[0_0_20px_rgba(0,163,224,0.4)]"
                          >
                            <ExternalLink size={14} />
                            <span>{p.demoLabel || "LIVE DEMO"}</span>
                          </a>
                        )}
                      </div>

                      <button
                        onClick={() => handleOpenDetail(p)}
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#00A3E0] hover:text-[#8FC9F5] font-semibold transition-colors"
                      >
                        <span>FULL SPECIFICATION</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Right Interactive Telemetry Radar */}
                  <div className="lg:col-span-5">
                    <div className="p-6 rounded-2xl bg-[#05080D]/95 border border-[#00A3E0]/30 shadow-inner relative overflow-hidden font-mono">
                      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs text-[#8793A3]">
                        <span className="flex items-center space-x-2">
                          <Activity size={14} className="text-[#00A3E0]" />
                          <span>AI STREAM EVALUATION</span>
                        </span>
                        <span className="text-[#00A3E0]">GEMMA 4 RUNNING</span>
                      </div>

                      {/* Interactive Radar Telemetry Bars */}
                      <div className="mt-5 space-y-3">
                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-[#F4F7FA]">Science PCM / Technical Logic</span>
                            <span className="text-[#00A3E0]">94% Match</span>
                          </div>
                          <div className="w-full h-1.5 bg-[#0B1625] rounded-full overflow-hidden">
                            <div className="w-[94%] h-full bg-gradient-to-r from-[#1769AA] to-[#00A3E0]" />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-[#F4F7FA]">AI &amp; Computational Systems</span>
                            <span className="text-[#8FC9F5]">91% Match</span>
                          </div>
                          <div className="w-full h-1.5 bg-[#0B1625] rounded-full overflow-hidden">
                            <div className="w-[91%] h-full bg-gradient-to-r from-[#00A3E0] to-[#8FC9F5]" />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className="text-[#F4F7FA]">Workplace Scenario Simulation</span>
                            <span className="text-white">Active</span>
                          </div>
                          <div className="w-full h-1.5 bg-[#0B1625] rounded-full overflow-hidden">
                            <div className="w-[85%] h-full bg-gradient-to-r from-[#00205B] to-[#1769AA]" />
                          </div>
                        </div>
                      </div>

                      {/* Contribution Box */}
                      <div className="mt-6 p-4 rounded-xl bg-[#0B1625] border border-[#00A3E0]/20">
                        <span className="text-[10px] text-[#00A3E0] uppercase tracking-wider block mb-1">
                          SANDEEP'S CONTRIBUTION
                        </span>
                        <p className="text-xs text-[#8793A3] font-sans leading-relaxed">
                          {p.contribution}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* ============================================================== */}
          {/* PROJECT 02: GHOSTCODE — CODE ARCHAEOLOGY TERMINAL COCKPIT */}
          {/* ============================================================== */}
          {(() => {
            const p = projects[1];
            return (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group relative rounded-3xl bg-gradient-to-bl from-[#05080D]/95 via-[#0B1625]/90 to-[#05080D]/95 border border-[#8FC9F5]/30 hover:border-[#8FC9F5]/70 transition-all duration-500 overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12"
              >
                {/* Top Racing Stripe Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8FC9F5] via-[#1769AA] to-[#00A3E0]" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  {/* Left Interactive IDE Terminal Preview */}
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div className="p-5 rounded-2xl bg-[#05080D] border border-white/10 font-mono text-xs shadow-2xl relative">
                      {/* Window Controls */}
                      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[11px] text-[#8793A3]">
                        <div className="flex space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#1769AA]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#8793A3]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#00A3E0]" />
                        </div>
                        <span className="text-[#8FC9F5]">legacy_resurrect.py (AST)</span>
                      </div>

                      {/* Code Snippet */}
                      <div className="mt-4 space-y-1.5 text-[11px] leading-relaxed">
                        <div className="text-[#8793A3]"># 1. Python 2 Legacy Detected</div>
                        <div className="text-red-400">- for i in xrange(100): print i</div>
                        <div className="text-[#8793A3]"># 2. Gemma 4 AST Modernization</div>
                        <div className="text-emerald-400">+ for i in range(100): print(i)</div>
                        <div className="mt-3 text-[10px] text-[#8793A3]">
                          ✓ Static Metrics: 0 Cloud Transmission
                        </div>
                        <div className="text-[10px] text-[#00A3E0]">
                          ✓ Local Ollama Port: 11434 Connected
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-[#8793A3]">
                        <span>AST PARSER: PYTHON 3.12</span>
                        <span className="text-[#8FC9F5]">SANDBOXED</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Project Description */}
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="font-condensed text-4xl sm:text-5xl font-black text-[#8FC9F5] tracking-tighter">
                        {p.number}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#8FC9F5]/15 text-[#8FC9F5] border border-[#8FC9F5]/30">
                        {p.modelCode}
                      </span>
                      <span className="font-mono text-xs text-[#8793A3] uppercase">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="font-condensed text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#8FC9F5] font-display mt-1">
                      {p.tagline}
                    </p>

                    <p className="text-xs sm:text-sm text-[#8793A3] mt-5 leading-relaxed font-light max-w-xl">
                      {p.summary}
                    </p>

                    {/* Features list */}
                    <div className="mt-6 space-y-2.5">
                      {p.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#F4F7FA]/90">
                          <CheckCircle2 size={16} className="text-[#8FC9F5] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mt-6">
                      {p.technologies.map((t) => (
                        <span key={t} className="px-3 py-1 rounded-lg bg-[#05080D] border border-white/10 text-xs font-mono text-[#8FC9F5]">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => audioSystem.playClick()}
                        className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#05080D] border border-[#8FC9F5]/40 hover:border-[#8FC9F5] text-xs font-mono text-[#F4F7FA] hover:text-[#8FC9F5] transition-colors"
                      >
                        <Github size={15} />
                        <span>GITHUB REPO</span>
                      </a>

                      <button
                        onClick={() => handleOpenDetail(p)}
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#8FC9F5] hover:text-white font-semibold transition-colors"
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
          {/* PROJECT 03: LIFELINK AI — HIGH-URGENCY MULTI-ROLE COMMAND RADAR */}
          {/* ============================================================== */}
          {(() => {
            const p = projects[2];
            return (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group relative rounded-3xl bg-gradient-to-br from-[#0B1625]/90 via-[#05080D]/95 to-[#0B1625]/70 border border-[#00A3E0]/30 hover:border-[#8FC9F5]/70 transition-all duration-500 overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12"
              >
                {/* Top Racing Stripe Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00A3E0] via-[#1769AA] to-[#8FC9F5]" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  {/* Left Editorial Info */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="font-condensed text-4xl sm:text-5xl font-black text-[#8FC9F5] tracking-tighter">
                        {p.number}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#00A3E0]/15 text-[#8FC9F5] border border-[#00A3E0]/30">
                        {p.modelCode}
                      </span>
                      <span className="font-mono text-xs text-[#8793A3] uppercase">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="font-condensed text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#8FC9F5] font-display mt-1">
                      {p.tagline}
                    </p>

                    <p className="text-xs sm:text-sm text-[#8793A3] mt-5 leading-relaxed font-light max-w-xl">
                      {p.summary}
                    </p>

                    {/* Features list */}
                    <div className="mt-6 space-y-2.5">
                      {p.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#F4F7FA]/90">
                          <CheckCircle2 size={16} className="text-[#00A3E0] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mt-6">
                      {p.technologies.map((t) => (
                        <span key={t} className="px-3 py-1 rounded-lg bg-[#05080D] border border-white/10 text-xs font-mono text-[#8FC9F5]">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => audioSystem.playClick()}
                        className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#05080D] border border-[#00A3E0]/40 hover:border-[#8FC9F5] text-xs font-mono text-[#F4F7FA] hover:text-[#00A3E0] transition-colors"
                      >
                        <Github size={15} />
                        <span>GITHUB REPO</span>
                      </a>

                      <button
                        onClick={() => handleOpenDetail(p)}
                        className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#8FC9F5] hover:text-white font-semibold transition-colors"
                      >
                        <span>FULL SPECIFICATION</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Right Emergency 6-Role Command Monitor */}
                  <div className="lg:col-span-5">
                    <div className="p-6 rounded-2xl bg-[#05080D]/95 border border-[#00A3E0]/30 shadow-inner font-mono text-xs">
                      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[11px] text-[#8793A3]">
                        <span className="flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-[#00A3E0] animate-ping" />
                          <span className="text-white font-bold">LIVE TRIAGE RADAR</span>
                        </span>
                        <span className="text-[#8FC9F5]">SUB-SECOND GROQ</span>
                      </div>

                      <div className="mt-4 space-y-2.5 text-[11px]">
                        <div className="p-2.5 rounded-lg bg-[#0B1625] flex justify-between items-center border border-white/5">
                          <span>PUBLIC USER SOS</span>
                          <span className="text-[#00A3E0]">QR MEDICAL ID</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#0B1625] flex justify-between items-center border border-white/5">
                          <span>HOSPITAL ER</span>
                          <span className="text-emerald-400">BED CAPACITY MATCH</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#0B1625] flex justify-between items-center border border-white/5">
                          <span>AMBULANCE DISPATCH</span>
                          <span className="text-amber-400">ROUTE DISPATCH</span>
                        </div>
                      </div>

                      <div className="mt-5 p-3 rounded-xl bg-[#0B1625] border border-[#00A3E0]/20">
                        <span className="text-[10px] text-[#00A3E0] uppercase tracking-wider block mb-1">
                          COLLABORATIVE SPRINT
                        </span>
                        <p className="text-xs text-[#8793A3] font-sans leading-relaxed">
                          {p.contribution}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

        </div>
      </div>

      {/* DETAILED PROJECT MODAL DRAWER */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#05080D] border border-[#00A3E0]/60 rounded-3xl p-6 sm:p-10 shadow-[0_0_90px_rgba(0,163,224,0.35)] text-[#F4F7FA]"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseDetail}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#0B1625] border border-white/10 hover:border-[#00A3E0] text-[#8793A3] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="flex items-center space-x-3 mb-2 font-mono text-xs text-[#00A3E0]">
                <span>PROJECT {selectedProject.number}</span>
                <span>•</span>
                <span>{selectedProject.modelCode}</span>
              </div>
              <h3 className="font-condensed text-4xl sm:text-5xl font-black text-white uppercase mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-[#8FC9F5] font-mono mb-6">
                {selectedProject.tagline}
              </p>

              {/* Problem Solved */}
              <div className="mb-6 p-5 rounded-2xl bg-[#0B1625]/80 border border-white/10">
                <span className="font-mono text-xs text-[#00A3E0] uppercase block mb-1">
                  PROBLEM STATEMENT &amp; PURPOSE
                </span>
                <p className="text-xs sm:text-sm text-[#8793A3] leading-relaxed">
                  {selectedProject.problemSolved}
                </p>
              </div>

              {/* Key Features List */}
              <div className="mb-6">
                <span className="font-mono text-xs text-[#8FC9F5] uppercase tracking-wider block mb-3">
                  COMPLETE FEATURE SUITE
                </span>
                <div className="space-y-2.5">
                  {selectedProject.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-[#F4F7FA]/90">
                      <CheckCircle2 size={16} className="text-[#00A3E0] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confirmed Contribution */}
              <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-[#1769AA]/25 to-[#0B1625] border border-[#1769AA]/40">
                <span className="font-mono text-xs text-[#00A3E0] uppercase block mb-1">
                  AUTHENTIC DEVELOPER CONTRIBUTION
                </span>
                <p className="text-xs sm:text-sm text-[#F4F7FA] leading-relaxed">
                  {selectedProject.contribution}
                </p>
              </div>

              {/* Technologies */}
              <div className="mb-8">
                <span className="font-mono text-xs text-[#8793A3] uppercase block mb-2">
                  FULL TECHNOLOGY STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-lg bg-[#0B1625] border border-white/10 text-xs font-mono text-[#8FC9F5]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer Links */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#1769AA] to-[#00A3E0] text-white text-xs font-mono tracking-wider font-semibold"
                >
                  <Github size={15} />
                  <span>VIEW ON GITHUB</span>
                </a>

                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#0B1625] border border-[#00A3E0] text-[#8FC9F5] text-xs font-mono tracking-wider hover:bg-[#00A3E0]/20 font-semibold"
                  >
                    <ExternalLink size={15} />
                    <span>{selectedProject.demoLabel || "LIVE DEMO"}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
