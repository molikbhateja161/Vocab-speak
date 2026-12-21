/**
 * Procedural Web Audio synthesizer adapted from Jellico's `Ua` sound module.
 * Produces tactile squish, poke, stretch, pop, morph, gulp, and wobble sounds.
 */
class JellyAudio {
  enabled = false;
  ctx = null;
  out = null;
  bus = null;
  noise = null;
  hum = null;
  rub = null;
  recent = [];
  note = 2;

  wake() {
    if (!this.enabled || typeof window === "undefined") return;
    try {
      if (!this.ctx) this.build();
      if (this.ctx?.state === "suspended") this.ctx.resume().catch(() => {});
    } catch {
      this.ctx = null;
    }
  }

  set(enabled) {
    this.enabled = !!enabled;
    if (this.enabled) this.wake();
    if (this.ctx && this.out) {
      this.out.gain.setTargetAtTime(this.enabled ? 1 : 0, this.ctx.currentTime, 0.03);
    }
  }

  build() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = (this.ctx = new AudioCtx({ latencyHint: "interactive" }));
    this.bus = ctx.createGain();
    this.out = ctx.createGain();

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 6500;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 5;
    comp.attack.value = 0.004;
    comp.release.value = 0.15;

    this.bus.gain.value = 0.7;
    this.bus.connect(comp);
    comp.connect(filter);
    filter.connect(this.out);
    this.out.connect(ctx.destination);

    this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    const mkOsc = (type, freq) => {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      amp.gain.value = 0;
      osc.start();
      return { osc, amp };
    };

    const hum = mkOsc("sine", 78);
    hum.osc.connect(hum.amp);
    hum.amp.connect(this.bus);
    this.hum = hum;

    const rub = mkOsc("sawtooth", 60);
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 7;
    band.frequency.value = 600;
    rub.osc.connect(band);
    band.connect(rub.amp);
    rub.amp.connect(this.bus);
    this.rub = { ...rub, band };
  }

  slot(duration) {
    const ctx = this.ctx;
    if (!ctx || !this.enabled) return null;
    const now = ctx.currentTime + 0.004;
    this.recent = this.recent.filter((t) => t > now);
    if (this.recent.length > 9) return null;
    this.recent.push(now + duration);
    return now;
  }

  shape(param, start, peak, attack, decay) {
    param.setValueAtTime(0, start);
    param.linearRampToValueAtTime(peak, start + attack);
    param.exponentialRampToValueAtTime(Math.max(peak * 0.004, 1e-4), start + attack + decay);
    param.linearRampToValueAtTime(0, start + attack + decay + 0.01);
  }

  tone(start, opts) {
    const ctx = this.ctx;
    const at = start + (opts.at ?? 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type ?? "sine";
    osc.frequency.setValueAtTime(opts.f, at);
    if (opts.to) osc.frequency.exponentialRampToValueAtTime(opts.to, at + opts.dur * 0.7);
    this.shape(gain.gain, at, opts.peak, opts.attack ?? 0.006, opts.dur);
    if (opts.low) {
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = opts.low;
      osc.connect(lp);
      lp.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(this.bus);
    osc.start(at);
    osc.stop(at + opts.dur + 0.05);
  }

  puff(start, opts) {
    const ctx = this.ctx;
    const at = start + (opts.at ?? 0);
    const src = ctx.createBufferSource();
    const bp = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    src.buffer = this.noise;
    src.loop = true;
    bp.type = "bandpass";
    bp.Q.value = opts.q ?? 1.4;
    bp.frequency.setValueAtTime(opts.f, at);
    if (opts.to) bp.frequency.exponentialRampToValueAtTime(opts.to, at + opts.dur);
    this.shape(gain.gain, at, opts.peak, opts.attack ?? 0.005, opts.dur);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.bus);
    src.start(at, Math.random() * 0.5);
    src.stop(at + opts.dur + 0.05);
  }

  pitch(scale = 1) {
    return Math.max(scale, 0.2) ** -0.55 * (0.95 + Math.random() * 0.1);
  }

  poke(scale = 1) {
    const t = this.slot(0.25);
    if (t === null) return;
    const p = this.pitch(scale);
    this.tone(t, { f: 190 * p, to: 78 * p, dur: 0.15, peak: 0.34 });
    this.tone(t, { f: 110 * p, to: 92 * p, at: 0.05, dur: 0.12, peak: 0.1, attack: 0.02 });
    this.puff(t, { f: 1600, dur: 0.03, peak: 0.1 });
  }

  boing(strength = 0.6, scale = 1) {
    const t = this.slot(0.7);
    if (t === null) return;
    const ctx = this.ctx;
    const p = this.pitch(scale);
    const base = (94 + 34 * strength) * p;
    const dur = 0.32 + 0.4 * strength;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const lp = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(base * 1.8, t);
    osc.frequency.exponentialRampToValueAtTime(base, t + 0.08);
    lfo.frequency.setValueAtTime(12, t);
    lfo.frequency.exponentialRampToValueAtTime(6, t + dur);
    lfoGain.gain.setValueAtTime(base * 0.34 * (0.3 + strength), t);
    lfoGain.gain.exponentialRampToValueAtTime(1, t + dur);
    lp.type = "lowpass";
    lp.frequency.value = 480 + 420 * strength;

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    osc.connect(lp);
    lp.connect(gain);
    gain.connect(this.bus);
    this.shape(gain.gain, t, 0.14 + 0.2 * strength, 0.007, dur);

    osc.start(t);
    lfo.start(t);
    osc.stop(t + dur + 0.05);
    lfo.stop(t + dur + 0.05);
  }

  pop(scale = 1) {
    const t = this.slot(0.2);
    if (t === null) return;
    const p = this.pitch(scale);
    this.tone(t, { f: 260 * p, to: 720 * p, dur: 0.075, peak: 0.34, attack: 0.004 });
    this.puff(t, { f: 1300, to: 2600, dur: 0.045, peak: 0.16 });
  }

  snap() {
    const t = this.slot(0.1);
    if (t === null) return;
    this.tone(t, { f: 900, to: 420, dur: 0.035, peak: 0.1, attack: 0.004 });
    this.puff(t, { f: 2600, dur: 0.02, peak: 0.07 });
  }

  morph(scale = 1) {
    const t = this.slot(0.5);
    if (t === null) return;
    const p = this.pitch(scale);
    this.puff(t, { f: 320 * p, to: 1500 * p, dur: 0.22, peak: 0.34, q: 4, attack: 0.1 });
    this.tone(t, { f: 130 * p, to: 330 * p, at: 0.1, dur: 0.2, peak: 0.2, attack: 0.03 });
    this.tone(t, { f: 330 * p, to: 250 * p, at: 0.28, dur: 0.16, peak: 0.12 });
  }

  gulp(scale = 1) {
    const t = this.slot(0.35);
    if (t === null) return;
    const p = this.pitch(scale);
    this.tone(t, { f: 420 * p, to: 120 * p, dur: 0.14, peak: 0.32 });
    this.tone(t, { f: 110 * p, to: 210 * p, at: 0.12, dur: 0.13, peak: 0.24, attack: 0.02 });
    this.puff(t, { f: 900, to: 400, dur: 0.1, peak: 0.14 });
  }

  stretch(amount) {
    const rub = this.rub;
    const ctx = this.ctx;
    if (!rub || !ctx || !this.enabled) return;
    const now = ctx.currentTime;
    rub.osc.frequency.setTargetAtTime((30 + 130 * amount) * (0.8 + Math.random() * 0.4), now, 0.02);
    rub.band.frequency.setTargetAtTime(440 + 800 * amount, now, 0.04);
    rub.amp.gain.cancelScheduledValues(now);
    rub.amp.gain.setTargetAtTime(0.1 * amount * Math.random(), now, 0.02);
    rub.amp.gain.setTargetAtTime(0, now + 0.08, 0.05);
  }

  wobble(amount) {
    const hum = this.hum;
    const ctx = this.ctx;
    if (!hum || !ctx || !this.enabled) return;
    const now = ctx.currentTime;
    hum.amp.gain.setTargetAtTime(0.045 * amount ** 1.4, now, 0.05);
    hum.osc.frequency.setTargetAtTime(72 + 10 * amount, now, 0.1);
  }
}

export const jellySound = new JellyAudio();
