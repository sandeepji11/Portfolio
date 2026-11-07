import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, FastForward, ArrowRight, ShieldCheck, Sparkles, Disc, Radio } from 'lucide-react';
import { audioSystem } from '../utils/audioSystem';

export default function IntroAnimation({ onComplete }) {
  // DIGITAL HEADLIGHT ASSEMBLY INTRO PHASES:
  // 0: PURE BLACK (Atmospheric darkness, micro-particles, sound toggle)
  // 1: CENTRAL EMBLEM (Original circular SV emblem emerges, rotates, illuminates, disassembles into digital photonics)
  // 2: DIGITAL HEADLIGHT ASSEMBLY (Left and right headlights construct from individual LED nodes, animated SVG contours, and technical lines)
  // 3: FULL CINEMATIC ILLUMINATION (Simultaneous high-voltage laser ignition, volumetric light bloom, anamorphic lens flare, screen tremor, engine sound)
  // 4: DRAMATIC NAME REVEAL (Headlight illumination sweeps through darkness to reveal SANDEEP VERMA letter-by-letter)
  // 5: PROFESSIONAL IDENTITY (Problem Solver. Developer. AI Enthusiast • NST × ADYPU • Built Different)
  // 6: ENTER EXPERIENCE READY (Enter button + smooth transition into portfolio)

  const [phase, setPhase] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [screenVibe, setScreenVibe] = useState(false);
  const [emblemDisassembled, setEmblemDisassembled] = useState(false);
  const [leftLedsLit, setLeftLedsLit] = useState(0); // 0 to 8
  const [rightLedsLit, setRightLedsLit] = useState(0); // 0 to 8
  const [fullPower, setFullPower] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    setSoundOn(audioSystem.enabled);

    // 1. Phase 1: SV Central Emblem emerges at 800ms
    const t1 = setTimeout(() => {
      setPhase(1);
    }, 800);

    // 2. Emblem disassembles into digital elements at 2400ms
    const t2 = setTimeout(() => {
      setEmblemDisassembled(true);
      audioSystem.playHover();
    }, 2400);

    // 3. Phase 2: Digital Headlight Assembly begins at 3100ms
    const t3 = setTimeout(() => {
      setPhase(2);
    }, 3100);

    // Stepwise illumination of Left and Right individual LEDs
    const ledTimers = [];
    for (let i = 1; i <= 8; i++) {
      ledTimers.push(
        setTimeout(() => {
          setLeftLedsLit(i);
          audioSystem.playClick();
        }, 3400 + i * 140)
      );
      ledTimers.push(
        setTimeout(() => {
          setRightLedsLit(i);
        }, 3500 + i * 140)
      );
    }

    // 4. Phase 3: Full Cinematic Illumination, Lens Flare & Engine Ignition at 5000ms
    const t4 = setTimeout(() => {
      setPhase(3);
      setFullPower(true);
      setScreenVibe(true);
      audioSystem.playEngineIgnition();
      audioSystem.playHeadlightPulse();
      setTimeout(() => setScreenVibe(false), 900);
    }, 5000);

    // 5. Phase 4: Signature Name Reveal at 6200ms
    const t5 = setTimeout(() => {
      setPhase(4);
      audioSystem.playThrottleRev();
    }, 6200);

    // 6. Phase 5: Identity Reveal at 7400ms
    const t6 = setTimeout(() => {
      setPhase(5);
    }, 7400);

    // 7. Phase 6: Enter Experience Button at 8400ms
    const t7 = setTimeout(() => {
      setPhase(6);
    }, 8400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
      ledTimers.forEach(clearTimeout);
    };
  }, []);

  const handleToggleSound = (e) => {
    e.stopPropagation();
    const newState = audioSystem.toggle();
    setSoundOn(newState);
  };

  const handleSkip = () => {
    audioSystem.playClick();
    onComplete();
  };

  const handleEnter = () => {
    audioSystem.playThrottleRev();
    setTimeout(() => {
      onComplete();
    }, 350);
  };

  // Canvas particle stream (Strictly BMW Blue, Ice Blue, and White)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.4,
      speedY: -(Math.random() * 1.5 + 0.3),
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.6 + 0.1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Light beam streaks during full illumination
      if (fullPower) {
        ctx.strokeStyle = 'rgba(0, 163, 224, 0.2)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 6; i++) {
          const y = ((Date.now() * 0.6 + i * 140) % height);
          ctx.beginPath();
          ctx.moveTo(width * 0.15, y);
          ctx.lineTo(width * 0.25, y + 30);
          ctx.moveTo(width * 0.85, y);
          ctx.lineTo(width * 0.75, y + 30);
          ctx.stroke();
        }
      }

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }

        ctx.fillStyle = `rgba(143, 201, 245, ${p.opacity * (phase >= 3 ? 0.95 : 0.4)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
    };
  }, [phase, fullPower]);

  const firstNameLetters = "SANDEEP".split("");
  const lastNameLetters = "VERMA".split("");

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05080D] overflow-hidden select-none ${
        screenVibe ? 'animate-bounce' : ''
      }`}
    >
      {/* Background Volumetric Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Top Telemetry Bar */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-40 text-xs font-mono tracking-widest text-[#8793A3]">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleToggleSound}
            aria-label="Toggle Sound"
            className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#1769AA]/40 bg-[#0B1625]/85 hover:border-[#8FC9F5]/80 hover:text-[#F4F7FA] transition-all backdrop-blur-md shadow-lg"
          >
            {soundOn ? (
              <>
                <Volume2 size={14} className="text-[#00A3E0] animate-pulse" />
                <span className="text-[#8FC9F5]">V8 AUDIO ACTIVE</span>
              </>
            ) : (
              <>
                <VolumeX size={14} className="text-[#8793A3]" />
                <span>AUDIO OFF (ENABLE SOUND)</span>
              </>
            )}
          </button>
          
          <div className="hidden sm:flex items-center space-x-1.5 text-[11px] text-[#8FC9F5]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0] animate-pulse" />
            <span>DIGITAL HEADLIGHT ASSEMBLY // M-LASER</span>
          </div>
        </div>

        <button
          onClick={handleSkip}
          className="flex items-center space-x-2 px-4 py-1.5 rounded-full border border-white/10 hover:border-white/40 bg-white/5 hover:text-white transition-all backdrop-blur-md font-mono text-xs tracking-wider"
        >
          <span>SKIP INTRO</span>
          <FastForward size={13} />
        </button>
      </div>

      {/* ============================================================== */}
      {/* STAGE 1: CENTRAL SV EMBLEM TRANSFORMATION */}
      {/* ============================================================== */}
      <AnimatePresence>
        {phase === 1 && !emblemDisassembled && (
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 1.4, opacity: 0, filter: 'blur(15px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute z-30 flex flex-col items-center justify-center pointer-events-none"
          >
            {/* Outer Precision Rotating Calibrated Ring */}
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border border-[#00A3E0]/40 border-dashed"
              />

              {/* Glowing Inner Disc */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#0B1625] border-2 border-[#1769AA] flex items-center justify-center shadow-[0_0_35px_rgba(0,163,224,0.6)] relative overflow-hidden">
                {/* Quad Technical Split (BMW-inspired quadrant layout) */}
                <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                  <div className="bg-[#1769AA]/40 border-r border-b border-[#00A3E0]/30" />
                  <div className="bg-[#05080D]/80 border-b border-[#00A3E0]/30" />
                  <div className="bg-[#05080D]/80 border-r border-[#00A3E0]/30" />
                  <div className="bg-[#00A3E0]/30" />
                </div>

                {/* Central SV Monogram */}
                <span className="relative z-10 font-condensed font-black text-2xl sm:text-3xl text-white tracking-wider drop-shadow-[0_0_10px_#8FC9F5]">
                  SV<span className="text-[#00A3E0]">.</span>
                </span>
              </div>
            </div>

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 font-mono text-[10px] tracking-[0.3em] text-[#8FC9F5] uppercase"
            >
              INITIALIZING PHOTONIC PROTOCOL
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================== */}
      {/* STAGE 2 & 3: DIGITAL HEADLIGHT ASSEMBLY (SVG WIREFRAME & INDIVIDUAL LEDS) */}
      {/* NO CAR PHOTOGRAPH, ONLY THE HEADLIGHT & FRONT LIGHT SIGNATURE */}
      {/* ============================================================== */}
      {phase >= 2 && (
        <div className="relative w-full max-w-5xl h-[520px] sm:h-[600px] flex flex-col items-center justify-center z-20 px-4">
          
          {/* Subtle Floor Studio Light Pool Reflection */}
          <div className="absolute bottom-16 inset-x-0 flex justify-center space-x-48 sm:space-x-80 pointer-events-none">
            <div
              className="w-48 sm:w-72 h-20 rounded-full blur-2xl transition-all duration-700"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(143,201,245,0.7) 0%, rgba(23,105,170,0.3) 50%, transparent 80%)',
                opacity: fullPower ? 0.9 : 0.35,
                transform: 'scaleY(0.4)'
              }}
            />
            <div
              className="w-48 sm:w-72 h-20 rounded-full blur-2xl transition-all duration-700"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(143,201,245,0.7) 0%, rgba(23,105,170,0.3) 50%, transparent 80%)',
                opacity: fullPower ? 0.9 : 0.35,
                transform: 'scaleY(0.4)'
              }}
            />
          </div>

          {/* Powerful Volumetric Projector Beams during Full Power */}
          {fullPower && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 pointer-events-none flex justify-center items-center"
            >
              {/* Left Volumetric Cone */}
              <div
                className="absolute top-[42%] left-[23%] sm:left-[29%] w-64 sm:w-96 h-[460px] origin-top -rotate-12"
                style={{
                  background: 'radial-gradient(ellipse at top, rgba(143,201,245,0.9) 0%, rgba(0,163,224,0.4) 45%, transparent 80%)',
                  filter: 'blur(16px)'
                }}
              />
              {/* Right Volumetric Cone */}
              <div
                className="absolute top-[42%] right-[23%] sm:right-[29%] w-64 sm:w-96 h-[460px] origin-top rotate-12"
                style={{
                  background: 'radial-gradient(ellipse at top, rgba(143,201,245,0.9) 0%, rgba(0,163,224,0.4) 45%, transparent 80%)',
                  filter: 'blur(16px)'
                }}
              />

              {/* Horizontal Anamorphic Lens Flare Line */}
              <div
                className="absolute top-[48%] inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent blur-[1.5px] opacity-90 shadow-[0_0_25px_#00A3E0]"
              />
            </motion.div>
          )}

          {/* Central Architectural Lighting Assembly (Left Headlight + Subtle Grille + Right Headlight) */}
          <div className="relative flex items-center justify-center space-x-8 sm:space-x-16 md:space-x-24 my-auto z-20">
            
            {/* ======================================================== */}
            {/* LEFT DIGITAL HEADLIGHT ASSEMBLY */}
            {/* ======================================================== */}
            <div className="relative flex flex-col items-center">
              <div
                className="relative w-40 sm:w-56 md:w-64 h-20 sm:h-24 transition-all duration-500"
                style={{
                  filter: fullPower
                    ? 'drop-shadow(0 0 20px #8FC9F5) drop-shadow(0 0 45px #00A3E0)'
                    : 'drop-shadow(0 0 8px rgba(0, 163, 224, 0.4))'
                }}
              >
                <svg viewBox="0 0 240 90" className="w-full h-full">
                  <defs>
                    <linearGradient id="laserStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00A3E0" />
                      <stop offset="60%" stopColor="#8FC9F5" />
                      <stop offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>
                  </defs>

                  {/* Headlight Outer Structural Outline (Self-drawing animated contour) */}
                  <path
                    d="M12 28 L210 14 C225 18, 235 34, 230 60 L24 75 C10 72, 4 50, 12 28 Z"
                    fill="none"
                    stroke="#1769AA"
                    strokeWidth="1.5"
                    strokeDasharray="600"
                    strokeDashoffset={phase >= 2 ? "0" : "600"}
                    className="transition-all duration-1000 ease-out"
                    opacity={fullPower ? 0.9 : 0.45}
                  />

                  {/* Upper Laser Eyebrow Guide Bar */}
                  <path
                    d="M22 25 L215 12"
                    fill="none"
                    stroke="url(#laserStroke)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="250"
                    strokeDashoffset={phase >= 2 ? "0" : "250"}
                    className="transition-all duration-700 ease-out"
                    opacity={fullPower ? 1 : 0.6}
                  />

                  {/* Inner Angular DRL Halo Outline */}
                  <path
                    d="M45 36 L92 32 C99 32, 103 37, 101 44 L97 60 C95 66, 89 69, 82 69 L52 70 C45 70, 41 64, 43 58 Z"
                    fill="none"
                    stroke={fullPower ? "#FFFFFF" : "#00A3E0"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="300"
                    strokeDashoffset={phase >= 2 ? "0" : "300"}
                    className="transition-all duration-800 ease-out"
                    opacity={fullPower ? 1 : 0.7}
                  />

                  {/* Outer Angular DRL Halo Outline */}
                  <path
                    d="M130 29 L185 24 C193 24, 198 29, 196 36 L191 54 C189 61, 183 64, 175 64 L138 66 C131 66, 127 60, 129 53 Z"
                    fill="none"
                    stroke={fullPower ? "#FFFFFF" : "#00A3E0"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="300"
                    strokeDashoffset={phase >= 2 ? "0" : "300"}
                    className="transition-all duration-800 ease-out"
                    opacity={fullPower ? 1 : 0.7}
                  />

                  {/* Progressive Individual LED Diodes (Inner Cluster: 4 diodes) */}
                  {[
                    { cx: 48, cy: 37 },
                    { cx: 70, cy: 34 },
                    { cx: 98, cy: 45 },
                    { cx: 65, cy: 69 },
                  ].map((led, idx) => (
                    <circle
                      key={`left-led-in-${idx}`}
                      cx={led.cx}
                      cy={led.cy}
                      r={leftLedsLit > idx ? 3.5 : 1.5}
                      fill={leftLedsLit > idx ? (fullPower ? "#FFFFFF" : "#8FC9F5") : "#0B1625"}
                      stroke="#00A3E0"
                      strokeWidth="1"
                      className="transition-all duration-200"
                    />
                  ))}

                  {/* Progressive Individual LED Diodes (Outer Cluster: 4 diodes) */}
                  {[
                    { cx: 135, cy: 30 },
                    { cx: 160, cy: 26 },
                    { cx: 194, cy: 38 },
                    { cx: 155, cy: 65 },
                  ].map((led, idx) => (
                    <circle
                      key={`left-led-out-${idx}`}
                      cx={led.cx}
                      cy={led.cy}
                      r={leftLedsLit > idx + 4 ? 3.5 : 1.5}
                      fill={leftLedsLit > idx + 4 ? (fullPower ? "#FFFFFF" : "#8FC9F5") : "#0B1625"}
                      stroke="#00A3E0"
                      strokeWidth="1"
                      className="transition-all duration-200"
                    />
                  ))}

                  {/* High-Intensity Xenon Projector Core Lenses */}
                  <circle
                    cx="72"
                    cy="50"
                    r={fullPower ? 12 : leftLedsLit > 4 ? 6 : 0}
                    fill="#FFFFFF"
                    opacity={fullPower ? 1 : 0.6}
                    className="transition-all duration-300"
                  />
                  <circle
                    cx="162"
                    cy="45"
                    r={fullPower ? 12 : leftLedsLit > 6 ? 6 : 0}
                    fill="#FFFFFF"
                    opacity={fullPower ? 1 : 0.6}
                    className="transition-all duration-300"
                  />
                </svg>
              </div>

              {/* Technical Alignment Label */}
              <span className="font-mono text-[9px] text-[#00A3E0]/70 tracking-widest mt-1">
                L-LASER // {leftLedsLit}/8 ASSEMBLED
              </span>
            </div>

            {/* ======================================================== */}
            {/* SUBTLE CENTRAL ARCHITECTURAL GRILLE WIREFRAME */}
            {/* (Delicate technical stroke for visual balance, zero car body) */}
            {/* ======================================================== */}
            <div className="w-16 sm:w-24 md:w-32 h-14 sm:h-18 flex items-center justify-center space-x-1.5 opacity-25">
              <div className="w-1/2 h-full rounded-lg border border-[#1769AA]/60 grid grid-cols-3 p-0.5">
                <div className="border-r border-[#00A3E0]/30" />
                <div className="border-r border-[#00A3E0]/30" />
              </div>
              <div className="w-1/2 h-full rounded-lg border border-[#1769AA]/60 grid grid-cols-3 p-0.5">
                <div className="border-r border-[#00A3E0]/30" />
                <div className="border-r border-[#00A3E0]/30" />
              </div>
            </div>

            {/* ======================================================== */}
            {/* RIGHT DIGITAL HEADLIGHT ASSEMBLY (MIRRORED PRECISION) */}
            {/* ======================================================== */}
            <div className="relative flex flex-col items-center">
              <div
                className="relative w-40 sm:w-56 md:w-64 h-20 sm:h-24 transition-all duration-500"
                style={{
                  filter: fullPower
                    ? 'drop-shadow(0 0 20px #8FC9F5) drop-shadow(0 0 45px #00A3E0)'
                    : 'drop-shadow(0 0 8px rgba(0, 163, 224, 0.4))'
                }}
              >
                <svg viewBox="0 0 240 90" className="w-full h-full transform scale-x-[-1]">
                  {/* Headlight Outer Structural Outline */}
                  <path
                    d="M12 28 L210 14 C225 18, 235 34, 230 60 L24 75 C10 72, 4 50, 12 28 Z"
                    fill="none"
                    stroke="#1769AA"
                    strokeWidth="1.5"
                    strokeDasharray="600"
                    strokeDashoffset={phase >= 2 ? "0" : "600"}
                    className="transition-all duration-1000 ease-out"
                    opacity={fullPower ? 0.9 : 0.45}
                  />

                  {/* Upper Laser Eyebrow Guide Bar */}
                  <path
                    d="M22 25 L215 12"
                    fill="none"
                    stroke="url(#laserStroke)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="250"
                    strokeDashoffset={phase >= 2 ? "0" : "250"}
                    className="transition-all duration-700 ease-out"
                    opacity={fullPower ? 1 : 0.6}
                  />

                  {/* Inner Angular DRL Halo Outline */}
                  <path
                    d="M45 36 L92 32 C99 32, 103 37, 101 44 L97 60 C95 66, 89 69, 82 69 L52 70 C45 70, 41 64, 43 58 Z"
                    fill="none"
                    stroke={fullPower ? "#FFFFFF" : "#00A3E0"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="300"
                    strokeDashoffset={phase >= 2 ? "0" : "300"}
                    className="transition-all duration-800 ease-out"
                    opacity={fullPower ? 1 : 0.7}
                  />

                  {/* Outer Angular DRL Halo Outline */}
                  <path
                    d="M130 29 L185 24 C193 24, 198 29, 196 36 L191 54 C189 61, 183 64, 175 64 L138 66 C131 66, 127 60, 129 53 Z"
                    fill="none"
                    stroke={fullPower ? "#FFFFFF" : "#00A3E0"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="300"
                    strokeDashoffset={phase >= 2 ? "0" : "300"}
                    className="transition-all duration-800 ease-out"
                    opacity={fullPower ? 1 : 0.7}
                  />

                  {/* Progressive Individual LED Diodes (Inner Cluster: 4 diodes) */}
                  {[
                    { cx: 48, cy: 37 },
                    { cx: 70, cy: 34 },
                    { cx: 98, cy: 45 },
                    { cx: 65, cy: 69 },
                  ].map((led, idx) => (
                    <circle
                      key={`right-led-in-${idx}`}
                      cx={led.cx}
                      cy={led.cy}
                      r={rightLedsLit > idx ? 3.5 : 1.5}
                      fill={rightLedsLit > idx ? (fullPower ? "#FFFFFF" : "#8FC9F5") : "#0B1625"}
                      stroke="#00A3E0"
                      strokeWidth="1"
                      className="transition-all duration-200"
                    />
                  ))}

                  {/* Progressive Individual LED Diodes (Outer Cluster: 4 diodes) */}
                  {[
                    { cx: 135, cy: 30 },
                    { cx: 160, cy: 26 },
                    { cx: 194, cy: 38 },
                    { cx: 155, cy: 65 },
                  ].map((led, idx) => (
                    <circle
                      key={`right-led-out-${idx}`}
                      cx={led.cx}
                      cy={led.cy}
                      r={rightLedsLit > idx + 4 ? 3.5 : 1.5}
                      fill={rightLedsLit > idx + 4 ? (fullPower ? "#FFFFFF" : "#8FC9F5") : "#0B1625"}
                      stroke="#00A3E0"
                      strokeWidth="1"
                      className="transition-all duration-200"
                    />
                  ))}

                  {/* High-Intensity Xenon Projector Core Lenses */}
                  <circle
                    cx="72"
                    cy="50"
                    r={fullPower ? 12 : rightLedsLit > 4 ? 6 : 0}
                    fill="#FFFFFF"
                    opacity={fullPower ? 1 : 0.6}
                    className="transition-all duration-300"
                  />
                  <circle
                    cx="162"
                    cy="45"
                    r={fullPower ? 12 : rightLedsLit > 6 ? 6 : 0}
                    fill="#FFFFFF"
                    opacity={fullPower ? 1 : 0.6}
                    className="transition-all duration-300"
                  />
                </svg>
              </div>

              {/* Technical Alignment Label */}
              <span className="font-mono text-[9px] text-[#00A3E0]/70 tracking-widest mt-1">
                R-LASER // {rightLedsLit}/8 ASSEMBLED
              </span>
            </div>
          </div>

          {/* ============================================================== */}
          {/* STAGES 4 & 5: DRAMATIC NAME REVEAL ILLUMINATED BY THE HEADLIGHTS */}
          {/* ============================================================== */}
          <AnimatePresence>
            {phase >= 4 && (
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-4 sm:bottom-10 z-30 flex flex-col items-center text-center px-4 w-full"
              >
                {/* Colossal Letter-by-Letter Typography */}
                <div className="flex flex-col sm:flex-row items-center sm:space-x-8 mb-3">
                  <div className="flex space-x-1 sm:space-x-2">
                    {firstNameLetters.map((l, i) => (
                      <motion.span
                        key={`fn-${i}`}
                        initial={{ opacity: 0, y: 25, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ delay: i * 0.05, duration: 0.45 }}
                        className="font-condensed text-6xl sm:text-8xl md:text-9xl font-black tracking-tight text-white drop-shadow-[0_0_35px_rgba(244,247,250,0.6)]"
                      >
                        {l}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex space-x-1 sm:space-x-2">
                    {lastNameLetters.map((l, i) => (
                      <motion.span
                        key={`ln-${i}`}
                        initial={{ opacity: 0, y: 25, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ delay: 0.32 + i * 0.05, duration: 0.45 }}
                        className="font-condensed text-6xl sm:text-8xl md:text-9xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#8FC9F5] via-[#00A3E0] to-[#1769AA] drop-shadow-[0_0_40px_rgba(0,163,224,0.8)]"
                      >
                        {l}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Stage 5: Professional Identity */}
                {phase >= 5 && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center space-y-1.5 mb-6"
                  >
                    <div className="flex flex-wrap items-center justify-center gap-x-3 text-xs sm:text-sm font-mono tracking-widest text-[#F4F7FA] uppercase">
                      <span className="text-[#00A3E0] font-bold">PROBLEM SOLVER.</span>
                      <span className="text-white font-bold">DEVELOPER.</span>
                      <span className="text-[#8FC9F5] font-bold">AI ENTHUSIAST.</span>
                    </div>

                    <p className="text-[11px] sm:text-xs font-mono text-[#8793A3] tracking-widest uppercase">
                      NEWTON SCHOOL OF TECHNOLOGY × ADYPU
                    </p>

                    <p className="text-[10px] font-mono text-[#00A3E0] tracking-[0.25em] uppercase font-bold pt-1">
                      BUILT DIFFERENT. DRIVEN BY CURIOSITY.
                    </p>
                  </motion.div>
                )}

                {/* Stage 6: Enter Experience Button */}
                {phase >= 6 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <button
                      onClick={handleEnter}
                      className="group relative inline-flex items-center space-x-3 px-9 py-4 rounded-full bg-gradient-to-r from-[#1769AA] to-[#00A3E0] text-white font-condensed font-bold text-lg tracking-widest uppercase hover:shadow-[0_0_45px_rgba(0,163,224,0.85)] transition-all duration-300 transform hover:scale-105 active:scale-95 border border-white/20"
                    >
                      <span>ENTER EXPERIENCE</span>
                      <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Bottom Automotive Telemetry Calibration Status */}
      <div className="absolute bottom-6 left-6 right-6 hidden md:flex items-center justify-between z-30 font-mono text-[10px] text-[#8793A3]/70 border-t border-white/5 pt-3">
        <div className="flex items-center space-x-4">
          <span>SYS.CALIB: 100% OK</span>
          <span>•</span>
          <span>OPTICS: BMW M DIGITAL HEADLIGHT ASSEMBLY</span>
          <span>•</span>
          <span>INSTITUTION: NST × ADYPU</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>PHASE: {phase}/6</span>
          <div className="w-24 h-1 bg-[#0B1625] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#1769AA] via-[#00A3E0] to-[#8FC9F5] transition-all duration-300"
              style={{ width: `${(phase / 6) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
