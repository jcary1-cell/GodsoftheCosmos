// Generative score. Pure Web Audio: no files.
// Every situation (title, Sanctum, each realm, each realm's battles and guardian fights) is its own
// arrangement — key, tempo, instruments, rhythm and texture — and the score crossfades between them.
(() => {
  const SCALES = {
    major:    [0, 2, 4, 5, 7, 9, 11],
    lydian:   [0, 2, 4, 6, 7, 9, 11],
    dorian:   [0, 2, 3, 5, 7, 9, 10],
    aeolian:  [0, 2, 3, 5, 7, 8, 10],
    phrygian: [0, 1, 3, 5, 7, 8, 10],
    harmonic: [0, 2, 3, 5, 7, 8, 11],
  };
  const R = -9; // rest in a melody

  /* ---------- the arrangements ----------
     steps = 8th notes per chord. arp/bass/drum patterns are per 8th and loop on their own length.
     arp values index chord tones (0 root, 1 third, 2 fifth, 3 seventh, 4 octave). mel = [scale degree, length in 8ths]. */
  const MOODS = {
    // Title: a slow celestial choir and a bell theme you'll come to recognise.
    title: { root: 50, scale: 'lydian', prog: [0, 1, 4, 3], bpm: 54, steps: 16, pad: 'choir', padLvl: .03, cut: 1700, drone: .09,
      mel: { inst: 'bell', lvl: .07, oct: 2, seq: [[4, 4], [2, 2], [1, 2], [0, 6], [R, 2], [1, 4], [2, 2], [4, 2], [5, 6], [R, 2], [4, 4], [6, 2], [5, 2], [4, 4], [2, 4], [1, 8], [R, 8]] } },
    // Sanctum: home. Warm pads and an unhurried harp.
    sanctum: { root: 50, scale: 'major', prog: [0, 5, 3, 4], bpm: 64, steps: 16, pad: 'warm', padLvl: .03, cut: 1400, drone: .06, bells: .1,
      arp: { inst: 'harp', lvl: .05, oct: 1, seq: [0, R, 1, R, 2, R, 3, R, 4, R, 3, R, 2, R, 1, R] } },
    // The Rootlands: earthy dorian, wooden marimba, a breeze through leaves.
    realm0: { root: 50, scale: 'dorian', prog: [0, 3, 6, 0], bpm: 68, steps: 16, pad: 'warm', padLvl: .028, cut: 1100, drone: .07, bells: .05, tex: 'forest',
      arp: { inst: 'wood', lvl: .06, oct: 1, seq: [0, 2, 1, 3, 2, 4, 3, 1, 0, R, 2, R, 1, R, R, R] } },
    // Stormcrown Nebula: bright lydian glass over wind, with distant thunder.
    realm1: { root: 52, scale: 'lydian', prog: [0, 1, 4, 1], bpm: 72, steps: 16, pad: 'warm', padLvl: .024, cut: 2100, drone: .05, bells: .15, tex: 'wind', thunder: .35,
      arp: { inst: 'glass', lvl: .035, oct: 2, seq: [0, 1, 2, 4, 2, 1, 0, R, 4, 3, 2, 1, 2, 3, 4, R] } },
    // The Derelict Reach: cold phrygian, metallic pings in an empty hull.
    realm2: { root: 45, scale: 'phrygian', prog: [0, 1, 5, 0], bpm: 50, steps: 16, pad: 'dark', padLvl: .032, cut: 850, drone: .1, tex: 'metal',
      arp: { inst: 'ping', lvl: .045, oct: 2, seq: [0, R, R, 4, R, R, 1, R, R, R, 2, R, R, R, R, R] } },
    // The Crimson Deep: harmonic minor, a slow pulse like something breathing below.
    realm3: { root: 48, scale: 'harmonic', prog: [0, 5, 3, 4], bpm: 58, steps: 16, pad: 'dark', padLvl: .03, cut: 1000, drone: .08, bells: .04, tex: 'throb',
      arp: { inst: 'pluck', lvl: .04, oct: 1, seq: [0, 1, 2, 1, 0, 1, 3, 1, 0, 1, 2, 1, 4, 3, 2, 1] } },
    // The Shattered Firmament: vast, high, shimmering glass.
    realm4: { root: 53, scale: 'lydian', prog: [0, 4, 2, 5], bpm: 48, steps: 16, pad: 'glass', padLvl: .045, cut: 2200, drone: .06, bells: .22, tex: 'shimmer',
      arp: { inst: 'bell', lvl: .04, oct: 2, seq: [0, R, 2, R, 4, R, R, R, 3, R, 1, R, 4, R, R, R] } },
  };
  // each realm's battle music keeps its key and lead colour, in a darker mode, with bass and drums
  const REALM = [
    { root: 50, dark: 'aeolian', lead: 'wood', tex: 'forest' },
    { root: 52, dark: 'dorian', lead: 'glass', tex: 'wind' },
    { root: 45, dark: 'phrygian', lead: 'ping', tex: 'metal' },
    { root: 48, dark: 'harmonic', lead: 'pluck', tex: 'throb' },
    { root: 53, dark: 'aeolian', lead: 'bell', tex: 'shimmer' },
  ];
  REALM.forEach((r, i) => {
    MOODS['battle' + i] = { root: r.root, scale: r.dark, prog: [0, 0, 5, 6], bpm: 104, steps: 8, pad: 'dark', padLvl: .022, cut: 1100, drone: .07, tex: r.tex, texLvl: .45,
      bass: { lvl: .07, seq: [0, R, 0, 2, 0, R, 1, 0] },
      kick: [1, 0, 0, 0, 1, 0, 0, 0], hat: [0, 1, 0, 1, 0, 1, 0, 1], tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1],
      arp: { inst: r.lead, lvl: .035, oct: 2, seq: [0, 2, 1, 3, 2, 4, 3, 1] } };
    MOODS['boss' + i] = { root: r.root, scale: r.dark === 'dorian' ? 'aeolian' : r.dark, prog: [0, 1, 0, 5], bpm: 92, steps: 8, pad: 'choir', padLvl: .03, cut: 900, drone: .12, tremble: true, tex: r.tex, texLvl: .4,
      bass: { lvl: .085, seq: [0, 0, 2, 0, 0, 2, 0, 1] },
      kick: [1, 0, 0, 1, 0, 0, 1, 0], hat: [0, 0, 1, 0, 0, 0, 1, 0], tom: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1],
      arp: { inst: r.lead, lvl: .025, oct: 2, seq: [0, 1, 2, 1, 4, 2, 1, 2] },
      mel: { inst: 'brass', lvl: .045, oct: 1, seq: [[0, 4], [1, 4], [0, 8], [0, 4], [1, 4], [3, 4], [2, 4], [0, 4], [1, 4], [0, 4], [-2, 4], [-1, 8], [R, 8]] } };
  });

  const M = window.Music = { on: true, vol: 0.5, started: false, mood: 'title', mode: 'calm', key: 'title' };
  try { M.on = localStorage.getItem('gotc_music') !== '0'; const v = parseFloat(localStorage.getItem('gotc_vol')); if (v >= 0 && v <= 1) M.vol = v; } catch (e) {}

  let ac, comp, sfxBus, sfxVerb, shaper, meter, master, bus, verb, delay, noise, sec = null, timer;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const note = (md, deg, oct = 0) => { const sc = SCALES[md.scale], n = sc.length, o = Math.floor(deg / n); return md.root + sc[((deg % n) + n) % n] + 12 * (o + oct); };

  /* ---------- graph ---------- */
  function impulse(s) {
    const len = ac.sampleRate * s, b = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    return b;
  }
  function init() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.knee.value = 12; comp.connect(ac.destination);
    master = ac.createGain(); master.gain.value = 0; master.connect(comp);
    meter = ac.createAnalyser(); meter.fftSize = 2048; comp.connect(meter);
    bus = ac.createGain(); bus.gain.value = .9; bus.connect(master);
    verb = ac.createConvolver(); verb.buffer = impulse(5);
    const wet = ac.createGain(); wet.gain.value = 1; verb.connect(wet); wet.connect(master);
    delay = ac.createDelay(2); delay.delayTime.value = .42;
    const fb = ac.createGain(), dl = ac.createBiquadFilter(); fb.gain.value = .36; dl.type = 'lowpass'; dl.frequency.value = 2400;
    delay.connect(dl); dl.connect(fb); fb.connect(delay); dl.connect(verb); dl.connect(bus);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    timer = setInterval(schedule, 50);
    document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend() : ac.resume(); });
    initSfx();
  }
  // route a voice into the current section: dry, reverb and echo sends all pass the section's fader
  function out(node, dry, wet, echo = 0) {
    [[dry, 0], [wet, 1], [echo, 2]].forEach(([v, k]) => { if (!v) return; const g = ac.createGain(); g.gain.value = v; node.connect(g); g.connect(sec.f[k]); });
  }
  const osc = (type, f, t, end, det = 0) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.start(t); o.stop(end); return o; };
  const env = (t, a, lvl, hold, rel) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(lvl, t + a); g.gain.setValueAtTime(lvl, t + a + hold); g.gain.linearRampToValueAtTime(0, t + a + hold + rel); return g; };
  const pluckEnv = (t, lvl, dec) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(lvl, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dec); return g; };
  const lp = (f, q = .5) => { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; b.Q.value = q; return b; };

  /* ---------- instruments ---------- */
  const PAD = {
    warm(m, t, dur, cut, lvl) {
      const f = lp(cut * .5); f.frequency.linearRampToValueAtTime(cut, t + dur * .5); f.frequency.linearRampToValueAtTime(cut * .6, t + dur + 3);
      const g = env(t, 2.6, lvl, dur - 1, 4); f.connect(g); out(g, .5, .8);
      [['sawtooth', -7], ['triangle', 6]].forEach(([w, d]) => osc(w, hz(m), t, t + dur + 4.5, d).connect(f));
    },
    dark(m, t, dur, cut, lvl) {
      const f = lp(cut * .45, 1.2); f.frequency.linearRampToValueAtTime(cut, t + dur * .6); f.frequency.linearRampToValueAtTime(cut * .4, t + dur + 3);
      const g = env(t, 2, lvl * 1.1, dur - 1, 3.5); f.connect(g); out(g, .55, .7);
      [-9, 0, 9].forEach(d => osc('sawtooth', hz(m), t, t + dur + 4, d).connect(f));
    },
    glass(m, t, dur, cut, lvl) {
      const g = env(t, 2.2, lvl, dur - 1, 4.5); out(g, .4, 1, .2);
      const trem = ac.createGain(); trem.gain.value = .8; const l = osc('sine', rnd(3, 5), t, t + dur + 5), lg = ac.createGain(); lg.gain.value = .2; l.connect(lg); lg.connect(trem.gain); trem.connect(g);
      [['triangle', 1, 1], ['sine', 2, .4], ['sine', 3, .15]].forEach(([w, r, a]) => { const o = osc(w, hz(m) * r, t, t + dur + 5), og = ac.createGain(); og.gain.value = a; o.connect(og); og.connect(trem); });
    },
    choir(m, t, dur, cut, lvl) {
      const g = env(t, 1.8, lvl * 1.5, dur - .8, 3.5); out(g, .4, 1);
      const mix = ac.createGain(); mix.gain.value = 1; const top = lp(cut, .3); top.connect(g);
      [[700, 6], [1150, 7], [2600, 9]].forEach(([fr, q], k) => { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = fr * (m > 60 ? 1.1 : 1); b.Q.value = q; const bg = ac.createGain(); bg.gain.value = [1, .6, .25][k]; mix.connect(b); b.connect(bg); bg.connect(top); });
      const vib = osc('sine', 5.2, t, t + dur + 4), vg = ac.createGain(); vg.gain.value = 9; vib.connect(vg);
      [-11, 0, 12].forEach(d => { const o = osc('sawtooth', hz(m), t, t + dur + 4, d); vg.connect(o.detune); o.connect(mix); });
    },
  };
  const INST = {
    harp(m, t, dur, lvl) { const f = lp(3200); f.frequency.exponentialRampToValueAtTime(700, t + 1.2); const g = pluckEnv(t, lvl, 2.2); f.connect(g); out(g, .5, .7, .15); osc('triangle', hz(m), t, t + 2.3).connect(f); const s = osc('sawtooth', hz(m), t, t + 2.3), sg = ac.createGain(); sg.gain.value = .25; s.connect(sg); sg.connect(f); },
    pluck(m, t, dur, lvl) { const f = lp(2400, 2); f.frequency.exponentialRampToValueAtTime(320, t + .5); const g = pluckEnv(t, lvl, 1); f.connect(g); out(g, .6, .5, .2); osc('sawtooth', hz(m), t, t + 1.1).connect(f); },
    wood(m, t, dur, lvl) { const g = pluckEnv(t, lvl * 1.2, .8); out(g, .6, .5); osc('sine', hz(m), t, t + .9).connect(g); const h = pluckEnv(t, lvl * .5, .12); out(h, .4, .2); osc('sine', hz(m) * 4, t, t + .15).connect(h); },
    glass(m, t, dur, lvl) { const g = pluckEnv(t, lvl, 1.8); out(g, .3, .9, .45); [[1, 1], [2.01, .35], [3, .12]].forEach(([r, a]) => { const o = osc('sine', hz(m) * r, t, t + 1.9), og = ac.createGain(); og.gain.value = a; o.connect(og); og.connect(g); }); },
    bell(m, t, dur, lvl) { const g = pluckEnv(t, lvl, 3.6); out(g, .25, 1, .5); [[1, 1], [2.76, .25], [5.4, .08]].forEach(([r, a]) => { const o = osc('sine', hz(m) * r, t, t + 3.7), og = ac.createGain(); og.gain.value = a; o.connect(og); og.connect(g); }); },
    ping(m, t, dur, lvl) { const g = pluckEnv(t, lvl, 1.6); out(g, .2, .9, .6); const c = osc('sine', hz(m), t, t + 1.7), mo = osc('sine', hz(m) * 3.53, t, t + 1.7), mg = ac.createGain(); mg.gain.setValueAtTime(hz(m) * 2.5, t); mg.gain.exponentialRampToValueAtTime(1, t + 1); mo.connect(mg); mg.connect(c.frequency); c.connect(g); },
    brass(m, t, dur, lvl) { const f = lp(380, 1.5); f.frequency.linearRampToValueAtTime(1500, t + .25); f.frequency.linearRampToValueAtTime(700, t + dur); const g = env(t, .12, lvl, Math.max(.1, dur - .3), .5); f.connect(g); out(g, .55, .6); [-6, 6].forEach(d => osc('sawtooth', hz(m), t, t + dur + .7, d).connect(f)); },
    bass(m, t, dur, lvl) { const f = lp(900, 3); f.frequency.exponentialRampToValueAtTime(180, t + dur * .9); const g = pluckEnv(t, lvl, dur * 1.1); f.connect(g); out(g, .9, .1); osc('sawtooth', hz(m), t, t + dur * 1.2).connect(f); const s = osc('sine', hz(m - 12), t, t + dur * 1.2), sg = ac.createGain(); sg.gain.value = .9; s.connect(sg); sg.connect(g); },
  };
  const DRUM = {
    kick(t, lvl) { const o = osc('sine', 110, t, t + .5); o.frequency.exponentialRampToValueAtTime(42, t + .14); const g = pluckEnv(t, lvl, .45); o.connect(g); out(g, 1, .08); },
    hat(t, lvl) { const s = ac.createBufferSource(); s.buffer = noise; const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7500; const g = pluckEnv(t, lvl, .06); s.connect(f); f.connect(g); out(g, .7, .25); s.start(t, rnd(0, 1.5), .08); },
    tom(t, lvl) { const o = osc('sine', 150, t, t + .6); o.frequency.exponentialRampToValueAtTime(70, t + .35); const g = pluckEnv(t, lvl, .55); o.connect(g); out(g, .8, .35);
      const s = ac.createBufferSource(); s.buffer = noise; const f = lp(900); const ng = pluckEnv(t, lvl * .25, .15); s.connect(f); f.connect(ng); out(ng, .6, .3); s.start(t, rnd(0, 1.5), .2); },
    thunder(t, lvl) { const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; const f = lp(500, .7); f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(90, t + 3.5); const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(lvl, t + .25); g.gain.exponentialRampToValueAtTime(.0001, t + 4); s.connect(f); f.connect(g); out(g, .6, .9); s.start(t); s.stop(t + 4.2); },
  };

  /* ---------- per-section continuous layers ---------- */
  function layers(md, t) {
    const S = sec;
    if (md.drone) {
      const f = lp(md.tremble ? 260 : 380), g = ac.createGain(); g.gain.value = md.drone; f.connect(g); out(g, .7, .5);
      [md.root - 12, md.root - 5].forEach((m, i) => { const o = osc(i ? 'sine' : 'triangle', hz(m), t, t + 1e5, i ? 3 : -3); o.connect(f); S.stops.push(o); });
      if (md.tremble) { const l = osc('sine', .35, t, t + 1e5), lg = ac.createGain(); lg.gain.value = 120; l.connect(lg); lg.connect(f.frequency); S.stops.push(l); }
    }
    const tl = md.texLvl || 1;
    if (md.tex === 'wind' || md.tex === 'forest') {
      const s = ac.createBufferSource(); s.buffer = noise; s.loop = true;
      const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = md.tex === 'wind' ? 1.2 : .8; b.frequency.value = md.tex === 'wind' ? 700 : 380;
      const l = osc('sine', md.tex === 'wind' ? .08 : .05, t, t + 1e5), lg = ac.createGain(); lg.gain.value = md.tex === 'wind' ? 450 : 160; l.connect(lg); lg.connect(b.frequency);
      const g = ac.createGain(); g.gain.value = (md.tex === 'wind' ? .05 : .03) * tl; s.connect(b); b.connect(g); out(g, .7, .5); s.start(t); S.stops.push(s, l);
    }
    if (md.tex === 'throb') {
      const o = osc('sine', hz(md.root - 24), t, t + 1e5), a = ac.createGain(); a.gain.value = 0;
      const l = osc('sine', .8, t, t + 1e5), lg = ac.createGain(); lg.gain.value = .07 * tl; l.connect(lg); lg.connect(a.gain); o.connect(a); out(a, .9, .2); S.stops.push(o, l);
    }
    if (md.tex === 'shimmer') {
      [24, 31, 36].forEach((iv, k) => { const o = osc('sine', hz(md.root + iv), t, t + 1e5), a = ac.createGain(); a.gain.value = 0; const l = osc('sine', rnd(.05, .15), t, t + 1e5), lg = ac.createGain(); lg.gain.value = (.012 - k * .003) * tl; l.connect(lg); lg.connect(a.gain); o.connect(a); out(a, .2, 1); S.stops.push(o, l); });
    }
  }

  /* ---------- sequencer ---------- */
  function step(S, t) {
    const md = S.md, s = S.n++, sd = 30 / md.bpm, beat = s % 2 === 0;
    if (s % md.steps === 0) {
      S.chord = md.prog[(s / md.steps | 0) % md.prog.length];
      const dur = md.steps * sd;
      [0, 2, 4, 6].forEach((k, i) => PAD[md.pad](note(md, S.chord + k, i ? 1 : 0), t + i * .1, dur, md.cut, i ? md.padLvl : md.padLvl * 1.3));
      if (md.thunder && Math.random() < md.thunder) DRUM.thunder(t + rnd(0, dur * .6), .06);
    }
    const pat = (a, i = s) => a && a[i % a.length];
    if (md.arp) { const v = pat(md.arp.seq); if (v >= 0) INST[md.arp.inst](note(md, S.chord + [0, 2, 4, 6, 7][v], md.arp.oct), t, sd * 1.5, md.arp.lvl * rnd(.8, 1)); }
    if (md.bass) { const v = pat(md.bass.seq); if (v >= 0) INST.bass(note(md, S.chord + [0, 4, 7][v], -1), t, sd * .95, md.bass.lvl); }
    if (pat(md.kick)) DRUM.kick(t, .2);
    if (pat(md.hat)) DRUM.hat(t, .02 * (beat ? .7 : 1));
    if (pat(md.tom)) DRUM.tom(t, .1);
    if (md.mel && s >= S.melNext) {
      const [deg, len] = md.mel.seq[S.melPos++ % md.mel.seq.length];
      if (deg !== R) INST[md.mel.inst](note(md, deg, md.mel.oct), t, len * sd, md.mel.lvl);
      S.melNext = s + len;
    }
    if (beat && md.bells && Math.random() < md.bells) INST.bell(note(md, Math.floor(rnd(0, 9)), 2), t + rnd(0, .15), 0, rnd(.035, .055));
    if (md.tex === 'metal' && Math.random() < .04) INST.ping(note(md, Math.floor(rnd(0, 7)), 3), t, 0, .02);
  }
  function schedule() {
    if (!ac || ac.state !== 'running' || !sec) return;
    const horizon = ac.currentTime + .25;
    while (sec.next < horizon) { step(sec, sec.next); sec.next += 30 / sec.md.bpm; }
  }

  // switch arrangement: fade the old one out while the new one fades in
  function startSection(key) {
    const md = MOODS[key] || MOODS.sanctum, t = ac.currentTime;
    const intoFight = /^(battle|boss)/.test(key), inF = intoFight ? .9 : 2.8, outF = intoFight ? 1.2 : 3;
    if (sec) {
      const old = sec;
      old.f.forEach(g => { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + outF); });
      setTimeout(() => { old.stops.forEach(o => { try { o.stop(); } catch (e) {} }); old.f.forEach(g => g.disconnect()); }, (outF + 5) * 1000);
    }
    const f = [bus, verb, delay].map(dst => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + inF); g.connect(dst); return g; });
    sec = { key, md, f, stops: [], n: 0, next: t + .12, melPos: 0, melNext: 0, chord: md.prog[0] };
    layers(md, t);
  }

  const applyVol = (fade = 2) => { if (!ac) return; const t = ac.currentTime, v = M.on ? M.vol * 1.7 : 0; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(v, t + fade); };
  const keyOf = (mood, mode) => {
    const r = /^realm(\d)$/.exec(mood);
    if (r && mode === 'boss') return 'boss' + r[1];
    if (r && mode === 'fight') return 'battle' + r[1];
    return MOODS[mood] ? mood : 'sanctum';
  };

  const ensure = () => { if (!ac) init(); return ac.resume(); };
  M.start = () => {
    if (!M.on) return;
    ensure().then(() => { if (!M.started) { M.started = true; startSection(M.key); } applyVol(3); });
  };
  M.set = (mood, mode = 'calm') => {
    M.mood = mood; M.mode = mode;
    const key = keyOf(mood, mode);
    if (key === M.key) return;
    M.key = key;
    if (ac && M.started) startSection(key);
  };
  // output level (RMS), handy for checking the score is actually playing
  M.level = () => { if (!meter) return 0; const d = new Float32Array(meter.fftSize); meter.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length); };
  M.toggle = () => {
    M.on = !M.on; try { localStorage.setItem('gotc_music', M.on ? '1' : '0'); } catch (e) {}
    if (M.on) M.start(); else applyVol(1.2);
    paintBtn();
  };
  M.volume = v => { M.vol = v; try { localStorage.setItem('gotc_vol', String(v)); } catch (e) {} applyVol(.3); };

  /* ================= SOUND EFFECTS =================
     Synthesized one-shots on their own bus (not affected by the music fader or mute). */
  const lastAt = {};
  // per-sound trim so launches, hits and stingers sit at a similar loudness
  const TRIM = { hit: .5, hurt: .55, nova: .65, special: .6, shatter: .7, landBad: .55, missile: 5, rattle: 6, whiff: 3, lunge: 2, beam: 1.5, warp: 1.7, starfall: 1.5, cast: 1.3 };
  let trim = 1;
  function initSfx() {
    sfxBus = ac.createGain(); sfxBus.gain.value = SFX.vol * 1.3; sfxBus.connect(comp);
    sfxVerb = ac.createConvolver(); sfxVerb.buffer = impulse(1.8);
    const w = ac.createGain(); w.gain.value = .55; sfxVerb.connect(w); w.connect(sfxBus);
    shaper = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; shaper[i] = Math.tanh(x * 4); }
  }
  function so(node, dry = 1, wet = .2) { dry *= trim; wet *= trim; const d = ac.createGain(); d.gain.value = dry; node.connect(d); d.connect(sfxBus); if (wet) { const g = ac.createGain(); g.gain.value = wet; node.connect(g); g.connect(sfxVerb); } }
  const decay = (t, lvl, a, dur) => { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(lvl, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + dur); return g; };
  function nz(t, dur, type, f0, f1, q, lvl, a = .005, wet = .2) {
    const s = ac.createBufferSource(); s.buffer = noise; s.loop = true;
    const f = ac.createBiquadFilter(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = decay(t, lvl, a, dur); s.connect(f); f.connect(g); so(g, 1, wet); s.start(t, Math.random() * 1.5); s.stop(t + dur + .05); return g;
  }
  function tone(t, dur, type, f0, f1, lvl, a = .005, wet = .2, det = 0) {
    const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur); o.detune.value = det;
    const g = decay(t, lvl, a, dur); o.connect(g); so(g, 1, wet); o.start(t); o.stop(t + dur + .05); return o;
  }
  const chime = (t, notes, gap, lvl, dur = 1.2) => notes.forEach((m, i) => { const tt = t + i * gap; tone(tt, dur, 'sine', hz(m), hz(m), lvl, .004, .6); tone(tt, dur * .4, 'sine', hz(m) * 2.76, hz(m) * 2.76, lvl * .18, .004, .6); });
  function crunch(t, dur, f0, f1, lvl) {
    const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * .6);
    const ws = ac.createWaveShaper(); ws.curve = shaper; const g = ac.createGain(); g.gain.setValueAtTime(lvl, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(ws); ws.connect(g); so(g, 1, .15); o.start(t); o.stop(t + dur + .05);
  }
  const SND = {
    click(t) { tone(t, .05, 'triangle', 1700, 1100, .04, .002, .05); },
    draw(t) { nz(t, .09, 'highpass', 2500, 5200, .7, .07, .003, .05); },
    cast(t, type) { nz(t, .35, 'bandpass', 500, 2600, 1.4, .14, .06, .3); const b = { weapon: 76, tactic: 81, hazard: 69, loot: 84, divine: 88 }[type] || 79; chime(t + .05, [b, b + 7], .06, .03, .8); },
    rattle(t) { for (let i = 0; i < 5; i++) nz(t + i * .045 + Math.random() * .02, .035, 'bandpass', 2600 + Math.random() * 1500, 1800, 3, .045, .002, .1); },
    clack(t, v = 1) { nz(t, .06, 'bandpass', 1800 + Math.random() * 900, 900, 2.5, .22 * v, .001, .15); tone(t, .08, 'sine', 380 + Math.random() * 60, 200, .12 * v, .001, .05); },
    landHi(t) { chime(t, [79, 83, 86, 91], .07, .06, 1.6); nz(t, .5, 'highpass', 5000, 9000, .5, .025, .01, .6); },
    landLo(t) { chime(t, [74, 81], .09, .045, 1.2); },
    landBad(t) { [50, 51, 56].forEach(m => tone(t, 1.4, 'sawtooth', hz(m), hz(m) * .97, .04, .01, .5)); crunch(t, .6, 90, 40, .22); },
    beam(t) { tone(t, .28, 'sawtooth', 1900, 160, .08, .002, .2); tone(t, .22, 'square', 1200, 110, .035, .002, .1, 15); nz(t, .25, 'bandpass', 4000, 800, 1, .06, .002); },
    missile(t) { for (let k = 0; k < 3; k++) nz(t + k * .075, .45, 'bandpass', 600, 2400, 2, .08, .05, .2); },
    bolt(t) { const g = nz(t, .3, 'highpass', 2500, 1500, .7, .14, .002, .2); const l = ac.createOscillator(); l.type = 'square'; l.frequency.value = 38; const lg = ac.createGain(); lg.gain.value = .09; l.connect(lg); lg.connect(g.gain); l.start(t); l.stop(t + .32); tone(t, .25, 'sawtooth', 90, 70, .06, .002, .1); },
    orb(t) { const o = tone(t, .45, 'sine', 220, 620, .09, .04, .3); const v = ac.createOscillator(); v.frequency.value = 14; const vg = ac.createGain(); vg.gain.value = 30; v.connect(vg); vg.connect(o.frequency); v.start(t); v.stop(t + .5); nz(t, .45, 'bandpass', 400, 1600, 2, .045, .05); },
    vortex(t) { tone(t, .8, 'sine', 900, 60, .09, .05, .4); nz(t, .8, 'bandpass', 2000, 200, 3, .07, .1, .4); },
    warp(t) { for (let k = 0; k < 3; k++) tone(t + k * .04, .16, 'sine', 400, 2600, .05, .002, .2); },
    starfall(t) { nz(t, .35, 'bandpass', 5000, 500, 4, .11, .02, .3); tone(t, .35, 'sine', 2400, 300, .045, .01, .3); },
    nova(t) { crunch(t, 1.2, 120, 30, .45); nz(t, 1.6, 'lowpass', 3000, 120, .7, .26, .005, .6); chime(t + .02, [62, 69, 74, 81], .02, .035, 2); },
    whiff(t) { nz(t, .3, 'bandpass', 1500, 400, 1.5, .09, .03, .1); },
    hit(t, n = 3) { const k = Math.min(1, .45 + n / 14); crunch(t, .3 + k * .2, 150, 45, .32 * k + .12); nz(t, .12 + k * .1, 'bandpass', 1800, 600, 1.2, .18 * k + .07, .001, .15); if (n >= 10) chime(t, [93, 98], .03, .035, .7); },
    hurt(t, n = 5) { const k = Math.min(1, .5 + n / 16); crunch(t, .5, 110, 35, .4 * k + .1); nz(t, .35, 'lowpass', 2500, 300, 1, .22 * k, .001, .2); tone(t, .18, 'square', 220, 140, .025, .002, .05); },
    clank(t) { const c = ac.createOscillator(), m = ac.createOscillator(), mg = ac.createGain(); c.frequency.value = 520; m.frequency.value = 520 * 2.41; mg.gain.setValueAtTime(800, t); mg.gain.exponentialRampToValueAtTime(1, t + .4); m.connect(mg); mg.connect(c.frequency);
      const g = decay(t, .07, .002, .45); c.connect(g); so(g, 1, .3); c.start(t); m.start(t); c.stop(t + .5); m.stop(t + .5); },
    shield(t) { chime(t, [76, 83, 88], .045, .04, .9); nz(t, .5, 'bandpass', 1500, 6000, 1.5, .05, .05, .4); },
    heal(t) { chime(t, [72, 76, 79, 84], .08, .04, 1.3); },
    buff(t) { chime(t, [84, 91], .05, .035, .8); },
    status(t) { tone(t, .4, 'triangle', 520, 300, .05, .005, .3); },
    lunge(t, big) { nz(t, .3, 'bandpass', 2200, 500, 1.4, big ? .16 : .11, .08, .1); tone(t, .35, 'sawtooth', big ? 75 : 95, 55, big ? .07 : .045, .03, .1); },
    special(t) { nz(t, .6, 'lowpass', 200, 3000, 1, .09, .5, .4); crunch(t + .55, 1.1, 80, 32, .4); [38, 45, 50].forEach(m => tone(t + .55, 1.6, 'sawtooth', hz(m), hz(m) * .985, .045, .02, .5)); },
    shatter(t, boss) { nz(t, .7, 'highpass', 3000, 7000, .5, .14, .001, .4); for (let i = 0; i < 9; i++) { const f = 1800 + Math.random() * 4200; tone(t + Math.random() * .25, .3 + Math.random() * .3, 'sine', f, f * .98, .022, .001, .5); } crunch(t, .5, 120, 40, boss ? .55 : .28); if (boss) nz(t, 2, 'lowpass', 2000, 80, .7, .26, .005, .7); },
    victory(t) { chime(t, [67, 71, 74, 79, 83, 86], .09, .055, 1.8); },
    defeat(t) { [62, 58, 55, 50].forEach((m, i) => tone(t + i * .28, 1.2, 'triangle', hz(m), hz(m), .055, .02, .6)); },
    turn(t) { tone(t, 1.2, 'sine', hz(57), hz(57), .05, .01, .6); tone(t, 1.2, 'sine', hz(64), hz(64), .035, .01, .6); },
  };
  const SFX = window.SFX = {
    vol: .6,
    play(name, arg) {
      if (!ac || ac.state !== 'running' || !sfxBus || SFX.vol <= 0 || !SND[name]) return;
      const now = performance.now(); if (lastAt[name] && now - lastAt[name] < 35) return; lastAt[name] = now;
      trim = TRIM[name] || 1; SND[name](ac.currentTime + .005, arg); trim = 1;
    },
    volume(v) { SFX.vol = v; try { localStorage.setItem('gotc_sfx', String(v)); } catch (e) {} if (sfxBus) sfxBus.gain.setTargetAtTime(v * 1.3, ac.currentTime, .05); },
  };
  try { const v = parseFloat(localStorage.getItem('gotc_sfx')); if (v >= 0 && v <= 1) SFX.vol = v; } catch (e) {}

  // browsers only allow audio after a gesture
  const kick = () => { ensure().then(() => { if (M.on) M.start(); removeEventListener('pointerdown', kick); removeEventListener('keydown', kick); }); };
  addEventListener('pointerdown', kick); addEventListener('keydown', kick);

  // floating sound control
  let btn;
  function paintBtn() { if (!btn) return; btn.classList.toggle('off', !M.on); btn.title = M.on ? 'Music on (M to mute)' : 'Music off (M to play)'; btn.setAttribute('aria-pressed', M.on); }
  addEventListener('DOMContentLoaded', mount); if (document.readyState !== 'loading') mount();
  function mount() {
    if (btn) return;
    btn = document.createElement('button'); btn.className = 'music-btn'; btn.setAttribute('aria-label', 'Toggle music');
    btn.innerHTML = '<span class="mb-bars"><i></i><i></i><i></i><i></i></span><span class="mb-lbl">Score</span>';
    btn.addEventListener('click', e => { e.stopPropagation(); M.toggle(); });
    document.body.appendChild(btn); paintBtn();
  }
  M.place = slot => { mount(); const host = slot || document.body; if (btn.parentNode !== host) host.appendChild(btn); btn.classList.toggle('docked', !!slot); };
  addEventListener('keydown', e => { if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA/.test(e.target.tagName)) M.toggle(); });
})();
