// Playful kid-friendly customizable background worlds + custom 2-color gradient mode!

export const BACKGROUND_THEMES = [
  {
    id: 'meadow',
    name: 'Sunny Meadow',
    emoji: '☀️',
    tagline: 'Bright blue sky, rainbow & green hills',
    swatch: 'from-sky-300 via-amber-100 to-emerald-300',
    pageBg: 'linear-gradient(180deg, #E0F4FF 0%, #FFFBEB 45%, #ECFDF5 100%)',
    heroBg: 'from-sky-300 via-sky-200 to-amber-100',
    heroBorder: 'border-sky-300',
    heroDark: false,
    celestial: '☀️',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    orbs: ['rgba(253,230,138,0.35)', 'rgba(186,230,253,0.3)', 'rgba(167,243,208,0.3)'],
    floating: ['×', '✨', '10', '+', '★', '÷', '100', '🦋'],
    floatColor: 'text-sky-400/50'
  },
  {
    id: 'space',
    name: 'Outer Space',
    emoji: '🚀',
    tagline: 'Starry galaxy with floating planets & rockets',
    swatch: 'from-slate-900 via-indigo-900 to-purple-800',
    pageBg: 'linear-gradient(180deg, #0F172A 0%, #1E1B4B 52%, #312E81 100%)',
    heroBg: 'from-slate-900 via-indigo-900 to-violet-900',
    heroBorder: 'border-indigo-400',
    heroDark: true,
    celestial: '🪐',
    hillBack: '#4338CA',
    hillFront: '#312E81',
    orbs: ['rgba(129,140,248,0.28)', 'rgba(232,121,249,0.24)', 'rgba(56,189,248,0.22)'],
    floating: ['🚀', '🪐', '⭐', '×', '🌙', '100', '✨', '☄️'],
    floatColor: 'text-amber-300/60'
  },
  {
    id: 'ocean',
    name: 'Ocean Reef',
    emoji: '🐠',
    tagline: 'Sparkling turquoise waves & floating bubbles',
    swatch: 'from-cyan-300 via-teal-200 to-sky-400',
    pageBg: 'linear-gradient(180deg, #CFFAFE 0%, #E0F2FE 50%, #99F6E4 100%)',
    heroBg: 'from-cyan-400 via-sky-300 to-teal-200',
    heroBorder: 'border-cyan-400',
    heroDark: false,
    celestial: '🐬',
    hillBack: '#2DD4BF',
    hillFront: '#14B8A6',
    orbs: ['rgba(34,211,238,0.32)', 'rgba(45,212,191,0.3)', 'rgba(125,211,252,0.3)'],
    floating: ['🫧', '🐠', '🐚', '×', '🫧', '🐙', '10', '⭐'],
    floatColor: 'text-cyan-500/50'
  },
  {
    id: 'candy',
    name: 'Candy Rainbow',
    emoji: '🦄',
    tagline: 'Cotton-candy pink, lavender & unicorn sparkles',
    swatch: 'from-pink-300 via-purple-200 to-amber-200',
    pageBg: 'linear-gradient(180deg, #FCE7F3 0%, #F3E8FF 52%, #FEF3C7 100%)',
    heroBg: 'from-pink-300 via-fuchsia-200 to-amber-100',
    heroBorder: 'border-pink-300',
    heroDark: false,
    celestial: '🌈',
    hillBack: '#F9A8D4',
    hillFront: '#F472B6',
    orbs: ['rgba(244,114,182,0.28)', 'rgba(192,132,252,0.28)', 'rgba(253,224,71,0.28)'],
    floating: ['🦄', '🌈', '🍭', '+', '💖', '✨', '100', '⭐'],
    floatColor: 'text-fuchsia-400/55'
  },
  {
    id: 'jungle',
    name: 'Dino Jungle',
    emoji: '🦖',
    tagline: 'Sunlit emerald trees & friendly dinosaurs',
    swatch: 'from-lime-300 via-emerald-300 to-yellow-200',
    pageBg: 'linear-gradient(180deg, #DCFCE7 0%, #ECFCCB 50%, #FEF9C3 100%)',
    heroBg: 'from-emerald-300 via-lime-200 to-amber-100',
    heroBorder: 'border-emerald-400',
    heroDark: false,
    celestial: '🌴',
    hillBack: '#4ADE80',
    hillFront: '#16A34A',
    orbs: ['rgba(74,222,128,0.3)', 'rgba(163,230,53,0.3)', 'rgba(250,204,21,0.28)'],
    floating: ['🦖', '🌿', '🦕', '×', '🌴', '🦋', '10', '⭐'],
    floatColor: 'text-emerald-500/50'
  },
  {
    id: 'custom',
    name: 'My Own Colors',
    emoji: '🎨',
    tagline: 'Mix any two favorite colors to paint your world!',
    swatch: 'from-rose-400 via-amber-300 to-sky-400',
    pageBg: null, // computed dynamically from customBgTop & customBgBottom
    heroBg: 'from-white/80 to-white/60',
    heroBorder: 'border-violet-300',
    heroDark: false,
    celestial: '🎨',
    hillBack: '#A78BFA',
    hillFront: '#7C3AED',
    orbs: ['rgba(255,255,255,0.35)', 'rgba(253,224,71,0.25)', 'rgba(244,114,182,0.25)'],
    floating: ['🎨', '✨', '×', '+', '★', '÷', '100', '🌈'],
    floatColor: 'text-violet-500/45'
  }
];

export const CRAYON_PRESETS = [
  { name: 'Sky', hex: '#BAE6FD' },
  { name: 'Mint', hex: '#A7F3D0' },
  { name: 'Sunshine', hex: '#FEF08A' },
  { name: 'Peach', hex: '#FED7AA' },
  { name: 'Bubblegum', hex: '#FBCFE8' },
  { name: 'Lavender', hex: '#DDD6FE' },
  { name: 'Night Blue', hex: '#312E81' },
  { name: 'Cream', hex: '#FFFBEB' }
];

export function getThemeById(id) {
  return BACKGROUND_THEMES.find((t) => t.id === id) || BACKGROUND_THEMES[0];
}
