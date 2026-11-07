import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Copy, Check, ExternalLink, Send, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioSystem } from '../utils/audioSystem';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const email = "sandeepjiverma11@gmail.com";
  const github = "https://github.com/sandeepji11";
  const linkedin = "https://www.linkedin.com/in/sandeep-verma-1607aa41b/";

  const handleCopyEmail = () => {
    audioSystem.playClick();
    navigator.clipboard.writeText(email);
    setCopied(true);

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#00A3E0', '#1769AA', '#8FC9F5', '#F4F7FA']
      });
    } catch (e) {}

    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMail = (e) => {
    e.preventDefault();
    audioSystem.playClick();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject || 'Collaboration Inquiry — Sandeep Verma Portfolio'
    )}&body=${encodeURIComponent(message || 'Hello Sandeep, I came across your BMW M-inspired developer portfolio...')}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-28 px-4 sm:px-6 lg:px-8 relative bg-[#05080D] overflow-hidden">
      {/* GIANT OVERSIZED BACKGROUND TYPOGRAPHY: "TRANSMISSION" */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden flex justify-center opacity-10">
        <span className="font-condensed text-[20vw] leading-none text-outline-strong tracking-tighter whitespace-nowrap">
          TRANSMISSION
        </span>
      </div>

      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#1769AA]/15 to-[#00A3E0]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header with Masked Kinetic Reveal */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center space-x-2 font-mono text-xs text-[#00A3E0] tracking-[0.3em] uppercase mb-3">
            <span className="w-2 h-0.5 bg-[#00A3E0]" />
            <span>05 // COMMS TERMINAL</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-condensed text-5xl sm:text-7xl md:text-8xl font-black text-[#F4F7FA] tracking-tight uppercase"
            >
              LET’S BUILD SOMETHING.
            </motion.h2>
          </div>

          <p className="text-[#8793A3] text-sm sm:text-base mt-2 font-light">
            Have an idea, opportunity, or interesting problem? Let’s connect.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-[#00A3E0] via-[#1769AA] to-[#8FC9F5] mt-4" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Cards: Primary Channels */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Email Card with Copy & Direct Mailto */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-7 rounded-3xl bg-gradient-to-br from-[#0B1625]/90 to-[#05080D]/95 border border-[#1769AA]/35 hover:border-[#00A3E0]/70 transition-all shadow-xl group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3.5 rounded-2xl bg-[#1769AA]/20 text-[#8FC9F5]">
                  <Mail size={24} />
                </div>
                <span className="font-mono text-[11px] text-[#00A3E0] uppercase tracking-wider">
                  PRIMARY INBOX
                </span>
              </div>

              <h3 className="font-condensed font-bold text-2xl text-white uppercase">Direct Email</h3>
              <p className="font-mono text-xs sm:text-sm text-[#8FC9F5] mt-1 break-all select-all">
                {email}
              </p>

              <div className="mt-6 flex items-center space-x-3">
                <button
                  onClick={handleCopyEmail}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-[#05080D] border border-white/10 hover:border-[#00A3E0] text-xs font-mono text-[#F4F7FA] transition-all shadow-md"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-[#00A3E0]" />
                      <span className="text-[#00A3E0]">COPIED TO CLIPBOARD!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>COPY ADDRESS</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${email}`}
                  onClick={() => audioSystem.playClick()}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#1769AA] to-[#00A3E0] text-white text-xs font-mono font-semibold flex items-center space-x-1.5 hover:shadow-[0_0_25px_rgba(0,163,224,0.6)] transition-all"
                >
                  <span>COMPOSE</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </motion.div>

            {/* LinkedIn Card */}
            <motion.a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => audioSystem.playClick()}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="block p-6 rounded-2xl bg-[#0B1625]/60 border border-white/10 hover:border-[#00A3E0]/70 transition-all shadow-lg group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3.5 rounded-xl bg-[#00A3E0]/15 text-[#00A3E0] group-hover:scale-105 transition-transform">
                    <Linkedin size={22} />
                  </div>
                  <div>
                    <h3 className="font-condensed font-bold text-2xl text-white group-hover:text-[#8FC9F5] transition-colors uppercase">
                      LinkedIn Network
                    </h3>
                    <p className="text-xs text-[#8793A3] font-mono mt-0.5">
                      Professional Connections &amp; Updates
                    </p>
                  </div>
                </div>
                <ExternalLink size={16} className="text-[#8793A3] group-hover:text-[#00A3E0] transition-colors" />
              </div>
            </motion.a>

            {/* GitHub Card */}
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => audioSystem.playClick()}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="block p-6 rounded-2xl bg-[#0B1625]/60 border border-white/10 hover:border-[#00A3E0]/70 transition-all shadow-lg group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3.5 rounded-xl bg-white/10 text-white group-hover:scale-105 transition-transform">
                    <Github size={22} />
                  </div>
                  <div>
                    <h3 className="font-condensed font-bold text-2xl text-white group-hover:text-[#8FC9F5] transition-colors uppercase">
                      GitHub Repositories
                    </h3>
                    <p className="text-xs text-[#8793A3] font-mono mt-0.5">
                      @sandeepji11 • Open Source Projects
                    </p>
                  </div>
                </div>
                <ExternalLink size={16} className="text-[#8793A3] group-hover:text-[#00A3E0] transition-colors" />
              </div>
            </motion.a>
          </div>

          {/* Right Column: Transmission Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0B1625]/90 via-[#05080D]/95 to-[#0B1625]/80 border border-[#1769AA]/30 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6 font-mono text-xs text-[#8793A3]">
                <span className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#00A3E0] animate-pulse" />
                  <span>DIRECT DISPATCH INTERFACE</span>
                </span>
                <span className="text-[#8FC9F5]">PRE-CONFIGURED PROTOCOL</span>
              </div>

              <form onSubmit={handleSendMail} className="space-y-5">
                <div>
                  <label className="block font-mono text-xs text-[#8FC9F5] uppercase mb-2">
                    Subject / Discussion Topic
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Collaboration on AI Project / Hackathon Teammate"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#05080D] border border-white/10 focus:border-[#00A3E0] text-sm text-[#F4F7FA] placeholder-[#8793A3]/50 focus:outline-none transition-colors font-mono"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-[#8FC9F5] uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your project, question, or opportunity..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#05080D] border border-white/10 focus:border-[#00A3E0] text-sm text-[#F4F7FA] placeholder-[#8793A3]/50 focus:outline-none transition-colors resize-none font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full group flex items-center justify-center space-x-3 py-4 rounded-xl bg-gradient-to-r from-[#1769AA] to-[#00A3E0] text-white font-condensed font-bold text-lg tracking-widest uppercase hover:shadow-[0_0_35px_rgba(0,163,224,0.7)] transition-all duration-300"
                >
                  <Send size={18} className="group-hover:translate-x-1.5 transition-transform" />
                  <span>TRANSMIT VIA MAIL CLIENT</span>
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-[#8793A3]">
                <span>ENCRYPTION: STANDARD TLS</span>
                <div className="flex space-x-1">
                  <div className="w-2 h-1 bg-[#00A3E0]" />
                  <div className="w-2 h-1 bg-[#00205B]" />
                  <div className="w-2 h-1 bg-[#8FC9F5]" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
