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

export const GRADES = [
  {
    id: 'g1-2',
    label: 'Grade 1–2',
    shortLabel: 'Grades 1–2',
    emoji: '🌱',
    tagline: 'Playful mental math foundations with 5s, 10s & friendly numbers',
    color: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'g3',
    label: 'Grade 3',
    shortLabel: 'Grade 3',
    emoji: '🌟',
    tagline: 'Magic circles below 10, teens, ×11 tricks & snappy division',
    color: 'from-amber-400 to-orange-500'
  },
  {
    id: 'g4',
    label: 'Grade 4',
    shortLabel: 'Grade 4',
    emoji: '🚀',
    tagline: 'Big numbers near 100, 20 & 50, butterfly fractions & rainbow subtraction',
    color: 'from-sky-400 to-blue-600'
  },
  {
    id: 'g5',
    label: 'Grade 5',
    shortLabel: 'Grade 5',
    emoji: '⚡',
    tagline: 'Decimals, double circles, two references, criss-cross & divisibility X-ray',
    color: 'from-violet-500 to-purple-600'
  },
  {
    id: 'g6',
    label: 'Grade 6+',
    shortLabel: 'Grade 6+',
    emoji: '🏆',
    tagline: 'Direct long division, percentages, fraction factors & math genius mastery',
    color: 'from-rose-500 to-fuchsia-600'
  }
];

export const OPERATIONS = [
  {
    id: 'multiply',
    label: 'Multiply',
    symbol: '×',
    emoji: '✖️',
    description: 'Magic circles, reference numbers, ×11, decimals, squares & criss-cross!',
    color: 'from-amber-400 to-orange-500',
    badgeBg: 'bg-amber-100 text-amber-900 border-amber-300'
  },
  {
    id: 'add',
    label: 'Add',
    symbol: '+',
    emoji: '➕',
    description: 'Round & adjust, making tens, left-to-right & butterfly fraction addition!',
    color: 'from-emerald-400 to-teal-500',
    badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300'
  },
  {
    id: 'subtract',
    label: 'Subtract',
    symbol: '−',
    emoji: '➖',
    description: 'Bridge 100, bounce-back rounding, All from 9 Last from 10 & fraction subtraction!',
    color: 'from-rose-400 to-pink-600',
    badgeBg: 'bg-rose-100 text-rose-900 border-rose-300'
  },
  {
    id: 'divide',
    label: 'Divide',
    symbol: '÷',
    emoji: '➗',
    description: 'One-line short division, ÷9 flash, factor ladders, direct division & divisibility!',
    color: 'from-sky-400 to-indigo-600',
    badgeBg: 'bg-sky-100 text-sky-900 border-sky-300'
  }
];

// Explicit Grade + Operation + Topic mapping for every single trick
const METHOD_CLASSIFICATION = {
  // Multiply
  'ch07-m1': { gradeId: 'g1-2', operation: 'multiply', topic: 'Reference Circles' },
  'ch07-m2': { gradeId: 'g1-2', operation: 'multiply', topic: 'Fast ×5' },
  'ch01-m1': { gradeId: 'g3', operation: 'multiply', topic: 'Magic Circles' },
  'ch02-m1': { gradeId: 'g3', operation: 'multiply', topic: 'Reference 10' },
  'ch03-m1': { gradeId: 'g3', operation: 'multiply', topic: 'Teens Magic' },
  'ch08-m1': { gradeId: 'g3', operation: 'multiply', topic: '×11 Trick' },
  'ch19-m1': { gradeId: 'g3', operation: 'multiply', topic: 'Split & Multiply' },
  'bonus-m4': { gradeId: 'g3', operation: 'multiply', topic: 'Squares Ending in 5' },

  'ch01-m2': { gradeId: 'g4', operation: 'multiply', topic: 'Below 100' },
  'ch02-m2': { gradeId: 'g4', operation: 'multiply', topic: 'Reference 100' },
  'ch03-m2': { gradeId: 'g4', operation: 'multiply', topic: 'Above 100' },
  'ch04-m1': { gradeId: 'g4', operation: 'multiply', topic: 'Above & Below' },
  'ch05-m1': { gradeId: 'g4', operation: 'multiply', topic: 'Answer Checks' },
  'ch06-m1': { gradeId: 'g4', operation: 'multiply', topic: 'Reference 20' },
  'ch06-m2': { gradeId: 'g4', operation: 'multiply', topic: 'Reference 50' },
  'ch08-m2': { gradeId: 'g4', operation: 'multiply', topic: 'Big ×11' },
  'ch08-m3': { gradeId: 'g4', operation: 'multiply', topic: 'Multiples of 11' },
  'bonus-m3': { gradeId: 'g4', operation: 'multiply', topic: 'Quick Estimating' },

  'ch02-m3': { gradeId: 'g5', operation: 'multiply', topic: 'Double Circles' },
  'ch03-m3': { gradeId: 'g5', operation: 'multiply', topic: 'Eighties Double Circles' },
  'ch05-m2': { gradeId: 'g5', operation: 'multiply', topic: 'Casting Out 9s' },
  'ch06-m3': { gradeId: 'g5', operation: 'multiply', topic: 'Giant References' },
  'ch07-m3': { gradeId: 'g5', operation: 'multiply', topic: 'Any Reference Lab' },
  'ch09-m1': { gradeId: 'g5', operation: 'multiply', topic: 'Decimals' },
  'ch09-m2': { gradeId: 'g5', operation: 'multiply', topic: 'Decimal Alignment' },
  'ch10-m1': { gradeId: 'g5', operation: 'multiply', topic: 'Two References' },
  'ch10-m2': { gradeId: 'g5', operation: 'multiply', topic: 'Fast ×9' },
  'ch19-m2': { gradeId: 'g5', operation: 'multiply', topic: 'Criss-Cross' },

  'ch10-m3': { gradeId: 'g6', operation: 'multiply', topic: 'Fraction & Decimal Refs' },
  'ch17-m2': { gradeId: 'g6', operation: 'multiply', topic: 'Speed Checks' },
  'ch19-m3': { gradeId: 'g6', operation: 'multiply', topic: 'Negative Digits' },
  'bonus-m2': { gradeId: 'g6', operation: 'multiply', topic: 'Percentages' },
  'ch20-m1': { gradeId: 'g6', operation: 'multiply', topic: 'Strategy Arena' },
  'bonus-m5': { gradeId: 'g6', operation: 'multiply', topic: 'Speed Sprint' },

  // Add
  'ch11-m1': { gradeId: 'g1-2', operation: 'add', topic: 'Round & Adjust' },
  'ch11-m2': { gradeId: 'g1-2', operation: 'add', topic: 'Making Tens' },
  'ch18-m1': { gradeId: 'g4', operation: 'add', topic: 'Butterfly Fractions' },
  'ch18-m2': { gradeId: 'g4', operation: 'add', topic: 'Unit Fractions' },
  'ch18-m5': { gradeId: 'g4', operation: 'add', topic: 'Uneven Fractions' },
  'ch11-m3': { gradeId: 'g5', operation: 'add', topic: 'Addition Checks' },

  // Subtract
  'ch12-m1': { gradeId: 'g1-2', operation: 'subtract', topic: 'Bounce-Back Rounding' },
  'ch12-m2': { gradeId: 'g1-2', operation: 'subtract', topic: 'Bridge 10 & 100' },
  'ch12-m3': { gradeId: 'g4', operation: 'subtract', topic: 'Subtract from 10' },
  'ch12-m4': { gradeId: 'g4', operation: 'subtract', topic: 'All from 9, Last 10' },
  'ch18-m3': { gradeId: 'g4', operation: 'subtract', topic: 'Butterfly Fractions' },
  'ch18-m6': { gradeId: 'g4', operation: 'subtract', topic: 'Uneven Fractions' },
  'ch12-m5': { gradeId: 'g5', operation: 'subtract', topic: 'Subtraction Checks' },

  // Divide
  'ch06-m4': { gradeId: 'g1-2', operation: 'divide', topic: 'Halving & Doubling' },
  'ch13-m1': { gradeId: 'g3', operation: 'divide', topic: 'One-Line Division' },
  'ch13-m2': { gradeId: 'g3', operation: 'divide', topic: 'Circle Division' },
  'ch13-m3': { gradeId: 'g3', operation: 'divide', topic: '÷9 Flash Trick' },
  'ch14-m1': { gradeId: 'g4', operation: 'divide', topic: 'Factor Ladders' },
  'ch14-m2': { gradeId: 'g5', operation: 'divide', topic: 'True Remainders' },
  'ch14-m3': { gradeId: 'g5', operation: 'divide', topic: 'Decimal Division' },
  'ch18-m4': { gradeId: 'g5', operation: 'divide', topic: 'Fraction Flip & Divide' },
  'bonus-m1': { gradeId: 'g5', operation: 'divide', topic: 'Divisibility X-Ray' },
  'ch15-m1': { gradeId: 'g6', operation: 'divide', topic: 'Helper Long Division' },
  'ch16-m1': { gradeId: 'g6', operation: 'divide', topic: 'Direct Division (Down)' },
  'ch16-m2': { gradeId: 'g6', operation: 'divide', topic: 'Direct Division (Up)' },
  'ch17-m1': { gradeId: 'g6', operation: 'divide', topic: 'Division Checks' }
};

function scrubBookRefs(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/Do the book[’']s mental-math challenge:/gi, 'Try this mental-math challenge:')
    .replace(/the book[’']s ×5 trick/gi, 'the secret ×5 trick')
    .replace(/in the book/gi, 'in math')
    .replace(/Bill Handley[’']s classic Speed Practice Sheets!/gi, 'our classic Speed Math Sprint Drills!')
    .replace(/straight from Appendix K Practice Sheets 1–7/gi, 'packed with mixed speed drills')
    .replace(/Practice Sheet 7 style:/gi, 'Speed Sprint combo:')
    .replace(/PRACTICE SHEETS 1–7 SPEED DRILL/gi, 'SPEED SPRINT DRILL CHALLENGE')
    .replace(/Practice Sheet Champion/gi, 'Speed Sprint Champion')
    .replace(/Practice Sheet speed drill/gi, 'Speed Sprint drill')
    .replace(/^Sheet\s+\d+:\s*/i, 'Sprint: ')
    .replace(/Speed Sheet Combo:/gi, 'Speed Sprint Combo:');
}

function deepScrub(obj) {
  if (typeof obj === 'string') return scrubBookRefs(obj);
  if (Array.isArray(obj)) return obj.map(deepScrub);
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = deepScrub(v);
    }
    return out;
  }
  return obj;
}

const rawChapters = [
  ...part1Chapters,
  ...part2Chapters,
  ...part3Chapters,
  ...part4Chapters
];

// Clean old data directory completely so zero chXX/bonus folders remain
if (fs.existsSync(outBase)) {
  fs.rmSync(outBase, { recursive: true, force: true });
}
fs.mkdirSync(outBase, { recursive: true });

const gradeMap = Object.fromEntries(GRADES.map((g) => [g.id, g]));
const opMap = Object.fromEntries(OPERATIONS.map((o) => [o.id, o]));

const allMethodSummaries = [];
let exampleCount = 0;
let exerciseCount = 0;

for (const ch of rawChapters) {
  for (const rawMethod of ch.methods) {
    const cls = METHOD_CLASSIFICATION[rawMethod.id];
    if (!cls) {
      throw new Error(`Missing Grade/Operation classification for method id "${rawMethod.id}"`);
    }

    const gradeObj = gradeMap[cls.gradeId];
    const opObj = opMap[cls.operation];
    const m = deepScrub(rawMethod);

    const opDir = path.join(outBase, cls.operation);
    fs.mkdirSync(opDir, { recursive: true });

    const cleanSlug = m.slug.replace(/^m\d+-/, '');
    const fileName = `${cls.gradeId}-${cleanSlug}.json`;
    const relPath = `data/${cls.operation}/${fileName}`;
    const fullPath = path.join(opDir, fileName);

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

    // Ensure every reference-circles example has explicit 5-step walkthrough including Multiply by Reference Number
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
      gradeId: cls.gradeId,
      gradeLabel: gradeObj.label,
      operation: cls.operation,
      operationLabel: opObj.label,
      topic: cls.topic,
      methodName: m.methodName,
      subtitle: m.subtitle,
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

    exampleCount += normalizedExamples.length;
    exerciseCount += normalizedTY.length;

    allMethodSummaries.push({
      id: m.id,
      gradeId: cls.gradeId,
      gradeLabel: gradeObj.label,
      operation: cls.operation,
      operationLabel: opObj.label,
      topic: cls.topic,
      methodName: m.methodName,
      subtitle: m.subtitle,
      difficulty: m.difficulty,
      badge: m.badge,
      visualEngine: m.visualEngine,
      jsonPath: relPath,
      exampleCount: normalizedExamples.length,
      exerciseCount: normalizedTY.length
    });
  }
}

// Sort methods cleanly by Grade order, then Operation order, then difficulty
const gradeOrder = Object.fromEntries(GRADES.map((g, i) => [g.id, i]));
const opOrder = Object.fromEntries(OPERATIONS.map((o, i) => [o.id, i]));
allMethodSummaries.sort((a, b) => {
  if (gradeOrder[a.gradeId] !== gradeOrder[b.gradeId]) {
    return gradeOrder[a.gradeId] - gradeOrder[b.gradeId];
  }
  if (opOrder[a.operation] !== opOrder[b.operation]) {
    return opOrder[a.operation] - opOrder[b.operation];
  }
  return a.difficulty - b.difficulty;
});

const curriculum = {
  title: 'Speed Math Adventure',
  totalGrades: GRADES.length,
  totalOperations: OPERATIONS.length,
  totalMethods: allMethodSummaries.length,
  totalExamples: exampleCount,
  totalExercises: exerciseCount,
  grades: GRADES,
  operations: OPERATIONS,
  methods: allMethodSummaries
};

fs.writeFileSync(
  path.join(outBase, 'curriculum.json'),
  JSON.stringify(curriculum, null, 2) + '\n',
  'utf8'
);

console.log(
  `Generated ${GRADES.length} grades × ${OPERATIONS.length} operations: ${allMethodSummaries.length} method JSON files, ${exampleCount} worked examples, and ${exerciseCount} Test Yourself exercises (0 book/chapter references).`
);
