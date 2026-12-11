'use strict';

window.stadtklaenge = (() => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  const places = ['stadt', 'kueche', 'betrieb'];
  let requested = false;
  let place = 'still';
  let context;
  let noise;
  let scene;
  let nextSound;
  let suspendTimer;
  let version = 0;

  function prepare() {
    context = new Audio();
    // A short strip of noise is reused for the clock escapement and paper roller.
    noise = context.createBuffer(1, Math.ceil(context.sampleRate * 0.32), context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }

  function play(source, at, length, level, filter) {
    const current = scene;
    const gain = context.createGain();
    const attack = Math.min(0.022, length / 4);
    gain.gain.setValueAtTime(0.00001, at);
    gain.gain.linearRampToValueAtTime(level, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.00001, at + length);
    if (filter) {
      source.connect(filter);
      filter.connect(gain);
    } else {
      source.connect(gain);
    }
    gain.connect(current.bus);
    current.sources.add(source);
    source.onended = () => {
      source.disconnect();
      filter?.disconnect();
      gain.disconnect();
      current.sources.delete(source);
      if (current.retired && !current.sources.size) current.bus.disconnect();
    };
    source.start(at);
    source.stop(at + length);
  }

  function tone(at, pitch, length, level) {
    const oscillator = context.createOscillator();
    oscillator.frequency.value = pitch;
    play(oscillator, at, length, level);
  }

  function shuffle(at, pitch, length, level) {
    const sound = context.createBufferSource();
    sound.buffer = noise;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = pitch;
    filter.Q.value = 0.8;
    play(sound, at, length, level, filter);
  }

  function pulse() {
    if (!scene || context.state !== 'running') return;
    const at = context.currentTime + 0.025;
    let interval;
    if (place === 'stadt') {
      // The more distant second stroke shares the partials of the same tram bell.
      for (const delay of [0, 0.27]) {
        const strength = delay ? 0.7 : 1;
        tone(at + delay, 690, 0.75, 0.23 * strength);
        tone(at + delay, 1570, 0.36, 0.09 * strength);
        tone(at + delay, 1990, 0.21, 0.04 * strength);
      }
      interval = 7400 + Math.random() * 2500;
    } else if (place === 'kueche') {
      shuffle(at, 1280, 0.065, 0.65);
      shuffle(at + 0.99, 1010, 0.074, 0.62);
      interval = 2000;
    } else {
      tone(at, 118, 0.22, 0.24);
      shuffle(at + 0.06, 680, 0.24, 0.45);
      tone(at + 0.49, 146, 0.15, 0.17);
      shuffle(at + 0.52, 970, 0.16, 0.36);
      interval = 1270;
    }
    nextSound = window.setTimeout(pulse, interval);
  }

  function retire() {
    clearTimeout(nextSound);
    clearTimeout(suspendTimer);
    if (!scene) return;
    const old = scene;
    scene = undefined;
    old.retired = true;
    const now = context.currentTime;
    old.bus.gain.cancelScheduledValues(now);
    old.bus.gain.setTargetAtTime(0, now, 0.012);
    for (const source of old.sources) source.stop(now + 0.065);
    if (!old.sources.size) old.bus.disconnect();
  }

  async function sync() {
    const change = ++version;
    retire();
    if (!requested || place === 'still' || document.hidden) {
      if (context && context.state !== 'closed') {
        suspendTimer = window.setTimeout(() => {
          if (change === version) context.suspend().catch(() => {});
        }, 85);
      }
      return;
    }
    try {
      if (!context) prepare();
      await context.resume();
      if (change !== version) return;
      const bus = context.createGain();
      bus.gain.setValueAtTime(0, context.currentTime);
      bus.gain.linearRampToValueAtTime(0.13, context.currentTime + 0.12);
      bus.connect(context.destination);
      scene = { bus, sources: new Set(), retired: false };
      pulse();
    } catch {
      // Reader and controls remain usable if a device refuses Web Audio.
      if (change === version) requested = false;
    }
  }

  document.addEventListener('visibilitychange', sync);
  // A restored history entry needs a fresh foreground interaction.
  window.addEventListener('pagehide', () => {
    requested = false;
    sync();
  });

  function set(enabled, location) {
    const nextPlace = places.includes(location) ? location : 'still';
    const nextEnabled = Boolean(enabled && Audio);
    if (nextEnabled === requested && nextPlace === place) return;
    requested = nextEnabled;
    place = nextPlace;
    sync();
  }

  return { available: () => Boolean(Audio), set };
})();
