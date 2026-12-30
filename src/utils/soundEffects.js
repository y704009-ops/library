/**
 * Audio & Narration Manager for Cyber Chronicles
 * - Seamless pre-rendered ambient fantasy orchestral pad (no harsh live oscillator beeps)
 * - British English welcome narration via window.speechSynthesis (once per page load)
 * - Filtered-noise parchment page-turn & antique book-open effects with overlap guards
 */

let audioCtx = null;
let musicSource = null;
let musicGain = null;
let isMusicPlaying = false;
let isBookOpenMode = false;
let isNarrating = false;
let hasPlayedWelcome = false;
let lastTurnTime = 0;

let currentMusicVolume = 0.45;
let currentSfxVolume = 0.65;

const WELCOME_TEXT =
  'Welcome to the Grand Archive of Cyber Chronicles. Select any tome from the shelves to begin.';

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getEffectiveMusicGain() {
  const base = currentMusicVolume * 0.22;
  if (isNarrating) return base * 0.28;
  if (isBookOpenMode) return base * 0.45;
  return base;
}

function updateMusicGainSmooth() {
  if (!audioCtx || !musicGain || !isMusicPlaying) return;
  const now = audioCtx.currentTime;
  musicGain.gain.setTargetAtTime(getEffectiveMusicGain(), now, 0.35);
}

/**
 * Pre-renders a warm, gentle, loopable fantasy pad buffer (D minor / F major9)
 * using additive sine harmonics with slow breathing envelopes.
 */
function createAmbientPadBuffer(ctx) {
  const duration = 8;
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // Soft warm chord frequencies: D3, A3, F4, A4, E5
  const freqs = [146.83, 220.0, 349.23, 440.0, 659.25];
  const weights = [0.32, 0.26, 0.18, 0.14, 0.06];

  for (let i = 0; i < length; i += 1) {
    const t = i / sampleRate;
    // Seamless loop envelope
    const breath = 0.78 + 0.22 * Math.sin((2 * Math.PI * t) / duration);
    let sample = 0;
    for (let j = 0; j < freqs.length; j += 1) {
      sample += weights[j] * Math.sin(2 * Math.PI * freqs[j] * t);
    }
    data[i] = sample * breath * 0.28;
  }
  return buffer;
}

export function startAmbientMusic() {
  const ctx = getAudioContext();
  if (!ctx || isMusicPlaying) return;
  try {
    const buffer = createAmbientPadBuffer(ctx);
    musicSource = ctx.createBufferSource();
    musicSource.buffer = buffer;
    musicSource.loop = true;

    musicGain = ctx.createGain();
    musicGain.gain.setValueAtTime(0.001, ctx.currentTime);
    musicGain.gain.setTargetAtTime(getEffectiveMusicGain(), ctx.currentTime, 0.6);

    musicSource.connect(musicGain);
    musicGain.connect(ctx.destination);
    musicSource.start();
    isMusicPlaying = true;
  } catch {
    isMusicPlaying = false;
  }
}

export function stopAllAudio() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  isNarrating = false;

  if (musicSource && musicGain && audioCtx) {
    try {
      const now = audioCtx.currentTime;
      musicGain.gain.setTargetAtTime(0.0001, now, 0.08);
      const src = musicSource;
      setTimeout(() => {
        try {
          src.stop();
          src.disconnect();
        } catch {
          // ignore
        }
      }, 150);
    } catch {
      // ignore
    }
  }
  musicSource = null;
  musicGain = null;
  isMusicPlaying = false;
}

export function setBookOpenAudioMode(open) {
  isBookOpenMode = Boolean(open);
  updateMusicGainSmooth();
}

export function setMusicVolume(vol) {
  currentMusicVolume = Math.max(0, Math.min(1, Number(vol) || 0));
  updateMusicGainSmooth();
}

export function setSfxVolume(vol) {
  currentSfxVolume = Math.max(0, Math.min(1, Number(vol) || 0));
}

export function playWelcomeNarrationOnce(soundEnabled) {
  if (!soundEnabled || hasPlayedWelcome) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  hasPlayedWelcome = true;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(WELCOME_TEXT);
    const voices = window.speechSynthesis.getVoices();
    const britishVoice =
      voices.find((v) => /en-GB/i.test(v.lang) && /Google|Daniel|Libby|Sonia|Hazel|George/i.test(v.name)) ||
      voices.find((v) => /en-GB/i.test(v.lang)) ||
      voices.find((v) => /en/i.test(v.lang));

    if (britishVoice) {
      utterance.voice = britishVoice;
    }
    utterance.lang = 'en-GB';
    utterance.rate = 0.94;
    utterance.pitch = 0.98;
    utterance.volume = 0.9;

    utterance.onstart = () => {
      isNarrating = true;
      updateMusicGainSmooth();
    };
    utterance.onend = () => {
      isNarrating = false;
      updateMusicGainSmooth();
    };
    utterance.onerror = () => {
      isNarrating = false;
      updateMusicGainSmooth();
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    isNarrating = false;
  }
}

export function playUiTone(soundEnabled, type = 'select') {
  if (!soundEnabled || currentSfxVolume <= 0.01) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (type === 'turn') {
    const perfNow = performance.now();
    if (perfNow - lastTurnTime < 180) return;
    lastTurnTime = perfNow;

    try {
      const duration = 0.16;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.4;
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(2600, now + duration);

      const gain = ctx.createGain();
      const peak = 0.065 * currentSfxVolume;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + duration);
    } catch {
      // ignore
    }
    return;
  }

  if (type === 'unlock' || type === 'open') {
    // Gentle antique leather-book opening rustle + soft warm shimmer
    try {
      const duration = 0.28;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06 * currentSfxVolume, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + duration);
    } catch {
      // ignore
    }
  }
}
