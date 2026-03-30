// ─── AUDIO MANAGER v2 — BOSS SOUND DESIGN ────────────────────────────────────
// All sounds synthesized via Web Audio API — no external files needed.
// Focus: SCARY, INTIMIDATING, EXCITING sounds that make viewers react.

type SoundId =
  | 'correct' | 'wrong' | 'hit' | 'skill' | 'victory' | 'defeat'
  | 'combo' | 'ultimate' | 'enrage' | 'tick' | 'boss_roar' | 'heartbeat'
  | 'boss_attack' | 'boss_death' | 'streak_up' | 'countdown';

type MusicId = 'boss1' | 'boss2' | 'boss3' | 'boss4' | 'boss5';

class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private heartbeatGain: GainNode | null = null;
  private currentMusic: MusicId | null = null;
  private musicInterval: ReturnType<typeof setInterval> | null = null;
  private heartbeatInterval: ReturnType<typeof setInterval> | null = null;
  private enabled = true;
  private initialized = false;
  private heartbeating = false;

  init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.55;
      this.masterGain.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.9;
      this.sfxGain.connect(this.masterGain);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.14;
      this.musicGain.connect(this.masterGain);

      this.heartbeatGain = this.ctx.createGain();
      this.heartbeatGain.gain.value = 0;
      this.heartbeatGain.connect(this.masterGain);

      this.initialized = true;
    } catch (e) {
      console.warn('[AudioManager] Web Audio not available');
    }
  }

  private ctx_(): AudioContext | null {
    if (!this.initialized) this.init();
    if (!this.ctx || !this.enabled) return null;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  // ── OSCILLATOR HELPER ──────────────────────────────────────────────────────
  private osc(
    ctx: AudioContext, dest: AudioNode,
    freq: number, type: OscillatorType, gain: number,
    startTime: number, duration: number,
    freqEnd?: number, gainEnd?: number
  ) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, startTime);
    if (freqEnd !== undefined) o.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 0.01), startTime + duration);
    g.gain.setValueAtTime(gain, startTime);
    g.gain.exponentialRampToValueAtTime(gainEnd ?? 0.001, startTime + duration);
    o.connect(g); g.connect(dest);
    o.start(startTime); o.stop(startTime + duration + 0.02);
  }

  // ── NOISE HELPER (for impact/roar) ────────────────────────────────────────
  private noise(
    ctx: AudioContext, dest: AudioNode,
    duration: number, gainVal: number, startTime: number,
    lowFreq = 80, highFreq = 400
  ) {
    const bufLen = ctx.sampleRate * duration;
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1);

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = (lowFreq + highFreq) / 2;
    filt.Q.value = 0.5;

    const g = ctx.createGain();
    g.gain.setValueAtTime(gainVal, startTime);
    g.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    src.connect(filt); filt.connect(g); g.connect(dest);
    src.start(startTime); src.stop(startTime + duration + 0.02);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // SFX LIBRARY
  // ═══════════════════════════════════════════════════════════════════════════
  play(id: SoundId) {
    const ctx = this.ctx_();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    switch (id) {
      case 'correct': this._correct(ctx, this.sfxGain, now); break;
      case 'wrong': this._wrong(ctx, this.sfxGain, now); break;
      case 'hit': this._hit(ctx, this.sfxGain, now); break;
      case 'skill': this._skill(ctx, this.sfxGain, now); break;
      case 'victory': this._victory(ctx, this.sfxGain, now); break;
      case 'defeat': this._defeat(ctx, this.sfxGain, now); break;
      case 'combo': this._combo(ctx, this.sfxGain, now); break;
      case 'ultimate': this._ultimate(ctx, this.sfxGain, now); break;
      case 'enrage': this._enrage(ctx, this.sfxGain, now); break;
      case 'tick': this._tick(ctx, this.sfxGain, now); break;
      case 'boss_roar': this._bossRoar(ctx, this.sfxGain, now); break;
      case 'heartbeat': this._heartbeat(ctx, this.sfxGain, now); break;
      case 'boss_attack': this._bossAttack(ctx, this.sfxGain, now); break;
      case 'boss_death': this._bossDeath(ctx, this.sfxGain, now); break;
      case 'streak_up': this._streakUp(ctx, this.sfxGain, now); break;
      case 'countdown': this._countdown(ctx, this.sfxGain, now); break;
    }
  }

  // ── CORRECT ────────────────────────────────────────────────────────────────
  private _correct(ctx: AudioContext, dest: AudioNode, t: number) {
    // Ascending power chord
    [0, 0.08, 0.16].forEach((delay, i) => {
      const freqs = [523, 659, 784];
      this.osc(ctx, dest, freqs[i], 'sine', 0.45, t + delay, 0.25 + i * 0.05);
    });
    // Shimmer
    this.osc(ctx, dest, 1567, 'sine', 0.25, t + 0.22, 0.35, 2000, 0.001);
  }

  // ── WRONG ──────────────────────────────────────────────────────────────────
  private _wrong(ctx: AudioContext, dest: AudioNode, t: number) {
    // Descending groan
    this.osc(ctx, dest, 300, 'sawtooth', 0.5, t, 0.12, 150, 0.001);
    this.osc(ctx, dest, 220, 'sawtooth', 0.5, t + 0.1, 0.15, 100, 0.001);
    this.osc(ctx, dest, 160, 'sawtooth', 0.4, t + 0.22, 0.2, 80, 0.001);
    // Noise thud
    this.noise(ctx, dest, 0.18, 0.35, t, 60, 200);
  }

  // ── HIT IMPACT ─────────────────────────────────────────────────────────────
  private _hit(ctx: AudioContext, dest: AudioNode, t: number) {
    // Sharp crack
    this.osc(ctx, dest, 800, 'square', 0.7, t, 0.04, 200, 0.001);
    this.osc(ctx, dest, 200, 'sine', 0.5, t, 0.12, 60, 0.001);
    this.noise(ctx, dest, 0.08, 0.5, t, 150, 600);
  }

  // ── SKILL ──────────────────────────────────────────────────────────────────
  private _skill(ctx: AudioContext, dest: AudioNode, t: number) {
    // Charging power-up sound
    this.osc(ctx, dest, 150, 'sawtooth', 0.4, t, 0.5, 800, 0.001);
    this.osc(ctx, dest, 300, 'square', 0.3, t + 0.1, 0.4, 1200, 0.001);
    this.osc(ctx, dest, 600, 'sine', 0.35, t + 0.3, 0.3, 2000, 0.001);
    this.noise(ctx, dest, 0.5, 0.2, t + 0.2, 200, 800);
  }

  // ── BOSS ROAR (scary!) ─────────────────────────────────────────────────────
  private _bossRoar(ctx: AudioContext, dest: AudioNode, t: number) {
    // Sub bass rumble
    this.osc(ctx, dest, 45, 'sine', 0.7, t, 1.2, 30, 0.001);
    // Mid growl layers
    this.osc(ctx, dest, 90, 'sawtooth', 0.55, t, 1.0, 55, 0.001);
    this.osc(ctx, dest, 135, 'sawtooth', 0.35, t + 0.05, 0.9, 70, 0.001);
    // Formant shaping
    this.osc(ctx, dest, 320, 'square', 0.25, t + 0.1, 0.7, 180, 0.001);
    // Screech overtone
    this.osc(ctx, dest, 1800, 'sawtooth', 0.15, t + 0.3, 0.6, 400, 0.001);
    // Breath noise
    this.noise(ctx, dest, 1.0, 0.3, t, 60, 300);
    this.noise(ctx, dest, 0.8, 0.2, t + 0.2, 300, 1200);
  }

  // ── BOSS ATTACK (scary whoosh) ─────────────────────────────────────────────
  private _bossAttack(ctx: AudioContext, dest: AudioNode, t: number) {
    // Swoosh
    this.osc(ctx, dest, 600, 'sawtooth', 0.4, t, 0.3, 80, 0.001);
    this.noise(ctx, dest, 0.3, 0.55, t, 100, 800);
    // Impact bass
    this.osc(ctx, dest, 80, 'sine', 0.8, t + 0.25, 0.4, 30, 0.001);
    this.noise(ctx, dest, 0.25, 0.5, t + 0.25, 50, 250);
  }

  // ── ENRAGE (terrifying!) ───────────────────────────────────────────────────
  private _enrage(ctx: AudioContext, dest: AudioNode, t: number) {
    // Deep explosive roar
    this.osc(ctx, dest, 55, 'sine', 0.8, t, 1.5, 28, 0.001);
    this.osc(ctx, dest, 110, 'sawtooth', 0.6, t, 1.3, 55, 0.001);
    this.osc(ctx, dest, 165, 'square', 0.4, t + 0.1, 1.0, 80, 0.001);
    this.osc(ctx, dest, 440, 'sawtooth', 0.3, t + 0.2, 0.8, 220, 0.001);
    // Screaming overtones
    this.osc(ctx, dest, 2200, 'sawtooth', 0.2, t + 0.4, 0.6, 600, 0.001);
    this.osc(ctx, dest, 3500, 'sine', 0.15, t + 0.5, 0.4, 1000, 0.001);
    // Rumble noise
    this.noise(ctx, dest, 1.5, 0.4, t, 40, 200);
    this.noise(ctx, dest, 0.8, 0.25, t + 0.3, 400, 2000);
  }

  // ── HEARTBEAT (low HP) ─────────────────────────────────────────────────────
  private _heartbeat(ctx: AudioContext, dest: AudioNode, t: number) {
    // Thump 1
    this.osc(ctx, dest, 65, 'sine', 0.7, t, 0.08, 40, 0.001);
    this.noise(ctx, dest, 0.07, 0.4, t, 40, 120);
    // Thump 2 (echo)
    this.osc(ctx, dest, 50, 'sine', 0.4, t + 0.1, 0.08, 35, 0.001);
    this.noise(ctx, dest, 0.06, 0.25, t + 0.1, 40, 100);
  }

  // ── BOSS DEATH ─────────────────────────────────────────────────────────────
  private _bossDeath(ctx: AudioContext, dest: AudioNode, t: number) {
    // Descending collapse
    this.osc(ctx, dest, 800, 'sawtooth', 0.6, t, 2.0, 20, 0.001);
    this.osc(ctx, dest, 400, 'sawtooth', 0.5, t + 0.2, 1.8, 15, 0.001);
    this.osc(ctx, dest, 200, 'sine', 0.7, t + 0.5, 1.5, 10, 0.001);
    // Explosion noise
    this.noise(ctx, dest, 0.8, 0.7, t, 50, 500);
    this.noise(ctx, dest, 1.5, 0.3, t + 0.3, 20, 100);
    // Distant rumble
    this.osc(ctx, dest, 40, 'sine', 0.8, t + 0.8, 1.5, 20, 0.001);
  }

  // ── VICTORY ────────────────────────────────────────────────────────────────
  private _victory(ctx: AudioContext, dest: AudioNode, t: number) {
    const melody = [523, 659, 784, 1047, 784, 1047, 1319, 1047];
    melody.forEach((f, i) => {
      this.osc(ctx, dest, f, 'sine', 0.45, t + i * 0.15, 0.28, f * 1.01, 0.001);
    });
    // Harmony
    [523, 659, 784].forEach((f, i) => {
      this.osc(ctx, dest, f * 1.5, 'sine', 0.2, t + i * 0.15 + 0.07, 0.25, f * 1.52, 0.001);
    });
    // Shimmer
    this.noise(ctx, dest, 2.0, 0.08, t, 3000, 8000);
  }

  // ── DEFEAT ─────────────────────────────────────────────────────────────────
  private _defeat(ctx: AudioContext, dest: AudioNode, t: number) {
    const descend = [440, 392, 349, 311, 261, 220, 185, 156];
    descend.forEach((f, i) => {
      this.osc(ctx, dest, f, 'sawtooth', 0.3 - i * 0.02, t + i * 0.22, 0.35, f * 0.98, 0.001);
    });
    this.noise(ctx, dest, 2.0, 0.12, t + 1, 30, 80);
  }

  // ── COMBO ──────────────────────────────────────────────────────────────────
  private _combo(ctx: AudioContext, dest: AudioNode, t: number) {
    [880, 1108, 1318, 1760].forEach((f, i) => {
      this.osc(ctx, dest, f, 'square', 0.35, t + i * 0.06, 0.15, f * 1.005, 0.001);
    });
    this.osc(ctx, dest, 2637, 'sine', 0.4, t + 0.22, 0.3, 3000, 0.001);
  }

  // ── STREAK UP ──────────────────────────────────────────────────────────────
  private _streakUp(ctx: AudioContext, dest: AudioNode, t: number) {
    // Rising power-up notes
    const notes = [523, 659, 784, 1047, 1318, 1568];
    notes.forEach((f, i) => {
      this.osc(ctx, dest, f, 'sine', 0.4, t + i * 0.07, 0.2, f * 1.01, 0.001);
    });
    // Synth sweep
    this.osc(ctx, dest, 200, 'sawtooth', 0.3, t, 0.5, 2000, 0.001);
  }

  // ── ULTIMATE GIFT ──────────────────────────────────────────────────────────
  private _ultimate(ctx: AudioContext, dest: AudioNode, t: number) {
    // Epic buildup
    [55, 82, 110, 165, 220, 330, 440, 660].forEach((f, i) => {
      this.osc(ctx, dest, f, 'sawtooth', 0.35, t + i * 0.06, 0.5 + i * 0.08, f * 1.002, 0.001);
    });
    this.osc(ctx, dest, 1320, 'sine', 0.6, t + 0.5, 1.2, 1800, 0.001);
    // Explosion noise
    this.noise(ctx, dest, 0.6, 0.5, t + 0.4, 80, 400);
    this.noise(ctx, dest, 0.8, 0.2, t + 0.8, 2000, 8000);
  }

  // ── TICK ───────────────────────────────────────────────────────────────────
  private _tick(ctx: AudioContext, dest: AudioNode, t: number) {
    this.osc(ctx, dest, 2000, 'square', 0.25, t, 0.05, 1800, 0.001);
  }

  // ── COUNTDOWN ──────────────────────────────────────────────────────────────
  private _countdown(ctx: AudioContext, dest: AudioNode, t: number) {
    this.osc(ctx, dest, 1760, 'sine', 0.5, t, 0.08, 1760, 0.001);
    this.osc(ctx, dest, 880, 'sine', 0.3, t, 0.12, 880, 0.001);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // MUSIC SYSTEM — Boss-themed ambient
  // ═══════════════════════════════════════════════════════════════════════════
  private themes: Record<MusicId, { notes: number[]; tempo: number; wave: OscillatorType; sub: boolean }> = {
    boss1: { notes: [110, 138, 164, 110, 146, 130, 110, 123], tempo: 520, wave: 'sawtooth', sub: true },
    boss2: { notes: [82, 110, 130, 164, 82, 130, 138, 196], tempo: 460, wave: 'square', sub: true },
    boss3: { notes: [196, 246, 220, 246, 196, 164, 220, 196], tempo: 400, wave: 'sawtooth', sub: true },
    boss4: { notes: [220, 277, 330, 415, 247, 311, 330, 440], tempo: 360, wave: 'square', sub: false },
    boss5: { notes: [55, 73, 87, 110, 73, 87, 110, 73], tempo: 300, wave: 'sawtooth', sub: true },
  };

  startMusic(id: MusicId) {
    if (this.currentMusic === id) return;
    this.stopMusic();
    this.currentMusic = id;
    const ctx = this.ctx_();
    if (!ctx || !this.musicGain) return;
    const theme = this.themes[id];
    let ni = 0;

    const playNote = () => {
      if (!ctx || !this.musicGain || this.currentMusic !== id) return;
      const now = ctx.currentTime;
      const freq = theme.notes[ni % theme.notes.length];
      const dur = (theme.tempo / 1000) * 0.75;
      this.osc(ctx, this.musicGain, freq, theme.wave, 0.07, now, dur, freq * 0.998, 0.001);
      if (theme.sub) this.osc(ctx, this.musicGain, freq / 2, 'sine', 0.12, now, dur * 1.2, freq / 2 * 0.996, 0.001);
      ni++;
    };

    playNote();
    this.musicInterval = setInterval(playNote, theme.tempo);
  }

  stopMusic() {
    if (this.musicInterval) { clearInterval(this.musicInterval); this.musicInterval = null; }
    this.currentMusic = null;
  }

  // ─── HEARTBEAT SYSTEM ─────────────────────────────────────────────────────
  startHeartbeat(fast = false) {
    if (this.heartbeating) return;
    this.heartbeating = true;
    const ctx = this.ctx_();
    if (!ctx || !this.heartbeatGain) return;

    // Fade in heartbeat volume
    this.heartbeatGain.gain.setTargetAtTime(0.5, ctx.currentTime, 0.5);

    const bpm = fast ? 140 : 80;
    const interval = (60 / bpm) * 1000;

    this.heartbeatInterval = setInterval(() => {
      const c = this.ctx_();
      if (!c || !this.heartbeatGain) return;
      const now = c.currentTime;
      this.osc(c, this.heartbeatGain, 70, 'sine', 0.8, now, 0.08, 45, 0.001);
      this.osc(c, this.heartbeatGain, 55, 'sine', 0.5, now + 0.1, 0.07, 40, 0.001);
    }, interval);
  }

  stopHeartbeat() {
    if (!this.heartbeating) return;
    this.heartbeating = false;
    if (this.heartbeatInterval) { clearInterval(this.heartbeatInterval); this.heartbeatInterval = null; }
    const ctx = this.ctx_();
    if (ctx && this.heartbeatGain) {
      this.heartbeatGain.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
    }
  }

  setEnabled(val: boolean) {
    this.enabled = val;
    if (!val) { this.stopMusic(); this.stopHeartbeat(); }
    if (this.masterGain) this.masterGain.gain.value = val ? 0.55 : 0;
  }

  isEnabled() { return this.enabled; }
}

export const audioManager = new AudioManager();
