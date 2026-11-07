import React from 'react';
import { motion } from 'framer-motion';
import { Flag, GitPullRequest, Calendar, Award, Compass, ChevronRight } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Achievements() {
  const milestones = [
    {
      year: "2026",
      badge: "OPEN SOURCE",
      title: "HACKTOBERFEST",
      subtitle: "College-Level Participation",
      description: "Exploring open-source development and collaborative coding.",
      meta: "Newton School of Technology × ADYPU Campus Event",
      status: "Verified Milestone",
      details: [
        "Engaged with collaborative Git workflows, peer reviews, and open-source contribution patterns.",
        "Applied teamwork and practical problem solving in a hackathon setting."
      ],
      active: true
    },
    {
      year: "2026 – PRESENT",
      badge: "IN PROGRESS",
      title: "FOUNDATIONAL ENGINEERING SPRINT",
      subtitle: "First-Year Computer Science Curriculum",
      description: "Dedicated to mastering algorithmic complexity, data structures in Python, and building hands-on projects.",
      meta: "B.Tech CSE (AI & ML) Track",
      status: "Active Learning",
      details: [
        "Continuous coding practice and problem-solving exercises.",
        "Exploring local AI model deployment with Gemma 4."
      ],
      active: false
    }
  ];

  return (
    <section id="achievements" className="py-28 px-4 sm:px-6 lg:px-8 relative bg-[#05080D] circuit-grid overflow-hidden">
      {/* GIANT OVERSIZED BACKGROUND TYPOGRAPHY: "VELOCITY" */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-10">
        <span className="font-condensed text-[24vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          VELOCITY
        </span>
      </div>

      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#1769AA]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header with Masked Kinetic Reveal */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center space-x-2 font-mono text-xs text-[#00A3E0] tracking-[0.3em] uppercase mb-3">
            <span className="w-2 h-0.5 bg-[#00A3E0]" />
            <span>04 // TRACK RECORD</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl md:text-8xl font-black text-[#F4F7FA] tracking-tight uppercase"
            >
              MILESTONES.
            </motion.h2>
          </div>

          <p className="text-[#8793A3] text-sm sm:text-base mt-2 font-light">
            Verified accomplishments and ongoing engineering journeys.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-[#00A3E0] via-[#1769AA] to-[#8FC9F5] mt-4" />
        </div>

        {/* Milestone Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-[#1769AA]/35 space-y-12 max-w-4xl">
          {milestones.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onMouseEnter={() => audioSystem.playHover()}
              className="relative group"
            >
              {/* Timeline Indicator Node */}
              <div
                className={`absolute -left-[31px] sm:-left-[47px] top-2 w-4 h-4 rounded-full border-2 ${
                  item.active
                    ? 'border-[#00A3E0] bg-[#00A3E0] shadow-[0_0_15px_#00A3E0]'
                    : 'border-[#8793A3] bg-[#05080D]'
                }`}
              />

              {/* Milestone Card */}
              <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-[#0B1625]/90 to-[#05080D]/95 border border-[#1769AA]/25 hover:border-[#00A3E0]/70 transition-all duration-300 shadow-xl">
                
                {/* Year & Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-xs font-bold text-[#00A3E0] tracking-wider">
                      {item.year}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-[#1769AA]/20 text-[#8FC9F5] border border-[#1769AA]/30">
                      {item.badge}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-[#8793A3]">
                    {item.meta}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-condensed text-3xl sm:text-4xl font-black text-[#F4F7FA] group-hover:text-white transition-colors uppercase">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-[#8FC9F5] mt-0.5">
                  {item.subtitle}
                </p>

                {/* Exact Verified Description */}
                <p className="text-sm text-[#8793A3] mt-4 leading-relaxed font-light">
                  “{item.description}”
                </p>

                {/* Extra Details */}
                <div className="mt-5 pt-4 border-t border-white/5 space-y-2 font-mono text-xs text-[#8793A3]">
                  {item.details.map((d, dIdx) => (
                    <div key={dIdx} className="flex items-center space-x-2">
                      <ChevronRight size={14} className="text-[#00A3E0]" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                {/* Telemetry Status Bar */}
                <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-[#8FC9F5]">
                  <span>STATUS: {item.status}</span>
                  <div className="flex space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00205B]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8FC9F5]" />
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
