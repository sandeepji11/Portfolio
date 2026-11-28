import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import { Terminal, Code, Palette, GitBranch, FolderGit2, Laptop, Cpu, Compass, Activity, ShieldCheck, ExternalLink, Sparkles } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

const iconMap = {
  Terminal,
  Code,
  Palette,
  GitBranch,
  FolderGit2,
  Laptop,
  Cpu,
  Compass,
  Activity,
  ShieldCheck
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = [
    "ALL",
    "PROGRAMMING",
    "SCIENTIFIC COMPUTING & LIBRARIES",
    "WEB DEVELOPMENT",
    "DEVELOPER TOOLS & VERSION CONTROL"
  ];

  const filteredCategories = activeCategory === "ALL"
    ? skillCategories
    : skillCategories.filter(c => c.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070D18] circuit-grid overflow-hidden">
      {/* Background Typography */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-15">
        <span className="font-condensed text-[24vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          SKILLS
        </span>
      </div>

      {/* Ambient Luminous Lights */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-600/20 via-sky-500/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-sky-400/40 text-xs font-mono text-sky-300 mb-3 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="tracking-widest uppercase font-semibold">CRITERION 2 // 1.5 MARKS</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl font-black text-white tracking-tight uppercase"
            >
              TECHNICAL SKILLS.
            </motion.h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base mt-2 font-normal max-w-2xl">
            Categorized technical skills with direct evidence links to applied project code and course pull requests.
          </p>

          <div className="flex h-1.5 w-32 rounded-full overflow-hidden mt-4 shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            <div className="w-1/3 bg-[#00A3E0]" />
            <div className="w-1/3 bg-[#1769AA]" />
            <div className="w-1/3 bg-[#8FC9F5]" />
          </div>
        </div>

        {/* Filter Tabs & Verification Badge */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-700/60">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  audioSystem.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold shadow-[0_0_20px_rgba(56,189,248,0.4)]'
                    : 'bg-slate-900/80 border border-slate-700/70 text-slate-300 hover:text-white hover:border-sky-400/50'
                }`}
              >
                {cat === "ALL" ? "ALL SKILLS" : cat.split("&")[0].trim()}
              </button>
            ))}
          </div>

          {/* Verification Badge */}
          <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-sky-400/40 font-mono text-xs text-sky-300 shadow-md">
            <ShieldCheck size={16} className="text-sky-400" />
            <span>SUBSTANTIATED WITH DIRECT CODE HYPERLINKS</span>
          </div>
        </div>

        {/* Skill Groups */}
        <div className="space-y-12">
          {filteredCategories.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="space-y-5"
            >
              {/* Category Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <span className="w-2 h-6 bg-sky-400 rounded-full shadow-[0_0_10px_#38BDF8]" />
                  <h3 className="font-condensed font-black text-2xl text-white tracking-wide uppercase">
                    {group.category}
                  </h3>
                </div>
                <div className="flex items-center space-x-2 font-mono text-xs text-slate-300">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-900/40 text-sky-300 border border-sky-400/30">
                    {group.badge}
                  </span>
                  <span className="hidden sm:inline text-slate-400">• {group.description}</span>
                </div>
              </div>

              {/* Skill Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {group.skills.map((skill) => {
                  const Icon = iconMap[skill.icon] || Code;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className="p-6 rounded-2xl bg-gradient-to-br from-[#101D33]/95 via-[#0D1728]/95 to-[#101D33]/95 border border-sky-500/25 hover:border-sky-400/70 transition-all duration-300 shadow-xl group flex flex-col justify-between relative overflow-hidden"
                    >
                      {/* Top Corner Glow */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-sky-400/10 to-transparent pointer-events-none" />

                      <div>
                        {/* Title Bar */}
                        <div className="flex items-center justify-between mb-3.5">
                          <div className="flex items-center space-x-3">
                            <div className="p-3 rounded-xl bg-blue-600/20 text-sky-300 border border-sky-400/30 group-hover:bg-blue-600/30 group-hover:text-white transition-colors">
                              <Icon size={22} />
                            </div>
                            <div>
                              <h4 className="font-condensed font-black text-2xl text-white group-hover:text-sky-300 transition-colors uppercase tracking-wide">
                                {skill.name}
                              </h4>
                              <span className="font-mono text-xs text-sky-400 block font-medium">
                                {skill.telemetry}
                              </span>
                            </div>
                          </div>

                          <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-200">
                            {skill.tag}
                          </span>
                        </div>

                        {/* Description / Scope (High Visibility) */}
                        <p className="text-sm text-slate-200 leading-relaxed mb-5 font-normal">
                          {skill.notes}
                        </p>
                      </div>

                      {/* Evidence Link */}
                      <div className="pt-4 border-t border-slate-800 flex items-center justify-between flex-wrap gap-2">
                        <span className="font-mono text-xs text-sky-400 font-bold tracking-wider">
                          EVIDENCE LINK:
                        </span>
                        <a
                          href={skill.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => audioSystem.playClick()}
                          className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 text-sky-200 hover:text-white border border-sky-400/40 hover:border-sky-300 transition-all font-mono text-xs group/link shadow-sm"
                        >
                          <span className="truncate max-w-[240px] sm:max-w-[280px] font-semibold">{skill.proofLabel}</span>
                          <ExternalLink size={13} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform shrink-0" />
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
