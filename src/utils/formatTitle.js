// Turns shouty ALL-CAPS method titles into warm, kid-friendly Title Case
const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'from', 'in', 'of', 'on', 'or', 'the', 'to', 'with']);

export function toFriendlyTitle(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .replace(/\b([a-z]+)\b/g, (word, _g, offset) => {
      // Preserve single-letter algebra variables like 1/a + 1/b
      if (word.length === 1 && offset > 0 && str[offset - 1] === '/') {
        return word;
      }
      if (word === 'r' && offset > 0 && str[offset - 1] === '(') return 'R';
      if (word === 'k' && offset > 1 && str[offset - 2] === '×') return 'k';
      if (offset > 0 && SMALL_WORDS.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .replace(/\b(2s|5s|10s)\b/gi, (m) => m.toLowerCase());
}

export const BUDDY_AVATARS = [
  { id: 'owl', emoji: '🦉', name: 'Pip', bg: 'from-amber-400 to-orange-500' },
  { id: 'fox', emoji: '🦊', name: 'Foxy', bg: 'from-orange-400 to-rose-500' },
  { id: 'panda', emoji: '🐼', name: 'Pandy', bg: 'from-emerald-400 to-teal-500' },
  { id: 'unicorn', emoji: '🦄', name: 'Sparkle', bg: 'from-fuchsia-400 to-purple-600' },
  { id: 'dino', emoji: '🦖', name: 'Rex', bg: 'from-lime-400 to-emerald-600' },
  { id: 'robot', emoji: '🤖', name: 'Robo', bg: 'from-sky-400 to-indigo-600' }
];

export function getBuddyById(id) {
  return BUDDY_AVATARS.find((b) => b.id === id) || BUDDY_AVATARS[0];
}
