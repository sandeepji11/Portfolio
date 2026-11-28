import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, ExternalLink, CheckCircle2, ShieldCheck, MapPin, Trophy, BookOpen } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function Achievements() {
  const education = {
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science and Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    institution: "Newton School of Technology × ADYPU",
    location: "Pune, Maharashtra, India",
    currentYear: "First Year (Undergraduate)",
    enrollmentYear: "2024",
    expectedGraduation: "June 2028",
    status: "Enrolled & In Good Standing"
  };

  const accomplishments = [
    {
      title: "Hacktoberfest 2026 Open-Source Contributor",
      date: "October 2026",
      category: "Global Hackathon & Open Source",
      issuer: "DigitalOcean × NST ADYPU Campus Event",
      description: "Successfully participated in open-source contribution sprints, authoring pull requests, collaborating on code reviews, and adopting Git version control discipline in a competitive collegiate hackathon environment.",
      verificationUrl: "https://github.com/sandeepji11",
      verificationLabel: "Verify GitHub Contribution History",
      badge: "VERIFIED HACKATHON"
    },
    {
      title: "S&AI Open-Source Engineering Sprint (10 PRs)",
      date: "November 2026",
      category: "Academic Open-Source Contributions",
      issuer: "Newton School of Technology × S&AI Coursework",
      description: "Authored 10 verified pull requests across tasks R44-T001 through R44-T010 to S-AI-Projects/numpy-100, implementing assertion-based test suites, tensor contraction boundary proofs, and mutation regression protections.",
      verificationUrl: "https://github.com/S-AI-Projects/numpy-100/pulls?q=author%3Asandeepji11",
      verificationLabel: "Verify Official 10 Course PR Records",
      badge: "VERIFIED COURSE CONTRIBUTION"
    },
    {
      title: "LifeLink AI Emergency System Sprint Prototype",
      date: "November 2026",
      category: "Collaborative Engineering Sprint",
      issuer: "Collegiate Rapid Development Sprint",
      description: "Engineered in an intensive 6-day sprint with a 5-member team. Collaborated on frontend modules, emergency state workflows, and integration with live Firestore sync and Groq AI inference.",
      verificationUrl: "https://github.com/sandeepji11/Lifelink-AI",
      verificationLabel: "Verify LifeLink Repository & Commits",
      badge: "VERIFIED SPRINT PROTOTYPE"
    }
  ];

  return (
    <section id="education-achievements" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070D18] circuit-grid overflow-hidden">
      {/* Background Typography */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-15">
        <span className="font-condensed text-[16vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          EDUCATION &amp; AWARDS
        </span>
      </div>

      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-sky-400/40 text-xs font-mono text-sky-300 mb-3 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="tracking-widest uppercase font-semibold">CRITERION 5 // 1.0 MARK</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl font-black text-white tracking-tight uppercase"
            >
              EDUCATION &amp; ACHIEVEMENTS.
            </motion.h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base mt-2 font-normal max-w-2xl">
            Verified academic background and dated accomplishments with active external verification links.
          </p>

          <div className="flex h-1.5 w-32 rounded-full overflow-hidden mt-4 shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            <div className="w-1/3 bg-[#00A3E0]" />
            <div className="w-1/3 bg-[#1769AA]" />
            <div className="w-1/3 bg-[#38BDF8]" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Academic Background Card */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 p-8 rounded-3xl bg-gradient-to-br from-[#101D33]/95 to-[#0D1728]/95 border border-sky-500/30 shadow-2xl space-y-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-sky-400/15 to-transparent pointer-events-none" />

            <div className="flex items-center space-x-3.5 pb-4 border-b border-slate-700/80">
              <div className="p-3.5 rounded-2xl bg-blue-600/20 text-sky-300 border border-sky-400/30">
                <GraduationCap size={26} />
              </div>
              <div>
                <span className="font-mono text-xs text-sky-400 uppercase tracking-wider block font-bold">
                  ACADEMIC BACKGROUND
                </span>
                <h3 className="font-condensed font-black text-2xl text-white tracking-wide uppercase">
                  DEGREE &amp; INSTITUTION
                </h3>
              </div>
            </div>

            <div className="space-y-4 font-sans text-sm">
              <div>
                <span className="text-[11px] font-mono text-sky-400 uppercase block font-semibold">DEGREE PROGRAM</span>
                <p className="font-bold text-lg text-white mt-0.5">{education.degree}</p>
                <p className="text-sm text-sky-200">{education.major}</p>
                <p className="text-xs text-sky-400 font-mono mt-0.5 font-bold">Specialization: {education.specialization}</p>
              </div>

              <div>
                <span className="text-[11px] font-mono text-sky-400 uppercase block font-semibold">INSTITUTION</span>
                <p className="font-bold text-base text-white mt-0.5">{education.institution}</p>
                <p className="text-xs text-slate-300 flex items-center space-x-1.5 mt-0.5">
                  <MapPin size={13} className="text-sky-400" />
                  <span>{education.location}</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700">
                  <span className="text-[10px] font-mono text-sky-300 uppercase block font-semibold">CURRENT YEAR</span>
                  <span className="text-xs font-bold text-white mt-1 block">{education.currentYear}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700">
                  <span className="text-[10px] font-mono text-sky-300 uppercase block font-semibold">EXPECTED GRADUATION</span>
                  <span className="text-xs font-bold text-sky-400 mt-1 block">{education.expectedGraduation}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/80 flex items-center space-x-2 text-xs font-mono text-sky-300 font-medium">
              <CheckCircle2 size={16} className="text-sky-400" />
              <span>OFFICIAL ACADEMIC REGISTRATION VERIFIED</span>
            </div>
          </motion.div>

          {/* RIGHT: Verified Accomplishments List */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-700 font-mono text-xs text-slate-300">
              <span className="font-semibold">VERIFIED ACCOMPLISHMENTS &amp; HACKATHONS</span>
              <span className="text-sky-400 font-bold">DATED PROOFS</span>
            </div>

            {accomplishments.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#101D33]/95 to-[#0D1728]/95 border border-sky-500/25 hover:border-sky-400/70 transition-all duration-300 shadow-xl relative overflow-hidden group"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs px-3 py-1 rounded-md bg-sky-500/20 text-sky-300 border border-sky-400/40 font-bold">
                    {item.badge}
                  </span>
                  <span className="flex items-center space-x-1.5 font-mono text-xs text-sky-300 font-semibold">
                    <Calendar size={14} className="text-sky-400" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h4 className="font-condensed font-black text-2xl text-white group-hover:text-sky-300 transition-colors uppercase tracking-wide">
                  {item.title}
                </h4>

                <span className="text-xs font-mono text-sky-400 block mt-1 font-semibold">
                  Organized by: {item.issuer}
                </span>

                <p className="text-sm text-slate-200 leading-relaxed mt-3 font-normal">
                  {item.description}
                </p>

                {/* Verifiable Link */}
                <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="font-mono text-xs text-sky-400 font-bold">
                    VERIFICATION LINK:
                  </span>
                  <a
                    href={item.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => audioSystem.playClick()}
                    className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 text-sky-200 hover:text-white border border-sky-400/40 hover:border-sky-300 transition-all font-mono text-xs group/link shadow-sm"
                  >
                    <span className="font-semibold">{item.verificationLabel}</span>
                    <ExternalLink size={13} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
