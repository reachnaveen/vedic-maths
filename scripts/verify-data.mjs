import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const curriculumPath = path.join(publicDir, 'data', 'curriculum.json');

const curriculum = JSON.parse(fs.readFileSync(curriculumPath, 'utf8'));

let errors = [];
let checkedProblems = 0;

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

function verifySimpleExpression(expr, answerStr) {
  const cleanQ = expr
    .replace(/\(.*?\)/g, '')
    .replace(/^Sprint:\s*/i, '')
    .replace(/^Bonus Sprint:\s*/i, '')
    .replace(/,/g, '')
    .trim();

  if (/^(check|find|is |which |what |calculator |estimate |choose )/i.test(cleanQ)) {
    return null;
  }

  const sqMatch = cleanQ.match(/^(\d+)²$/);
  if (sqMatch) {
    const n = Number(sqMatch[1]);
    const expected = String(n * n);
    const actual = String(answerStr).replace(/,/g, '').trim();
    return expected === actual ? true : `Expected ${expected}, got ${actual}`;
  }

  const pctMatch = cleanQ.match(/^(\d+(?:\.\d+)?)%\s+of\s+\$?(\d+(?:\.\d+)?)$/i);
  if (pctMatch) {
    const expected = Number(((Number(pctMatch[1]) / 100) * Number(pctMatch[2])).toFixed(6));
    const actual = Number(String(answerStr).replace(/[$,]/g, '').trim());
    return Math.abs(expected - actual) < 1e-4 ? true : `Expected ${expected}, got ${actual}`;
  }

  const fracMatch = cleanQ.match(/^(\d+)\/(\d+)\s*([+\-×÷])\s*(\d+)\/(\d+)$/);
  if (fracMatch) {
    const [, n1s, d1s, op, n2s, d2s] = fracMatch;
    const n1 = Number(n1s), d1 = Number(d1s), n2 = Number(n2s), d2 = Number(d2s);
    let num, den;
    if (op === '+') { num = n1 * d2 + n2 * d1; den = d1 * d2; }
    else if (op === '-') { num = n1 * d2 - n2 * d1; den = d1 * d2; }
    else if (op === '×') { num = n1 * n2; den = d1 * d2; }
    else if (op === '÷') { num = n1 * d2; den = d1 * n2; }
    const g = gcd(num, den);
    num /= g; den /= g;
    const expected = den === 1 ? String(num) : `${num}/${den}`;
    const actual = String(answerStr).split(' ')[0].trim();
    return expected === actual ? true : `Expected ${expected}, got ${actual}`;
  }

  const binMatch = cleanQ.match(/^(\d+(?:\.\d+)?)\s*([×+\-÷])\s*(\d+(?:\.\d+)?)$/);
  if (binMatch) {
    const a = Number(binMatch[1]);
    const op = binMatch[2];
    const b = Number(binMatch[3]);
    const ansClean = String(answerStr).replace(/,/g, '').trim();

    if (op === '÷') {
      const remMatch = ansClean.match(/^(\d+)\s*r\s*(\d+)$/i);
      if (remMatch) {
        const q = Number(remMatch[1]);
        const r = Number(remMatch[2]);
        const ok = q * b + r === a && r < b;
        return ok ? true : `${q}*${b}+${r} !== ${a}`;
      }
      const expected = a / b;
      const actual = Number(ansClean);
      const ok = !Number.isNaN(actual) && Math.abs(expected - actual) < 0.06;
      return ok ? true : `Expected ~${expected.toFixed(4)}, got ${ansClean}`;
    }

    let expected;
    if (op === '×') expected = a * b;
    if (op === '+') expected = a + b;
    if (op === '-') expected = a - b;
    const actual = Number(ansClean);
    const ok = !Number.isNaN(actual) && Math.abs(expected - actual) < 1e-6;
    return ok ? true : `Expected ${expected}, got ${ansClean}`;
  }

  const add3Match = cleanQ.match(/^(\d+)\s*\+\s*(\d+)\s*\+\s*(\d+)$/);
  if (add3Match) {
    const expected = Number(add3Match[1]) + Number(add3Match[2]) + Number(add3Match[3]);
    const actual = Number(String(answerStr).replace(/,/g, '').trim());
    return expected === actual ? true : `Expected ${expected}, got ${actual}`;
  }

  return null;
}

const forbiddenRegex = /\b(bill handley|chapter\s+\d+|appendix\s+[a-z]|book['’]s|pp\.\s*\d+)\b/i;

const curriculumRaw = fs.readFileSync(curriculumPath, 'utf8');
if (forbiddenRegex.test(curriculumRaw)) {
  errors.push('curriculum.json still contains a book/chapter reference!');
}

for (const mMeta of curriculum.methods) {
  const filePath = path.join(publicDir, mMeta.jsonPath);
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing JSON file: ${mMeta.jsonPath}`);
    continue;
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  if (forbiddenRegex.test(raw)) {
    errors.push(`${mMeta.jsonPath} still contains a book/chapter reference!`);
  }
  const data = JSON.parse(raw);

  if (!data.gradeId || !data.operation) errors.push(`${mMeta.id}: missing gradeId or operation`);
  if (!data.steps?.length) errors.push(`${mMeta.id}: missing steps`);
  if (!data.examples?.length) errors.push(`${mMeta.id}: missing examples`);
  if (!data.testYourself?.length) errors.push(`${mMeta.id}: missing testYourself`);

  for (const ex of data.examples) {
    if (!ex.dragChallenge?.slots?.length || !ex.dragChallenge?.tiles?.length) {
      errors.push(`${mMeta.id}/${ex.id}: missing dragChallenge slots/tiles`);
    }
    if (ex.dragChallenge) {
      const pool = [...ex.dragChallenge.tiles];
      for (const s of ex.dragChallenge.slots) {
        const idx = pool.indexOf(s.expected);
        if (idx === -1) {
          errors.push(`${mMeta.id}/${ex.id}: slot "${s.id}" expected "${s.expected}" missing from tiles`);
        } else {
          pool.splice(idx, 1);
        }
      }
    }
    const res = verifySimpleExpression(ex.problem, ex.answer);
    if (res !== null) {
      checkedProblems++;
      if (res !== true) errors.push(`${mMeta.id}/${ex.id} (${ex.problem}): ${res}`);
    }
  }

  for (const ty of data.testYourself) {
    const res = verifySimpleExpression(ty.question, ty.answer);
    if (res !== null) {
      checkedProblems++;
      if (res !== true) errors.push(`${mMeta.id}/${ty.id} (${ty.question}): ${res}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`FAILED with ${errors.length} errors:\n` + errors.join('\n'));
  process.exit(1);
}

console.log(
  `ALL CHECKS PASSED! Verified ${curriculum.totalMethods} method JSON files across ${curriculum.totalGrades} grades & ${curriculum.totalOperations} operations (${checkedProblems} calculations, 0 book/chapter refs).`
);
