import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Music,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  Gauge,
  Palette,
  LogOut
} from 'lucide-react';
import PipMascot from './PipMascot';
import { GoogleGLogo } from './GoogleSignInModal';
import {
  VOICE_PERSONAS,
  voiceNarrator,
  resolveSystemVoiceForPersona
} from '../utils/voice';
import { JINGLE_STYLES, soundFX } from '../utils/sound';
import { BACKGROUND_THEMES, CRAYON_PRESETS } from '../utils/themes';

const JINGLE_LIST = Object.values(JINGLE_STYLES);

export default function SettingsPage({
  progress,
  googleUser,
  onOpenGoogleSignIn,
  onGoogleSignOut,
  onUpdate,
  onResetProgress,
  onBack
}) {
  const [testingVoiceId, setTestingVoiceId] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const unsub = voiceNarrator.subscribe((speaking) => {
      setIsSpeaking(speaking);
      if (!speaking) setTestingVoiceId(null);
    });
    return () => {
      unsub();
      voiceNarrator.stop();
    };
  }, []);

  const handleSelectPersona = (personaId) => {
    soundFX.playStepJingle();
    onUpdate({ voicePersona: personaId, voiceEnabled: true });
    setTestingVoiceId(personaId);
    voiceNarrator.previewPersona(personaId);
  };

  const handleTestVoice = (e, personaId) => {
    e.stopPropagation();
    setTestingVoiceId(personaId);
    voiceNarrator.previewPersona(personaId);
  };

  const totalStars = Object.values(progress.methodStars || {}).reduce((a, b) => a + b, 0);
  const solvedDrags = Object.keys(progress.dragCompleted || {}).length;
  const solvedSteps = Object.keys(progress.stepCompleted || {}).length;

  return (
    <div className="space-y-6 pb-14 max-w-4xl mx-auto">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            soundFX.click();
            voiceNarrator.stop();
            onBack();
          }}
          className="btn-3d px-4 py-2 rounded-2xl bg-white hover:bg-amber-50 border-2 border-amber-200 border-b-4 font-bold text-sm text-slate-700 flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Adventure
        </button>

        <span className="px-3.5 py-1.5 rounded-full bg-violet-100 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          ⚙️ Settings &amp; Voice Config
        </span>
      </div>

      {/* Header Card */}
      <div className="rounded-3xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-500 p-6 sm:p-7 text-white shadow-lg">
        <h1 className="font-display font-bold text-3xl sm:text-4xl">
          ⚙️ Adventure Settings &amp; Voices
        </h1>
        <p className="text-sm sm:text-base font-bold text-white/90 mt-1">
          Customize your background world, pick your favorite math narrator voice, and tune step &amp; victory jingles!
        </p>
      </div>

      {/* Account & Google Sign-In Card */}
      <section className="bg-white rounded-3xl border-3 border-sky-200 p-5 sm:p-6 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {googleUser?.picture ? (
            <img
              src={googleUser.picture}
              alt={googleUser.name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-2xl border-2 border-sky-300 object-cover shadow-xs"
            />
          ) : (
            <div className="w-12 h-12 rounded-2xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center">
              <GoogleGLogo className="w-6 h-6" />
            </div>
          )}
          <div>
            <div className="font-display font-bold text-lg text-slate-900">
              {googleUser ? `Signed in as ${googleUser.name}` : 'Playing as Guest Explorer'}
            </div>
            <p className="text-xs font-bold text-slate-500">
              {googleUser
                ? `${googleUser.email || 'Google Account'} • Stars & settings saved for your profile on this browser.`
                : 'Sign in with Google to keep your own personal Star Backpack, Buddy Avatar & Background World!'}
            </p>
          </div>
        </div>

        {googleUser ? (
          <button
            type="button"
            onClick={onGoogleSignOut}
            className="btn-3d px-4 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-200 text-rose-700 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              onOpenGoogleSignIn();
            }}
            className="btn-3d px-5 py-2.5 rounded-2xl bg-white hover:bg-sky-50 border-2 border-sky-300 border-b-4 font-display font-bold text-sm text-slate-800 flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <GoogleGLogo className="w-4 h-4" /> Sign in with Google
          </button>
        )}
      </section>

      <PipMascot
        mood={isSpeaking ? 'excited' : 'happy'}
        speaking={isSpeaking}
        size="sm"
        message="Choose one of our 3 friendly voices below and click Test Voice to hear how each coach sounds! Music jingles now play only after steps and celebrations."
      />

      {/* SECTION 0: CUSTOMIZE BACKGROUND WORLD */}
      <section className="bg-white rounded-3xl border-3 border-amber-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-800 flex items-center gap-2">
            <Palette className="w-6 h-6 text-amber-500" /> Customize Background World
          </h2>
          <p className="text-sm font-bold text-slate-500">
            Pick a magical adventure world or paint your own custom gradient colors!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {BACKGROUND_THEMES.map((t) => {
            const isSelected = (progress.bgTheme || 'meadow') === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundFX.playStepJingle();
                  onUpdate({ bgTheme: t.id });
                }}
                data-theme-card={t.id}
                className={`btn-3d rounded-2xl border-3 p-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-violet-500 bg-violet-50/70 ring-4 ring-violet-100 shadow-md'
                    : 'border-slate-200 bg-white hover:border-amber-300'
                }`}
              >
                <div
                  style={
                    t.id === 'custom'
                      ? {
                          background: `linear-gradient(135deg, ${progress.customBgTop || '#BAE6FD'}, ${progress.customBgBottom || '#FBCFE8'})`
                        }
                      : undefined
                  }
                  className={`h-16 rounded-xl mb-2.5 flex items-center justify-center text-3xl shadow-inner ${
                    t.id === 'custom' ? '' : `bg-gradient-to-br ${t.swatch}`
                  }`}
                >
                  {t.emoji}
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display font-bold text-sm sm:text-base text-slate-800">
                    {t.name}
                  </span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />}
                </div>
                <p className="text-[11px] font-bold text-slate-500 mt-0.5 line-clamp-1">
                  {t.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Custom Dual-Color Crayon & Color Picker */}
        {(progress.bgTheme || 'meadow') === 'custom' && (
          <div className="p-4 rounded-2xl bg-violet-50/80 border-2 border-violet-200 space-y-3">
            <div className="font-display font-bold text-sm text-violet-900">
              🎨 Paint Your Own Sky &amp; Meadow Colors!
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase text-slate-600 flex items-center gap-2">
                  Top Sky Color
                  <input
                    type="color"
                    value={progress.customBgTop || '#BAE6FD'}
                    onChange={(e) => onUpdate({ customBgTop: e.target.value, bgTheme: 'custom' })}
                    className="w-8 h-8 rounded-lg cursor-pointer border-2 border-white shadow-xs"
                  />
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {CRAYON_PRESETS.map((c) => (
                    <button
                      key={`top-${c.hex}`}
                      type="button"
                      onClick={() => {
                        soundFX.click();
                        onUpdate({ customBgTop: c.hex, bgTheme: 'custom' });
                      }}
                      title={`Top: ${c.name}`}
                      style={{ backgroundColor: c.hex }}
                      className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 ${
                        progress.customBgTop === c.hex ? 'border-slate-900 scale-110' : 'border-white shadow-xs'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase text-slate-600 flex items-center gap-2">
                  Bottom Color
                  <input
                    type="color"
                    value={progress.customBgBottom || '#FBCFE8'}
                    onChange={(e) => onUpdate({ customBgBottom: e.target.value, bgTheme: 'custom' })}
                    className="w-8 h-8 rounded-lg cursor-pointer border-2 border-white shadow-xs"
                  />
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {CRAYON_PRESETS.map((c) => (
                    <button
                      key={`bot-${c.hex}`}
                      type="button"
                      onClick={() => {
                        soundFX.click();
                        onUpdate({ customBgBottom: c.hex, bgTheme: 'custom' });
                      }}
                      title={`Bottom: ${c.name}`}
                      style={{ backgroundColor: c.hex }}
                      className={`w-7 h-7 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 ${
                        progress.customBgBottom === c.hex ? 'border-slate-900 scale-110' : 'border-white shadow-xs'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 1: VOICE SELECTION (3 DISTINCT VOICES) */}
      <section className="bg-white rounded-3xl border-3 border-sky-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-800 flex items-center gap-2">
              <Mic className="w-6 h-6 text-sky-500" /> Choose Your Narrator Voice (3 Voices)
            </h2>
            <p className="text-sm font-bold text-slate-500">
              Used during Watch &amp; Animate and whenever you click the Hear button!
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFX.click();
              const next = !progress.voiceEnabled;
              onUpdate({ voiceEnabled: next });
            }}
            className={`btn-3d px-4 py-2 rounded-2xl font-display font-bold text-sm border-b-4 flex items-center gap-2 cursor-pointer ${
              progress.voiceEnabled
                ? 'bg-sky-500 text-white border-sky-700'
                : 'bg-slate-100 text-slate-600 border-slate-300'
            }`}
          >
            {progress.voiceEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            {progress.voiceEnabled ? 'Voice Narration ON' : 'Voice Narration OFF'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {VOICE_PERSONAS.map((persona) => {
            const isSelected = (progress.voicePersona || 'pip') === persona.id;
            const isTesting = testingVoiceId === persona.id && isSpeaking;
            const sysVoice = resolveSystemVoiceForPersona(persona.id);

            return (
              <motion.div
                key={persona.id}
                whileHover={{ y: -3 }}
                onClick={() => handleSelectPersona(persona.id)}
                data-voice-persona={persona.id}
                className={`relative rounded-3xl border-3 p-5 flex flex-col justify-between gap-4 cursor-pointer transition-all ${
                  isSelected
                    ? `${persona.borderColor} ${persona.bgTint} shadow-md ring-4 ring-sky-100`
                    : 'border-slate-200 bg-white hover:border-sky-300'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[11px] flex items-center gap-1 shadow-xs">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active
                  </span>
                )}

                <div className="space-y-2.5">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${persona.color} text-white text-3xl flex items-center justify-center shadow-md`}
                  >
                    {persona.emoji}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-800">
                      {persona.name}
                    </h3>
                    <p className="text-xs font-bold text-slate-600 mt-0.5 leading-snug">
                      {persona.tagline}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="px-2 py-0.5 rounded-lg bg-white/90 border border-slate-200 text-[11px] font-bold text-slate-500">
                      Pitch {persona.pitch}x
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-white/90 border border-slate-200 text-[11px] font-bold text-slate-500">
                      Pace {persona.baseRate}x
                    </span>
                    {sysVoice && (
                      <span className="px-2 py-0.5 rounded-lg bg-white/90 border border-slate-200 text-[11px] font-bold text-slate-500 truncate max-w-[165px]">
                        {sysVoice.name.replace(/Microsoft |Google /g, '')}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleTestVoice(e, persona.id)}
                  className={`btn-3d w-full py-2.5 px-4 rounded-xl font-display font-bold text-sm border-b-3 flex items-center justify-center gap-1.5 cursor-pointer ${
                    isTesting
                      ? 'bg-sky-500 text-white border-sky-700'
                      : 'bg-white hover:bg-sky-50 text-slate-800 border-2 border-slate-200'
                  }`}
                >
                  <Volume2 className={`w-4 h-4 ${isTesting ? 'animate-pulse' : ''}`} />
                  {isTesting ? 'Speaking...' : 'Test Voice'}
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: STEP & SUCCESS MUSIC JINGLES (NO CONTINUOUS LOOPING!) */}
      <section className="bg-white rounded-3xl border-3 border-fuchsia-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-800 flex items-center gap-2">
              <Music className="w-6 h-6 text-fuchsia-500" /> Step &amp; Success Music Jingles
            </h2>
            <p className="text-sm font-bold text-slate-500">
              No continuous background music — cheerful melodies play only after each step and on victories!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !progress.jinglesEnabled;
                onUpdate({ jinglesEnabled: next });
                if (next) soundFX.playStepJingle(progress.jingleStyle);
              }}
              className={`btn-3d px-4 py-2 rounded-2xl font-display font-bold text-sm border-b-4 flex items-center gap-1.5 cursor-pointer ${
                progress.jinglesEnabled
                  ? 'bg-fuchsia-500 text-white border-fuchsia-700'
                  : 'bg-slate-100 text-slate-600 border-slate-300'
              }`}
            >
              <Music className="w-4 h-4" />
              {progress.jinglesEnabled ? 'Jingles ON' : 'Jingles OFF'}
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !progress.soundEnabled;
                onUpdate({ soundEnabled: next });
              }}
              className={`btn-3d px-4 py-2 rounded-2xl font-display font-bold text-sm border-b-4 flex items-center gap-1.5 cursor-pointer ${
                progress.soundEnabled
                  ? 'bg-emerald-500 text-white border-emerald-700'
                  : 'bg-slate-100 text-slate-600 border-slate-300'
              }`}
            >
              {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              {progress.soundEnabled ? 'Button SFX ON' : 'Button SFX OFF'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {JINGLE_LIST.map((st) => {
            const isSelected = (progress.jingleStyle || 'adventure') === st.id;
            return (
              <div
                key={st.id}
                onClick={() => {
                  onUpdate({ jingleStyle: st.id, jinglesEnabled: true });
                  soundFX.playStepJingle(st.id);
                }}
                className={`rounded-2xl border-3 p-4 space-y-3 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-fuchsia-400 bg-fuchsia-50/70 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-fuchsia-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-lg text-slate-800">
                    {st.emoji} {st.name}
                  </span>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-fuchsia-600" />}
                </div>
                <p className="text-xs font-bold text-slate-500">{st.description}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundFX.playStepJingle(st.id);
                    }}
                    className="btn-3d flex-1 py-1.5 px-2.5 rounded-xl bg-white hover:bg-amber-50 border-2 border-slate-200 text-xs font-extrabold text-slate-700 cursor-pointer"
                  >
                    ▶ Step Chime
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundFX.playSuccessJingle(st.id);
                    }}
                    className="btn-3d flex-1 py-1.5 px-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-xs font-extrabold text-amber-900 cursor-pointer"
                  >
                    🎉 Victory
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: ANIMATION SPEED & PROGRESS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="bg-white rounded-3xl border-3 border-amber-200 p-5 shadow-sm space-y-3">
          <h2 className="font-display font-bold text-xl text-slate-800 flex items-center gap-2">
            <Gauge className="w-5 h-5 text-amber-500" /> Default Animation Speed
          </h2>
          <p className="text-xs font-bold text-slate-500">
            Sets how fast Watch &amp; Animate speaks and steps automatically.
          </p>
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { id: 'slow', label: '🐢 Slow' },
              { id: 'normal', label: '🐇 Normal' },
              { id: 'fast', label: '🚀 Fast' }
            ].map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => {
                  soundFX.click();
                  onUpdate({ defaultSpeed: sp.id });
                }}
                className={`btn-3d py-2.5 rounded-xl font-display font-bold text-sm border-b-3 cursor-pointer ${
                  (progress.defaultSpeed || 'normal') === sp.id
                    ? 'bg-amber-400 text-slate-900 border-amber-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-amber-50'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl border-3 border-slate-200 p-5 shadow-sm space-y-3">
          <h2 className="font-display font-bold text-xl text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-500" /> Saved Quest Progress
          </h2>
          <p className="text-xs font-bold text-slate-600">
            ⭐ {totalStars} Stars • 🧩 {solvedDrags} Drag Builders • ✅ {solvedSteps} Step-by-Step Sets
          </p>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="btn-3d px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border-2 border-rose-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Reset Quest Progress
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="btn-3d px-4 py-2 rounded-xl bg-rose-500 text-white border-b-3 border-rose-700 font-bold text-xs cursor-pointer"
              >
                Yes, Reset Stars &amp; Badges
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
