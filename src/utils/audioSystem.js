// Advanced Web Audio API Engine & Telemetry Sound System
// Procedurally synthesizes high-performance BMW twin-turbo engine ignition,
// throttle revs, ambient sub-frequency hums, and UI feedback without external MP3 dependencies.

class AudioController {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientGain = null;
    this.ambientOsc1 = null;
    this.ambientOsc2 = null;

    // Load persisted state if exists
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('bmw_portfolio_sound_enabled');
      this.enabled = saved === 'true';
    }
  }

  initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setEnabled(state) {
    this.enabled = state;
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('bmw_portfolio_sound_enabled', state ? 'true' : 'false');
    }
    if (state) {
      this.initContext();
      this.startAtmosphere();
    } else {
      this.stopAtmosphere();
    }
  }

  toggle() {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  // Realistic BMW M Twin-Turbo Engine Ignition & Exhaust Roar
  playEngineIgnition() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    // 1. Starter motor crank (rhythmic metallic pulses)
    for (let i = 0; i < 4; i++) {
      const crankOsc = this.ctx.createOscillator();
      const crankGain = this.ctx.createGain();
      crankOsc.type = 'sawtooth';
      crankOsc.frequency.setValueAtTime(45 + i * 5, t + i * 0.12);
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(120, t + i * 0.12);
      filter.Q.setValueAtTime(3, t + i * 0.12);

      crankGain.gain.setValueAtTime(0, t + i * 0.12);
      crankGain.gain.linearRampToValueAtTime(0.25, t + i * 0.12 + 0.03);
      crankGain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.12 + 0.1);

      crankOsc.connect(filter);
      filter.connect(crankGain);
      crankGain.connect(this.ctx.destination);

      crankOsc.start(t + i * 0.12);
      crankOsc.stop(t + i * 0.12 + 0.12);
    }

    // 2. Engine Catch & Powerful Exhaust Surge at t + 0.55s
    const fireTime = t + 0.55;

    // Low sub rumble (cylinders firing)
    const rumbleOsc = this.ctx.createOscillator();
    const rumbleGain = this.ctx.createGain();
    rumbleOsc.type = 'sawtooth';
    rumbleOsc.frequency.setValueAtTime(35, fireTime);
    rumbleOsc.frequency.exponentialRampToValueAtTime(140, fireTime + 0.35);
    rumbleOsc.frequency.exponentialRampToValueAtTime(55, fireTime + 1.6);

    const rumbleFilter = this.ctx.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.setValueAtTime(180, fireTime);
    rumbleFilter.frequency.linearRampToValueAtTime(480, fireTime + 0.35);
    rumbleFilter.frequency.exponentialRampToValueAtTime(140, fireTime + 1.8);

    rumbleGain.gain.setValueAtTime(0, fireTime);
    rumbleGain.gain.linearRampToValueAtTime(0.4, fireTime + 0.15);
    rumbleGain.gain.exponentialRampToValueAtTime(0.01, fireTime + 2.0);

    rumbleOsc.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(this.ctx.destination);

    rumbleOsc.start(fireTime);
    rumbleOsc.stop(fireTime + 2.2);

    // Mid-range raspy BMW exhaust bark
    const barkOsc = this.ctx.createOscillator();
    const barkGain = this.ctx.createGain();
    barkOsc.type = 'triangle';
    barkOsc.frequency.setValueAtTime(70, fireTime);
    barkOsc.frequency.exponentialRampToValueAtTime(260, fireTime + 0.3);
    barkOsc.frequency.exponentialRampToValueAtTime(90, fireTime + 1.5);

    barkGain.gain.setValueAtTime(0, fireTime);
    barkGain.gain.linearRampToValueAtTime(0.2, fireTime + 0.1);
    barkGain.gain.exponentialRampToValueAtTime(0.001, fireTime + 1.8);

    barkOsc.connect(barkGain);
    barkGain.connect(this.ctx.destination);

    barkOsc.start(fireTime);
    barkOsc.stop(fireTime + 1.9);

    // High turbo spool hiss
    const bufferSize = this.ctx.sampleRate * 1.5;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1800, fireTime);
    noiseFilter.frequency.exponentialRampToValueAtTime(3200, fireTime + 0.5);
    noiseFilter.frequency.exponentialRampToValueAtTime(1200, fireTime + 1.5);
    noiseFilter.Q.setValueAtTime(4.0, fireTime);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0, fireTime);
    noiseGain.gain.linearRampToValueAtTime(0.08, fireTime + 0.3);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, fireTime + 1.5);

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);

    whiteNoise.start(fireTime + 0.1);
    whiteNoise.stop(fireTime + 1.6);
  }

  // Headlight activation sound (Laser LED pulse)
  playHeadlightPulse() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.25);

    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.45);
  }

  // High-performance Throttle Rev Burst
  playThrottleRev() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.3);
    osc.frequency.exponentialRampToValueAtTime(65, t + 1.1);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, t);
    filter.frequency.exponentialRampToValueAtTime(850, t + 0.3);
    filter.frequency.exponentialRampToValueAtTime(180, t + 1.1);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.linearRampToValueAtTime(0.28, t + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 1.25);
  }

  // Telemetry click sound
  playClick() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.06);

    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.07);
  }

  // Telemetry hover sound
  playHover() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(380, t);
    osc.frequency.exponentialRampToValueAtTime(540, t + 0.04);

    gain.gain.setValueAtTime(0.02, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.05);
  }

  // Low frequency cinematic dark atmosphere drone
  startAtmosphere() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx || this.ambientOsc1) return;

    const t = this.ctx.currentTime;
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.001, t);
    this.ambientGain.gain.linearRampToValueAtTime(0.035, t + 2.5);

    this.ambientOsc1 = this.ctx.createOscillator();
    this.ambientOsc1.type = 'sine';
    this.ambientOsc1.frequency.setValueAtTime(55, t); // A1 note

    this.ambientOsc2 = this.ctx.createOscillator();
    this.ambientOsc2.type = 'triangle';
    this.ambientOsc2.frequency.setValueAtTime(82.5, t); // E2 note fifth harmonic

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(120, t);

    this.ambientOsc1.connect(filter);
    this.ambientOsc2.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.ctx.destination);

    this.ambientOsc1.start();
    this.ambientOsc2.start();
  }

  stopAtmosphere() {
    if (this.ambientGain && this.ctx) {
      const t = this.ctx.currentTime;
      this.ambientGain.gain.linearRampToValueAtTime(0.0001, t + 0.8);
      setTimeout(() => {
        if (this.ambientOsc1) {
          try { this.ambientOsc1.stop(); } catch (e) {}
          this.ambientOsc1 = null;
        }
        if (this.ambientOsc2) {
          try { this.ambientOsc2.stop(); } catch (e) {}
          this.ambientOsc2 = null;
        }
      }, 900);
    }
  }
}

export const audioSystem = new AudioController();

