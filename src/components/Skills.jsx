import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import { Terminal, Code, Palette, GitBranch, FolderGit2, Laptop, Cpu, Compass, Activity, ShieldCheck } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

const iconMap = {
  Terminal,
  Code,
  Palette,
  GitBranch,
  FolderGit2,
  Laptop,
  Cpu,
  Compass
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = ["ALL", "PROGRAMMING", "WEB DEVELOPMENT", "DEVELOPER TOOLS"];

  const filteredCategories = activeCategory === "ALL"
    ? skillCategories
    : skillCategories.filter(c => c.category === activeCategory);

  return (
    <section id="skills" className="py-28 px-4 sm:px-6 lg:px-8 relative bg-[#05080D] circuit-grid overflow-hidden">
      {/* GIANT OVERSIZED BACKGROUND TYPOGRAPHY: "TELEMETRY" */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-10">
        <span className="font-condensed text-[24vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          TELEMETRY
        </span>
      </div>

      {/* Ambient Lighting */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#00A3E0]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header with Masked Reveal */}
        <div className="flex flex-col items-start mb-14">
          <div className="flex items-center space-x-2 font-mono text-xs text-[#00A3E0] tracking-[0.3em] uppercase mb-3">
            <span className="w-2 h-0.5 bg-[#00A3E0]" />
            <span>02 // ENGINE TELEMETRY</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl md:text-8xl font-black text-[#F4F7FA] tracking-tight uppercase"
            >
              UNDER THE HOOD.
            </motion.h2>
          </div>

          <p className="text-[#8793A3] text-sm sm:text-base mt-2 font-light">
            The technologies powering my journey.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-[#00A3E0] via-[#1769AA] to-[#8FC9F5] mt-4" />
        </div>

        {/* Filter Controls & Honest Level Statement */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12 pb-6 border-b border-white/10">
          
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
                    ? 'bg-[#1769AA] text-white font-semibold shadow-[0_0_20px_rgba(23,105,170,0.5)]'
                    : 'bg-[#0B1625]/70 border border-white/10 text-[#8793A3] hover:text-[#F4F7FA] hover:border-[#1769AA]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Honest Proficiency Badge */}
          <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-[#0B1625] border border-[#00A3E0]/40 font-mono text-xs text-[#8FC9F5]">
            <ShieldCheck size={15} className="text-[#00A3E0]" />
            <span>HONEST STATUS: FOUNDATIONAL &amp; BEGINNER PROGRESSION</span>
          </div>
        </div>

        {/* Categories & Technology Cards */}
        <div className="space-y-14">
          {filteredCategories.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: groupIdx * 0.1 }}
              className="space-y-5"
            >
              {/* Category Subhead */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="font-condensed font-bold text-2xl text-[#F4F7FA] tracking-wide uppercase">
                    {group.category}
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#1769AA]/20 text-[#8FC9F5] border border-[#1769AA]/40">
                    {group.badge}
                  </span>
                </div>
                <span className="hidden sm:inline font-mono text-xs text-[#8793A3]">
                  {group.description}
                </span>
              </div>

              {/* Skill Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {group.skills.map((skill) => {
                  const Icon = iconMap[skill.icon] || Terminal;
                  return (
                    <motion.div
                      key={skill.name}
                      onMouseEnter={() => audioSystem.playHover()}
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25 }}
                      className="group relative p-6 rounded-2xl bg-gradient-to-b from-[#0B1625]/90 to-[#05080D]/95 border border-[#1769AA]/25 hover:border-[#00A3E0]/70 transition-all duration-300 shadow-xl hover:shadow-[0_15px_35px_rgba(23,105,170,0.3)] flex flex-col justify-between"
                    >
                      {/* Top Row: Icon + Status */}
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <div className="p-3 rounded-xl bg-[#05080D] border border-white/10 group-hover:border-[#00A3E0] transition-colors">
                            <Icon size={22} className="text-[#8FC9F5] group-hover:text-white transition-colors" />
                          </div>
                          
                          {/* Learning Status Tag */}
                          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#1769AA]/20 border border-[#1769AA]/40 font-mono text-[10px] text-[#8FC9F5]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0] animate-pulse" />
                            <span>{skill.status}</span>
                          </div>
                        </div>

                        {/* Skill Name & Subtext */}
                        <div className="flex items-baseline justify-between">
                          <h3 className="font-condensed font-bold text-3xl text-[#F4F7FA] group-hover:text-white tracking-wide transition-colors uppercase">
                            {skill.name}
                          </h3>
                          <span className="font-mono text-xs text-[#8793A3]">{skill.tag}</span>
                        </div>

                        <p className="text-xs text-[#8793A3] mt-3 leading-relaxed font-light">
                          {skill.notes}
                        </p>
                      </div>

                      {/* Bottom Diagnostics / Telemetry Info */}
                      <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-[#8FC9F5]/80 flex items-center space-x-1.5">
                          <Activity size={13} className="text-[#00A3E0]" />
                          <span>{skill.telemetry}</span>
                        </span>
                        <span className="text-[#8793A3] text-[10px] uppercase">
                          LEVEL: {skill.level}
                        </span>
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
