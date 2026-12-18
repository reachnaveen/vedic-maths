import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import PipMascot from './PipMascot';
import HeroToybox3D from './three/HeroToybox3D';
import { toFriendlyTitle } from '../utils/formatTitle';
import { getThemeById } from '../utils/themes';
import { soundFX } from '../utils/sound';

export default function StorybookSkyHeader({
  curriculum,
  continueMethod,
  buddy,
  googleUser = null,
  themeId = 'meadow',
  customBgTop = '#BAE6FD',
  customBgBottom = '#FBCFE8',
  totalStarsEarned,
  totalStarsPossible,
  completedMethods,
  progressPct,
  onOpenMethod,
  onRollOperation,
  onPlaySurprise
}) {
  const theme = getThemeById(themeId);
  const isCustom = theme.id === 'custom';
  const isDark = theme.heroDark;

  return (
    <div
      style={
        isCustom
          ? { background: `linear-gradient(135deg, ${customBgTop} 0%, #FFFFFF 55%, ${customBgBottom} 100%)` }
          : undefined
      }
      className={`relative rounded-[2.2rem] overflow-hidden border-4 ${theme.heroBorder} shadow-xl transition-all duration-500 ${
        isCustom ? '' : `bg-gradient-to-b ${theme.heroBg}`
      }`}
    >
      {/* Decorative Storybook Sky: Rainbow, Clouds/Stars, Rolling Hills */}
      <svg
        viewBox="0 0 1000 320"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {!isDark && (
          <>
            <path d="M -40 310 Q 250 10 560 310" fill="none" stroke="#FDA4AF" strokeWidth="14" opacity="0.4" />
            <path d="M -25 310 Q 250 30 545 310" fill="none" stroke="#FDE047" strokeWidth="14" opacity="0.45" />
            <path d="M -10 310 Q 250 50 530 310" fill="none" stroke="#6EE7B7" strokeWidth="14" opacity="0.4" />
            <path d="M 5 310 Q 250 70 515 310" fill="none" stroke="#93C5FD" strokeWidth="14" opacity="0.4" />

            <g className="animate-cloud" opacity="0.88">
              <ellipse cx="140" cy="62" rx="46" ry="22" fill="#FFFFFF" />
              <ellipse cx="172" cy="54" rx="34" ry="24" fill="#FFFFFF" />
              <ellipse cx="112" cy="60" rx="28" ry="18" fill="#FFFFFF" />
            </g>
            <g className="animate-cloud" style={{ animationDelay: '2.4s' }} opacity="0.82">
              <ellipse cx="620" cy="52" rx="44" ry="20" fill="#FFFFFF" />
              <ellipse cx="655" cy="46" rx="32" ry="22" fill="#FFFFFF" />
              <ellipse cx="592" cy="54" rx="26" ry="16" fill="#FFFFFF" />
            </g>
          </>
        )}

        {/* Rolling Landscape Hills / Waves */}
        <path d="M 0 265 Q 240 215 520 262 T 1000 250 L 1000 320 L 0 320 Z" fill={theme.hillBack} opacity="0.65" />
        <path d="M 0 285 Q 320 245 640 282 T 1000 272 L 1000 320 L 0 320 Z" fill={theme.hillFront} opacity="0.55" />
      </svg>

      {/* Animated Theme Celestial Icon */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="hidden sm:flex absolute top-4 right-64 w-16 h-16 rounded-full bg-white/30 backdrop-blur-xs border-4 border-white/60 shadow-lg items-center justify-center text-3xl pointer-events-none select-none"
      >
        {theme.celestial}
      </motion.div>

      {/* Foreground Content */}
      <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/92 border-2 border-amber-300 text-amber-900 font-extrabold text-xs sm:text-sm shadow-xs">
            <span className="text-base">{buddy.emoji}</span>
            <span>
              {googleUser ? `Welcome, ${googleUser.givenName}! • ` : ''}
              {theme.emoji} {theme.name} World • {curriculum.totalMethods} Fun 3D Tricks!
            </span>
          </div>

          <h1
            className={`font-display font-bold text-3xl sm:text-5xl leading-tight ${
              isDark
                ? 'text-white drop-shadow-[0_2px_8px_rgba(129,140,248,0.5)]'
                : 'text-slate-900 drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]'
            }`}
          >
            Play, Spin &amp; Master{' '}
            <span className={`${isDark ? 'text-amber-300' : 'text-violet-700'} whitespace-nowrap`}>
              Speed Math! 🚀
            </span>
          </h1>

          <PipMascot
            mood="happy"
            size="md"
            message="Pick an island below or follow the glowing stepping stones! Watch 3D magic tricks with voice, drag & drop puzzle blocks, and collect golden stars!"
          />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {continueMethod && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playStepJingle();
                  onOpenMethod(continueMethod);
                }}
                className="btn-3d px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-500 to-sky-500 text-white font-display font-bold text-lg border-b-[6px] border-teal-700 shadow-lg flex items-center gap-2.5 cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </span>
                <span>
                  Play Next: {toFriendlyTitle(continueMethod.methodName).slice(0, 28)}
                  {continueMethod.methodName.length > 28 ? '…' : ''}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Real WebGL 3D Toybox Cube + Star Backpack */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 shrink-0">
          <HeroToybox3D onRollOperation={onRollOperation} onPlaySurprise={onPlaySurprise} />

          <div className="bg-white/95 backdrop-blur-xs rounded-3xl border-3 border-amber-300 p-3.5 w-64 shadow-md space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm text-slate-800 flex items-center gap-1.5">
                🎒 Star Backpack
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs">
                {progressPct}% Done
              </span>
            </div>

            <div className="w-full h-3.5 bg-amber-100 rounded-full overflow-hidden border-2 border-amber-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(5, progressPct)}%` }}
                className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400 rounded-full"
              />
            </div>

            <div className="flex items-center justify-between text-xs font-extrabold text-slate-600 px-1">
              <span>⭐ {totalStarsEarned} / {totalStarsPossible} Stars</span>
              <span>🎯 {completedMethods} / {curriculum.totalMethods}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
