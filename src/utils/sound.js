// Ultra-High-Tech Tactile Mechanical Sound Engine (Web Audio API)
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playClick();
    }
    return this.enabled;
  }

  // Hover sound disabled - 100% silent on hover as requested!
  playHover() {
    // Intentionally silent so hover is smooth, quiet, and unobtrusive
    return;
  }

  // Premium High-Tech Tactile Mechanical Click
  // Combines a high-frequency micro-snap, resonant tech harmonic, and tactile sub-thump
  playClick() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // 1. Transient High-Tech Mechanical Snap (1800Hz -> 800Hz in 18ms)
      const oscSnap = this.ctx.createOscillator();
      const gainSnap = this.ctx.createGain();
      oscSnap.type = 'triangle';
      oscSnap.frequency.setValueAtTime(1800, t);
      oscSnap.frequency.exponentialRampToValueAtTime(800, t + 0.018);

      gainSnap.gain.setValueAtTime(0.22, t);
      gainSnap.gain.exponentialRampToValueAtTime(0.001, t + 0.018);

      oscSnap.connect(gainSnap);
      gainSnap.connect(this.ctx.destination);
      oscSnap.start(t);
      oscSnap.stop(t + 0.018);

      // 2. Resonant Digital Harmonic Pulse (560Hz -> 280Hz in 38ms)
      const oscPulse = this.ctx.createOscillator();
      const gainPulse = this.ctx.createGain();
      oscPulse.type = 'sine';
      oscPulse.frequency.setValueAtTime(560, t);
      oscPulse.frequency.exponentialRampToValueAtTime(280, t + 0.038);

      gainPulse.gain.setValueAtTime(0.18, t);
      gainPulse.gain.exponentialRampToValueAtTime(0.001, t + 0.038);

      oscPulse.connect(gainPulse);
      gainPulse.connect(this.ctx.destination);
      oscPulse.start(t);
      oscPulse.stop(t + 0.038);

      // 3. Tactile Sub-Impulse for satisfying physical weight (120Hz in 25ms)
      const oscSub = this.ctx.createOscillator();
      const gainSub = this.ctx.createGain();
      oscSub.type = 'sine';
      oscSub.frequency.setValueAtTime(120, t);
      oscSub.frequency.exponentialRampToValueAtTime(45, t + 0.025);

      gainSub.gain.setValueAtTime(0.12, t);
      gainSub.gain.exponentialRampToValueAtTime(0.001, t + 0.025);

      oscSub.connect(gainSub);
      gainSub.connect(this.ctx.destination);
      oscSub.start(t);
      oscSub.stop(t + 0.025);
    } catch {
      // Audio context might be restricted
    }
  }

  playPowerUp() {
    this.playClick();
  }

  // High-Tech Cyber Chime on form submission / resume download
  playSuccess() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const notes = [659.25, 880.00, 1046.50]; // E, A, C tech triad
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const start = t + i * 0.06;
        gain.gain.setValueAtTime(0.15, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.14);
      });
    } catch {
      // Audio context might be restricted
    }
  }
}

export const soundFX = new SoundFX();
