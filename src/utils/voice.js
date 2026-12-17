// Kid-Friendly Web Speech API Voice Narrator with 3 Distinct Voice Personas!
// Works 100% offline using browser speechSynthesis + smart math-to-English conversion.

export const VOICE_PERSONAS = [
  {
    id: 'pip',
    name: 'Pip the Owl',
    emoji: '🦉',
    tagline: 'Bright, cheerful & friendly math buddy',
    color: 'from-amber-400 to-orange-500',
    borderColor: 'border-amber-400',
    bgTint: 'bg-amber-50',
    pitch: 1.16,
    baseRate: 1.0,
    preferredVoices: [
      'Microsoft Aria Online',
      'Microsoft Zira',
      'Google US English',
      'Samantha',
      'Victoria'
    ],
    sampleLine: 'Hoo-hoo! Hi! I am Pip the Owl! Eight times six equals forty-eight with magic circles!'
  },
  {
    id: 'robocalc',
    name: 'Robo-Calc',
    emoji: '🤖',
    tagline: 'Playful deep-voice speed-math robot coach',
    color: 'from-sky-500 to-indigo-600',
    borderColor: 'border-sky-400',
    bgTint: 'bg-sky-50',
    pitch: 0.78,
    baseRate: 1.06,
    preferredVoices: [
      'Microsoft David',
      'Microsoft Guy Online',
      'Google UK English Male',
      'Alex',
      'Daniel',
      'Microsoft Mark'
    ],
    sampleLine: 'Beep boop! Robo-Calc ready for launch! Ninety-six times ninety-seven equals nine thousand three hundred twelve!'
  },
  {
    id: 'sparkle',
    name: 'Professor Sparkle',
    emoji: '🧚',
    tagline: 'Gentle, calm storybook math wizard',
    color: 'from-fuchsia-500 to-purple-600',
    borderColor: 'border-fuchsia-400',
    bgTint: 'bg-fuchsia-50',
    pitch: 1.32,
    baseRate: 0.92,
    preferredVoices: [
      'Microsoft Jenny Online',
      'Google UK English Female',
      'Microsoft Hazel',
      'Karen',
      'Moira',
      'Microsoft Zira'
    ],
    sampleLine: 'Hello young wizard! Let us multiply twenty-three times eleven: split two and three, put five in the middle, two hundred fifty-three!'
  }
];

function formatMathForSpeech(rawText) {
  if (!rawText) return '';
  return String(rawText)
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '')
    .replace(/(\d+)\s*\/\s*(\d+)/g, '$1 over $2')
    .replace(/(\d+)²/g, '$1 squared')
    .replace(/\br\s*(\d+)\b/gi, 'remainder $1')
    .replace(/→/g, ', which gives ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/=/g, ' equals ')
    .replace(/≠/g, ' does not equal ')
    .replace(/≥/g, ' is greater than or equal to ')
    .replace(/≤/g, ' is less than or equal to ')
    .replace(/−/g, ' minus ')
    .replace(/\(\s*-(\d+)\s*\)/g, ' minus $1 ')
    .replace(/(^|[\s,(])-(\d+)/g, '$1minus $2')
    .replace(/\s-\s/g, ' minus ')
    .replace(/\+(\d+)/g, 'plus $1')
    .replace(/\s\+\s/g, ' plus ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getPersonaById(id) {
  return VOICE_PERSONAS.find((p) => p.id === id) || VOICE_PERSONAS[0];
}

export function resolveSystemVoiceForPersona(personaId) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const persona = getPersonaById(personaId);
  const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));

  for (const name of persona.preferredVoices) {
    const found = voices.find((v) => v.name.includes(name));
    if (found) return found;
  }

  // Spread personas across distinct available English voices when possible
  const idx = VOICE_PERSONAS.findIndex((p) => p.id === persona.id);
  if (enVoices.length > 0) {
    return enVoices[idx % enVoices.length];
  }
  return voices[idx % voices.length] || voices[0];
}

class VoiceNarrator {
  constructor() {
    this.enabled = true;
    this.personaId = 'pip';
    this.speaking = false;
    this.listeners = new Set();
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

    if (this.supported && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {
        // Trigger voice list population
        window.speechSynthesis.getVoices();
      };
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _notify(isSpeaking) {
    this.speaking = isSpeaking;
    for (const fn of this.listeners) {
      try {
        fn(isSpeaking);
      } catch {
        // Ignore
      }
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (!val) this.stop();
  }

  setPersona(personaId) {
    if (VOICE_PERSONAS.some((p) => p.id === personaId)) {
      this.personaId = personaId;
    }
  }

  stop() {
    if (this.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    this._notify(false);
  }

  previewPersona(personaId) {
    const persona = getPersonaById(personaId);
    this.speak(persona.sampleLine, { personaId: persona.id, force: true });
  }

  speak(text, { speed = 'normal', onEnd, force = false, personaId } = {}) {
    if (!this.supported || (!this.enabled && !force) || !text) {
      onEnd?.();
      return;
    }

    const spokenText = formatMathForSpeech(text);
    if (!spokenText) {
      onEnd?.();
      return;
    }

    const persona = getPersonaById(personaId || this.personaId);
    const speedMultiplier = speed === 'slow' ? 0.85 : speed === 'fast' ? 1.18 : 1.0;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(spokenText);
      const sysVoice = resolveSystemVoiceForPersona(persona.id);
      if (sysVoice) utter.voice = sysVoice;
      utter.lang = sysVoice?.lang || 'en-US';
      utter.pitch = persona.pitch;
      utter.rate = Math.max(0.65, Math.min(1.5, persona.baseRate * speedMultiplier));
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
