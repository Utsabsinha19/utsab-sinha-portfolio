/**
 * Procedural Web Audio API sound engine for UTSAB.OS.
 * Muted by default. Zero external audio assets required.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (enabled) {
      this.ensureContext();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(freq: number, endFreq: number, duration: number, type: OscillatorType, gainPeak: number) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  keyClick() {
    this.tone(520 + Math.random() * 80, 180, 0.025, "square", 0.018);
  }

  lockOn() {
    this.tone(660, 880, 0.08, "sine", 0.032);
    setTimeout(() => this.tone(990, 990, 0.07, "sine", 0.02), 55);
  }

  success() {
    this.tone(440, 660, 0.09, "triangle", 0.03);
    setTimeout(() => this.tone(660, 880, 0.12, "triangle", 0.025), 80);
  }

  error() {
    this.tone(240, 140, 0.14, "sawtooth", 0.025);
  }

  modeSwitch() {
    this.tone(320, 640, 0.12, "sine", 0.028);
  }

  boot() {
    this.tone(110, 220, 0.35, "sine", 0.025);
  }
}

export const sound = new SoundEngine();
