'use strict';

// Zero-dependency Web Audio synthesizer for Chord Flow.
// Safe for iOS Safari: lazy AudioContext creation, automatic resume() on user gesture, zero pops.
const ChordAudio = (() => {
  let ctx = null;
  let master = null;
  let volume = 0.72;
  let activeNodes = new Set();
  let playTimer = 0;
  let beatTimers = [];
  let running = false;
  let playSessionId = 0;

  function ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = volume * 0.42;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 3;
      comp.attack.value = 0.008;
      comp.release.value = 0.16;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume().catch(() => {}); } catch {}
    }
    return ctx;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, Number(v)));
    if (master && ctx) {
      try { master.gain.setTargetAtTime(volume * 0.42, ctx.currentTime, 0.02); } catch {}
    }
  }

  function registerNode(node, endTime) {
    activeNodes.add(node);
    const cleanup = () => activeNodes.delete(node);
    node.onended = cleanup;
    // Safety cleanup in case onended is skipped in some browsers
    if (Number.isFinite(endTime)) {
      setTimeout(cleanup, Math.max(200, (endTime - (ctx?.currentTime || 0) + 0.5) * 1000));
    }
  }

  function playNote(audioCtx, midi, startTime, durationSec, velocity, toneId, isBass) {
    const freq = midiToFreq(midi);
    const vel = Math.max(0.08, Math.min(1, velocity));
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const subGain = audioCtx.createGain();

    let attack = 0.012;
    let release = Math.min(0.45, durationSec * 0.45);
    let peak = vel * (isBass ? 0.52 : 0.34);

    if (toneId === 'piano') {
      osc1.type = 'triangle';
      osc2.type = 'sawtooth';
      subGain.gain.value = isBass ? 0.14 : 0.18;
      filter.frequency.setValueAtTime(isBass ? 620 : 2100, startTime);
      filter.frequency.exponentialRampToValueAtTime(isBass ? 240 : 620, startTime + Math.max(0.25, durationSec));
      attack = 0.008;
      release = 0.32;
    } else if (toneId === 'pad') {
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc2.detune.value = 6.5;
      subGain.gain.value = 0.42;
      filter.frequency.setValueAtTime(isBass ? 420 : 1150, startTime);
      attack = Math.min(0.18, durationSec * 0.25);
      release = Math.min(0.55, Math.max(0.28, durationSec * 0.35));
      peak = vel * (isBass ? 0.42 : 0.26);
    } else if (toneId === 'guitar') {
      osc1.type = 'triangle';
      osc2.type = 'sawtooth';
      subGain.gain.value = 0.22;
      filter.frequency.setValueAtTime(isBass ? 760 : 2400, startTime);
      filter.frequency.exponentialRampToValueAtTime(isBass ? 260 : 480, startTime + Math.max(0.2, durationSec * 0.7));
      attack = 0.005;
      release = 0.24;
      peak = vel * (isBass ? 0.48 : 0.30);
    } else {
      // epiano (default warm bell Rhodes-style)
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, startTime);
      subGain.gain.setValueAtTime(0.24, startTime);
      subGain.gain.exponentialRampToValueAtTime(0.04, startTime + 0.35);
      filter.frequency.setValueAtTime(isBass ? 680 : 1950, startTime);
      filter.frequency.exponentialRampToValueAtTime(isBass ? 300 : 750, startTime + Math.max(0.3, durationSec));
      attack = 0.01;
      release = 0.36;
    }

    osc1.frequency.setValueAtTime(freq, startTime);
    if (toneId !== 'epiano') osc2.frequency.setValueAtTime(freq, startTime);

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    const end = startTime + Math.max(0.14, durationSec);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + attack);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0008, peak * 0.42), startTime + Math.max(attack + 0.08, durationSec * 0.55));
    gain.gain.setTargetAtTime(0.0001, end - Math.min(0.04, release * 0.2), Math.max(0.04, release * 0.28));

    const stopAt = end + release + 0.08;
    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    registerNode(osc1, stopAt);
    registerNode(osc2, stopAt);
  }

  function playClick(audioCtx, startTime, accent) {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 1180 : 820, startTime);
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(accent ? 0.16 : 0.09, startTime + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);
    osc.connect(g);
    g.connect(master);
    const stopAt = startTime + 0.06;
    osc.start(startTime);
    osc.stop(stopAt);
    registerNode(osc, stopAt);
  }

  function previewChord(chord, toneId = 'epiano', prevVoicing = null) {
    try {
      const audioCtx = ensureContext();
      if (!audioCtx) return null;
      const voicing = ChordMusic.voiceLeadChord(chord, prevVoicing);
      const t0 = audioCtx.currentTime + 0.02;
      playNote(audioCtx, voicing.bassMidi, t0, 1.05, 0.72, toneId, true);
      voicing.notes.forEach((m, i) => {
        playNote(audioCtx, m, t0 + i * 0.022, 1.05, 0.62, toneId, false);
      });
      return voicing;
    } catch {
      return null;
    }
  }

  function clearTimers() {
    clearTimeout(playTimer);
    playTimer = 0;
    for (const id of beatTimers) clearTimeout(id);
    beatTimers = [];
  }

  function stop() {
    running = false;
    playSessionId++;
    clearTimers();
    if (ctx && master) {
      const now = ctx.currentTime;
      for (const node of activeNodes) {
        try { node.stop(now + 0.04); } catch {}
      }
      activeNodes.clear();
    }
  }

  function start(getState, { onStep, onStop } = {}) {
    stop();
    const audioCtx = ensureContext();
    if (!audioCtx) {
      if (typeof onStop === 'function') onStop();
      return false;
    }
    running = true;
    const mySession = playSessionId;
    let index = 0;
    let prevVoicing = null;
    let nextTime = audioCtx.currentTime + 0.05;

    function scheduleNext() {
      if (!running || mySession !== playSessionId) return;
      const state = getState();
      if (!state.chords.length) {
        stop();
        if (typeof onStop === 'function') onStop();
        return;
      }
      if (index >= state.chords.length) {
        if (state.loop) {
          index = 0;
        } else {
          const waitMs = Math.max(20, (nextTime - audioCtx.currentTime) * 1000);
          playTimer = setTimeout(() => {
            if (mySession !== playSessionId) return;
            stop();
            if (typeof onStop === 'function') onStop();
          }, waitMs);
          return;
        }
      }

      const currentIdx = index;
      const chord = state.chords[currentIdx];
      const beats = Math.max(1, Number(chord.beats) || 4);
      const secPerBeat = 60 / Math.max(40, Math.min(220, Number(state.bpm) || 96));
      const slotDurSec = beats * secPerBeat;
      const tStart = Math.max(audioCtx.currentTime + 0.02, nextTime);

      const voicing = ChordMusic.voiceLeadChord(chord, prevVoicing);
      prevVoicing = voicing.notes;

      const pat = ChordMusic.buildPatternEvents(state.style, voicing, beats);
      for (const e of pat) {
        playNote(
          audioCtx,
          e.midi,
          tStart + e.offsetBeats * secPerBeat,
          Math.max(0.14, e.durationBeats * secPerBeat),
          e.velocity,
          state.tone,
          e.isBass
        );
      }

      if (state.metronome) {
        for (let b = 0; b < beats; b++) {
          playClick(audioCtx, tStart + b * secPerBeat, b === 0);
        }
      }

      const uiDelay = Math.max(0, (tStart - audioCtx.currentTime) * 1000);
      beatTimers.push(setTimeout(() => {
        if (running && mySession === playSessionId && typeof onStep === 'function') {
          onStep(currentIdx, voicing);
        }
      }, uiDelay));

      nextTime = tStart + slotDurSec;
      index = currentIdx + 1;
      // Schedule next slot slightly ahead of finish for seamless audio timing
      const scheduleInMs = Math.max(80, (nextTime - audioCtx.currentTime - 0.14) * 1000);
      playTimer = setTimeout(scheduleNext, scheduleInMs);
    }

    scheduleNext();
    return true;
  }

  return {
    setVolume,
    previewChord,
    start,
    stop,
    isPlaying: () => running
  };
})();
