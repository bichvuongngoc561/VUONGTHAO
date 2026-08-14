// Web Audio API Sound Synthesizer - 100% reliable, zero external assets/files
// Powerful, triumphant fanfare for correct answers & gentle encouraging sound for incorrect answers

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

export function toggleSound(): boolean {
  soundEnabled = !soundEnabled;
  return soundEnabled;
}

/**
 * ÂM THANH CHÚC MỪNG MẠNH MẼ, HOÀNH TRÁNG (Triumphant Celebratory Fanfare & Chimes)
 * Dùng hợp âm kèn đồng hoành tráng + chuông sáng rực rỡ nốt cao
 */
export function playCorrectSound(): void {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Triumphant Fanfare Brass/Strings Arpeggio (C4 -> E4 -> G4 -> C5 -> E5 -> G5 -> C6)
    const notes = [
      { freq: 261.63, time: 0.00, dur: 0.12, gain: 0.25 }, // C4
      { freq: 329.63, time: 0.08, dur: 0.12, gain: 0.25 }, // E4
      { freq: 392.00, time: 0.16, dur: 0.14, gain: 0.30 }, // G4
      { freq: 523.25, time: 0.24, dur: 0.22, gain: 0.35 }, // C5
      { freq: 659.25, time: 0.38, dur: 0.30, gain: 0.38 }, // E5
      { freq: 783.99, time: 0.52, dur: 0.40, gain: 0.40 }, // G5
      { freq: 1046.50, time: 0.70, dur: 0.85, gain: 0.45 }, // C6 (Grand Finale)
    ];

    // Master Compressor / Limiter to prevent clipping
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-12, now);
    compressor.knee.setValueAtTime(40, now);
    compressor.ratio.setValueAtTime(12, now);
    compressor.attack.setValueAtTime(0, now);
    compressor.release.setValueAtTime(0.25, now);
    compressor.connect(ctx.destination);

    notes.forEach(({ freq, time, dur, gain }) => {
      const startTime = now + time;
      
      // Main Horn/Lead Oscillator (Sawtooth with lowpass filter)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc1.type = 'triangle';
      osc2.type = 'sawtooth';

      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 1.003, startTime); // Rich chorus detune

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1800, startTime);
      filter.frequency.exponentialRampToValueAtTime(3600, startTime + dur * 0.4);
      filter.frequency.exponentialRampToValueAtTime(1200, startTime + dur);

      // Envelope
      gainNode.gain.setValueAtTime(0.0001, startTime);
      gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.03);
      gainNode.gain.exponentialRampToValueAtTime(gain * 0.7, startTime + dur * 0.5);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(compressor);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + dur);
      osc2.stop(startTime + dur);
    });

    // 2. Bright celebratory sparkles / chimes shimmer
    const chimeTimes = [0.28, 0.44, 0.60, 0.76, 0.90, 1.05];
    const chimeFreqs = [1318.51, 1567.98, 1760.00, 2093.00, 2637.02, 3135.96];

    chimeTimes.forEach((t, i) => {
      const chimeStart = now + t;
      const chimeOsc = ctx.createOscillator();
      const chimeGain = ctx.createGain();

      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(chimeFreqs[i % chimeFreqs.length], chimeStart);

      chimeGain.gain.setValueAtTime(0.0001, chimeStart);
      chimeGain.gain.linearRampToValueAtTime(0.18, chimeStart + 0.015);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, chimeStart + 0.35);

      chimeOsc.connect(chimeGain);
      chimeGain.connect(compressor);

      chimeOsc.start(chimeStart);
      chimeOsc.stop(chimeStart + 0.35);
    });

    // 3. Sub-bass punch for power
    const kickOsc = ctx.createOscillator();
    const kickGain = ctx.createGain();
    kickOsc.type = 'sine';
    kickOsc.frequency.setValueAtTime(140, now);
    kickOsc.frequency.exponentialRampToValueAtTime(45, now + 0.3);
    kickGain.gain.setValueAtTime(0.35, now);
    kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    kickOsc.connect(kickGain);
    kickGain.connect(compressor);
    kickOsc.start(now);
    kickOsc.stop(now + 0.35);

  } catch (e) {
    console.error('Audio playback error:', e);
  }
}

/**
 * ÂM THANH NHẸ NHÀNG KHÍCH LỆ HỌC SINH (Gentle, warm encouraging chords)
 * Ấm áp, tích cực, không gây thất vọng mà truyền cảm hứng tiếp tục cố gắng
 */
export function playIncorrectEncouragementSound(): void {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Warm, soothing chord progression (F major 7th / soft marimba)
    // Notes: A3 (220Hz), C4 (261.63Hz), E4 (329.63Hz), G4 (392Hz) rising gently to A4 (440Hz)
    const notes = [
      { freq: 220.00, time: 0.00, dur: 0.38, gain: 0.20 }, // A3
      { freq: 261.63, time: 0.12, dur: 0.38, gain: 0.22 }, // C4
      { freq: 329.63, time: 0.24, dur: 0.42, gain: 0.24 }, // E4
      { freq: 392.00, time: 0.36, dur: 0.55, gain: 0.26 }, // G4
      { freq: 440.00, time: 0.50, dur: 0.70, gain: 0.28 }, // A4 (Uplifting resolution)
    ];

    notes.forEach(({ freq, time, dur, gain }) => {
      const startTime = now + time;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Soft sine & triangle blend for warm acoustic feeling
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, startTime);
      filter.frequency.linearRampToValueAtTime(1400, startTime + dur * 0.5);

      gainNode.gain.setValueAtTime(0.0001, startTime);
      gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + dur);
    });

  } catch (e) {
    console.error('Audio playback error:', e);
  }
}
