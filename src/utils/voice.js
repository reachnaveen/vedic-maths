// Kid-friendly Web Speech API Voice Narrator for Pip the Speed-Math Owl
// Includes math-to-English speech formatting & automatic music ducking!

import { musicPlayer } from './sound';

function formatMathForSpeech(rawText) {
  if (!rawText) return '';
  return String(rawText)
    // Strip emojis & decorative icons so speech never reads "sparkles" or "rocket"
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '')
    // Replace fractions like 1/3 or 11/15
    .replace(/(\d+)\s*\/\s*(\d+)/g, '$1 over $2')
    // Replace squared symbol
    .replace(/(\d+)²/g, '$1 squared')
    // Replace remainders like "8 r3" or "r20"
    .replace(/\br\s*(\d+)\b/gi, 'remainder $1')
    // Replace arrows
    .replace(/→/g, ', which gives ')
    // Replace math operators
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/=/g, ' equals ')
    .replace(/≠/g, ' does not equal ')
    .replace(/≥/g, ' is greater than or equal to ')
    .replace(/≤/g, ' is less than or equal to ')
    .replace(/−/g, ' minus ')
    // Negative numbers like (-2) or -4
    .replace(/\(\s*-(\d+)\s*\)/g, ' minus $1 ')
    .replace(/(^|[\s,(])-(\d+)/g, '$1minus $2')
    .replace(/\s-\s/g, ' minus ')
    .replace(/\+(\d+)/g, 'plus $1')
    .replace(/\s\+\s/g, ' plus ')
    // Clean extra whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

function pickFriendlyVoice() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const preferredNames = [
    'Microsoft Aria Online',
    'Microsoft Jenny Online',
    'Microsoft Zira',
    'Google US English',
    'Samantha',
    'Karen',
    'Victoria'
  ];

  for (const name of preferredNames) {
    const found = voices.find((v) => v.name.includes(name));
    if (found) return found;
  }

  return (
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-us')) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
    voices[0]
  );
}

class VoiceNarrator {
  constructor() {
    this.enabled = true;
    this.speaking = false;
    this.listeners = new Set();
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

    if (this.supported && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {
        // Warm up voice list when browser loads them asynchronously
        pickFriendlyVoice();
      };
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _notify(isSpeaking) {
    this.speaking = isSpeaking;
    musicPlayer.setDucking(isSpeaking);
    for (const fn of this.listeners) {
      try {
        fn(isSpeaking);
      } catch {
        // Ignore subscriber errors
      }
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (!val) {
      this.stop();
    }
  }

  stop() {
    if (this.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    this._notify(false);
  }

  speak(text, { speed = 'normal', onEnd, force = false } = {}) {
    if (!this.supported || (!this.enabled && !force) || !text) {
      onEnd?.();
      return;
    }

    const spokenText = formatMathForSpeech(text);
    if (!spokenText) {
      onEnd?.();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(spokenText);
      const voice = pickFriendlyVoice();
      if (voice) utter.voice = voice;
      utter.lang = voice?.lang || 'en-US';
      utter.pitch = 1.12; // Slightly cheerful kid-friendly pitch
      utter.rate = speed === 'slow' ? 0.85 : speed === 'fast' ? 1.18 : 1.0;
      utter.volume = 1.0;

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        this._notify(false);
        onEnd?.();
      };

      utter.onstart = () => this._notify(true);
      utter.onend = finish;
      utter.onerror = finish;

      window.speechSynthesis.speak(utter);
    } catch {
      this._notify(false);
      onEnd?.();
    }
  }
}

export const voiceNarrator = new VoiceNarrator();
