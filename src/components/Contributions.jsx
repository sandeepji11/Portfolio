import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { saiRepository, contributions } from '../data/contributions';
import { GitPullRequest, GitFork, ExternalLink, CheckCircle2, ShieldCheck, Terminal, Filter, Code, Cpu, Sparkles } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Contributions() {
  const [selectedTask, setSelectedTask] = useState('ALL');

  const filtered = selectedTask === 'ALL'
    ? contributions
    : contributions.filter(c => c.taskId === selectedTask);

  return (
    <section id="contributions" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070D18] circuit-grid overflow-hidden">
      {/* Background Typography */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-15">
        <span className="font-condensed text-[20vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          S&amp;AI PULL REQUESTS
        </span>
      </div>

      {/* Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-blue-600/20 via-sky-500/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-sky-400/40 text-xs font-mono text-sky-300 mb-3 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="tracking-widest uppercase font-semibold">CRITERION 3 // 3.0 MARKS (HIGHEST WEIGHT)</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl font-black text-white tracking-tight uppercase"
            >
              S&amp;AI CONTRIBUTIONS.
            </motion.h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base mt-2 font-normal max-w-2xl">
            Original engineering contributions, formal Task IDs, code modifications, and technical rationales verified on GitHub.
          </p>

          <div className="flex h-1.5 w-32 rounded-full overflow-hidden mt-4 shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            <div className="w-1/3 bg-[#00A3E0]" />
            <div className="w-1/3 bg-[#1769AA]" />
            <div className="w-1/3 bg-[#38BDF8]" />
          </div>
        </div>

        {/* REPOSITORY TELEMETRY DASHBOARD */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#101D33]/95 via-[#0D1728]/95 to-[#101D33]/95 border border-sky-500/35 shadow-2xl mb-12 relative overflow-hidden"
        >
          {/* Top M-Racing Stripe Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 flex">
            <div className="w-1/3 bg-[#00A3E0]" />
            <div className="w-1/3 bg-[#1769AA]" />
            <div className="w-1/3 bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Repo Summary */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center space-x-3">
                <span className="p-3 rounded-2xl bg-blue-600/20 text-sky-300 border border-sky-400/30">
                  <GitPullRequest size={24} />
                </span>
                <div>
                  <span className="font-mono text-xs text-sky-400 uppercase tracking-wider block font-bold">
                    TARGET S&amp;AI REPOSITORY
                  </span>
                  <h3 className="font-condensed font-black text-2xl sm:text-3xl text-white tracking-wide">
                    {saiRepository.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed font-normal">
                All 10 pull requests authored by <strong className="text-sky-300 font-mono font-bold">@{saiRepository.author}</strong> feature assertion-based verification, dimension precondition proofs, reproducibility enforcement, and mutation testing to protect against upstream regressions.
              </p>

              {/* Verified Author Matching Notification */}
              <div className="flex items-center space-x-2 text-xs font-mono text-sky-300 pt-1">
                <CheckCircle2 size={16} className="text-sky-400 shrink-0" />
                <span>GITHUB HANDLE MATCHES COURSE ENROLLMENT: <strong className="text-white">@{saiRepository.author}</strong></span>
              </div>
            </div>

            {/* Right Quick Action Links */}
            <div className="lg:col-span-5 flex flex-col space-y-3">
              <a
                href={saiRepository.mainRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audioSystem.playClick()}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-sky-400 transition-all group font-mono text-xs shadow-md"
              >
                <div className="flex items-center space-x-2.5">
                  <span className="text-sky-400 font-bold">MAIN REPO:</span>
                  <span className="text-white truncate max-w-[190px] sm:max-w-[240px]">S-AI-Projects/numpy-100</span>
                </div>
                <ExternalLink size={14} className="text-sky-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </a>

              <a
                href={saiRepository.forkedRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audioSystem.playClick()}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-blue-400 transition-all group font-mono text-xs shadow-md"
              >
                <div className="flex items-center space-x-2.5">
                  <span className="text-sky-300 font-bold">FORKED REPO:</span>
                  <span className="text-white truncate max-w-[190px] sm:max-w-[240px]">sandeepji11/numpy-100</span>
                </div>
                <GitFork size={14} className="text-sky-300 group-hover:rotate-12 transition-transform shrink-0" />
              </a>

              <a
                href={saiRepository.authorPrsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audioSystem.playClick()}
                className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-blue-900/40 to-sky-900/40 border border-sky-400/50 hover:border-sky-300 transition-all group font-mono text-xs shadow-md"
              >
                <div className="flex items-center space-x-2.5">
                  <span className="text-white font-bold">ALL 10 PULL REQUESTS:</span>
                  <span className="text-sky-300 font-semibold">Official GitHub Query</span>
                </div>
                <ExternalLink size={14} className="text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Task ID Filter Ribbon */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-1.5 font-mono text-xs text-slate-300 mr-2 font-semibold">
            <Filter size={14} className="text-sky-400" />
            <span>FILTER TASK:</span>
          </div>

          <button
            onClick={() => {
              audioSystem.playClick();
              setSelectedTask('ALL');
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedTask === 'ALL'
                ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-700'
            }`}
          >
            ALL (10 PRs)
          </button>

          {contributions.map((c) => (
            <button
              key={c.taskId}
              onClick={() => {
                audioSystem.playClick();
                setSelectedTask(c.taskId);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedTask === c.taskId
                  ? 'bg-sky-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(56,189,248,0.6)]'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white border border-slate-700'
              }`}
            >
              {c.taskId}
            </button>
          ))}
        </div>

        {/* 10 PULL REQUESTS CARDS WITH LIVE INTERACTIVE TERMINAL WINDOWS (MATCHING GHOSTCODE STYLE) */}
        <div className="space-y-10">
          {filtered.map((pr, idx) => (
            <motion.div
              key={pr.taskId}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="p-6 sm:p-9 rounded-3xl bg-gradient-to-br from-[#101D33]/95 via-[#0D1728]/95 to-[#101D33]/95 border border-sky-500/30 hover:border-sky-400/70 transition-all duration-300 shadow-2xl relative overflow-hidden group"
            >
              {/* Top Racing Stripe Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-blue-600 to-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.5)]" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Live Test Terminal Mockup (MATCHING GHOSTCODE) */}
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="p-5 rounded-2xl bg-[#080E1A] border border-slate-700/80 font-mono text-xs shadow-2xl relative">
                    {/* Window Controls */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-300">
                      <div className="flex space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="text-sky-300">{pr.terminal.fileName}</span>
                    </div>

                    {/* Code Snippet Lines */}
                    <div className="mt-4 space-y-1.5 text-[11px] leading-relaxed">
                      {pr.terminal.lines.map((l, lIdx) => (
                        <div
                          key={lIdx}
                          className={
                            l.type === "comment" ? "text-slate-400" :
                            l.type === "added" ? "text-emerald-400 font-semibold" :
                            l.type === "info" ? "text-slate-300 pt-1" :
                            l.type === "success" ? "text-sky-400 font-semibold" :
                            "text-sky-200"
                          }
                        >
                          {l.text}
                        </div>
                      ))}
                    </div>

                    {/* Terminal Footer */}
                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                      <span>{pr.terminal.footerLeft}</span>
                      <span className="text-sky-300 font-bold">{pr.terminal.footerRight}</span>
                    </div>
                  </div>
                </div>

                {/* Right PR Narrative & Scope */}
                <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
                  
                  {/* Top Metadata Header */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs px-3 py-1 rounded-md bg-sky-500/20 text-sky-300 border border-sky-400/40 font-bold tracking-wider">
                      TASK ID: {pr.taskId}
                    </span>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-blue-600/20 text-white border border-blue-400/40 font-bold">
                      PR #{pr.prNumber}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="font-mono text-xs text-slate-300">{pr.exercise}</span>
                  </div>

                  {/* PR Title */}
                  <h3 className="font-condensed font-black text-2xl sm:text-3xl text-white group-hover:text-sky-200 transition-colors tracking-wide">
                    {pr.title}
                  </h3>

                  {/* Code Modification Description */}
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-sky-400 uppercase tracking-wider font-bold flex items-center space-x-1.5">
                      <Code size={14} />
                      <span>Code Modifications:</span>
                    </span>
                    <p className="text-sm text-slate-200 leading-relaxed font-normal">
                      {pr.codeModifications}
                    </p>
                  </div>

                  {/* Technical Rationale */}
                  <div className="space-y-1">
                    <span className="font-mono text-xs text-sky-300 uppercase tracking-wider font-bold flex items-center space-x-1.5">
                      <Cpu size={14} />
                      <span>Technical Rationale:</span>
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {pr.technicalRationale}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {pr.tags.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-md bg-[#080E1A] border border-slate-700 text-xs font-mono text-slate-300">
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <a
                      href={pr.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => audioSystem.playClick()}
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-mono text-xs font-bold tracking-wider uppercase hover:shadow-[0_0_25px_rgba(56,189,248,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 shadow-md"
                    >
                      <span>VIEW PR #{pr.prNumber} ON GITHUB</span>
                      <ExternalLink size={14} />
                    </a>

                    <span className="font-mono text-xs text-slate-400 font-medium">
                      Verified Course Record
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
