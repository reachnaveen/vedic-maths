import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { part1Chapters } from './data-parts/part1-ch01-ch05.mjs';
import { part2Chapters } from './data-parts/part2-ch06-ch10.mjs';
import { part3Chapters } from './data-parts/part3-ch11-ch15.mjs';
import { part4Chapters } from './data-parts/part4-ch16-bonus.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outBase = path.join(rootDir, 'public', 'data');

const worlds = [
  {
    id: 'circle-magic',
    name: 'World 1: Circle Magic',
    emoji: '🎯',
    description: 'Multiply near 10 & 100 using magic circles below and balloons above!',
    accent: 'from-amber-400 to-orange-500'
  },
  {
    id: 'math-detective',
    name: 'World 2: Math Detective',
    emoji: '🕵️',
    description: 'Catch mistakes fast with Substitute Numbers & Casting Out Nines!',
    accent: 'from-rose-400 to-pink-600'
  },
  {
    id: 'reference-master',
    name: 'World 3: Reference Master',
    emoji: '🧭',
    description: 'Conquer Ref 5, 20, 50, 200, 500, 1000 & Two Reference Numbers!',
    accent: 'from-cyan-400 to-indigo-600'
  },
  {
    id: 'super-shortcuts',
    name: 'World 4: Super Shortcuts',
    emoji: '🪄',
    description: 'Multiply by 11, hop decimals like a frog, and Criss-Cross on one line!',
    accent: 'from-fuchsia-400 to-purple-600'
  },
  {
    id: 'add-sub-wiz',
    name: 'World 5: Add & Subtract Wiz',
    emoji: '🌈',
    description: 'Round & adjust, bridge 100, and chant All from 9, Last from 10!',
    accent: 'from-amber-400 to-red-500'
  },
  {
    id: 'division-hero',
    name: 'World 6: Division Hero',
    emoji: '🍕',
    description: 'One-line short division, ÷9 flash trick, factor ladders & direct division!',
    accent: 'from-teal-400 to-blue-600'
  },
  {
    id: 'fraction-bonus',
    name: 'World 7: Fractions & Bonus Arcade',
    emoji: '🦋',
    description: 'Butterfly fractions, divisibility X-ray, percentages, squaring 5s & drills!',
    accent: 'from-emerald-400 to-amber-500'
  }
];

const allChapters = [
  ...part1Chapters,
  ...part2Chapters,
  ...part3Chapters,
  ...part4Chapters
];

fs.mkdirSync(outBase, { recursive: true });

const curriculumChapters = [];
let methodCount = 0;
let exampleCount = 0;
let exerciseCount = 0;

for (const ch of allChapters) {
  const chDir = path.join(outBase, ch.chapterId);
  fs.mkdirSync(chDir, { recursive: true });

  const chapterSummaryMethods = [];

  for (const m of ch.methods) {
    const relPath = `data/${ch.chapterId}/${m.slug}.json`;
    const fullPath = path.join(chDir, `${m.slug}.json`);

    // Normalize testYourself acceptedAnswers
    const normalizedTY = m.testYourself.map((q) => {
      const baseAns = String(q.answer).trim();
      const set = new Set([baseAns, baseAns.replace(/,/g, '')]);
      if (Array.isArray(q.acceptedAnswers)) {
        for (const a of q.acceptedAnswers) {
          set.add(String(a).trim());
          set.add(String(a).trim().replace(/,/g, ''));
        }
      }
      return {
        ...q,
        acceptedAnswers: Array.from(set)
      };
    });

    // Ensure every reference-circles example has an explicit 5-step walkthrough including Multiply by Reference Number!
    const normalizedExamples = m.examples.map((ex) => {
      if (m.visualEngine === 'reference-circles' && ex.visual && ex.walkthrough?.length === 4) {
        const v = ex.visual;
        const signOp = v.diffB >= 0 ? '+' : '−';
        const crossStep = `Combine crossways: ${v.a} ${signOp} ${Math.abs(v.diffB)} = ${v.crossResult}.`;
        const refStep = `Multiply by Reference Number (${v.ref}): ${v.crossResult} × ${v.ref} = ${v.subtotal.toLocaleString()}!`;
        return {
          ...ex,
          visual: { ...v, showRef: true },
          walkthrough: [ex.walkthrough[0], ex.walkthrough[1], crossStep, refStep, ex.walkthrough[3]]
        };
      }
      return ex;
    });

    const methodPayload = {
      id: m.id,
      chapterId: ch.chapterId,
      chapterNumber: ch.chapterNumber,
      chapterTitle: ch.chapterTitle,
      worldId: ch.worldId,
      methodNumber: m.methodNumber,
      methodName: m.methodName,
      subtitle: m.subtitle,
      bookPage: m.bookPage,
      difficulty: m.difficulty,
      badge: m.badge,
      visualEngine: m.visualEngine,
      jsonPath: relPath,
      kidIntro: m.kidIntro,
      steps: m.steps,
      examples: normalizedExamples,
      testYourself: normalizedTY
    };

    fs.writeFileSync(fullPath, JSON.stringify(methodPayload, null, 2) + '\n', 'utf8');

    methodCount++;
    exampleCount += m.examples.length;
    exerciseCount += normalizedTY.length;

    chapterSummaryMethods.push({
      id: m.id,
      slug: m.slug,
      methodNumber: m.methodNumber,
      methodName: m.methodName,
      subtitle: m.subtitle,
      difficulty: m.difficulty,
      badge: m.badge,
      visualEngine: m.visualEngine,
      bookPage: m.bookPage,
      jsonPath: relPath,
      exampleCount: m.examples.length,
      exerciseCount: normalizedTY.length
    });
  }

  curriculumChapters.push({
    chapterId: ch.chapterId,
    chapterNumber: ch.chapterNumber,
    chapterTitle: ch.chapterTitle,
    worldId: ch.worldId,
    color: ch.color,
    emoji: ch.emoji,
    summary: ch.summary,
    methods: chapterSummaryMethods
  });
}

const curriculum = {
  title: 'Speed Math Adventure',
  sourceBook: 'Speed Math for Kids by Bill Handley',
  totalChapters: curriculumChapters.length,
  totalMethods: methodCount,
  totalExamples: exampleCount,
  totalExercises: exerciseCount,
  worlds,
  chapters: curriculumChapters
};

fs.writeFileSync(
  path.join(outBase, 'curriculum.json'),
  JSON.stringify(curriculum, null, 2) + '\n',
  'utf8'
);

console.log(
  `Generated ${curriculumChapters.length} chapters, ${methodCount} method JSON files, ${exampleCount} worked examples, and ${exerciseCount} Test Yourself exercises.`
);
