// Generates interactive micro-steps for Step-by-Step Practice across ALL 58 methods & 309 exercises!

function norm(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/\s+/g, ' ');
}

function makeAccepted(primary, extras = []) {
  const set = new Set();
  const add = (v) => {
    const str = String(v).trim();
    if (!str) return;
    set.add(norm(str));
    set.add(norm(str.replace(/,/g, '')));
  };
  add(primary);
  extras.forEach(add);
  return Array.from(set);
}

function pickReferenceNumber(method, questionText, a, b) {
  // Check if question explicitly specifies a reference (e.g. "try Reference 11!")
  const explicit = questionText.match(/Reference\s+(\d+)/i);
  if (explicit) return Number(explicit[1]);

  switch (method.id) {
    case 'ch01-m1':
    case 'ch02-m1':
    case 'ch03-m1':
      return 10;
    case 'ch01-m2':
    case 'ch02-m2':
    case 'ch02-m3':
    case 'ch03-m2':
    case 'ch03-m3':
      return 100;
    case 'ch04-m1':
      return Math.max(a, b) <= 25 ? 10 : 100;
    case 'ch06-m1':
      return 20;
    case 'ch06-m2':
      return 50;
    case 'ch06-m3': {
      const avg = (a + b) / 2;
      if (avg > 700) return 1000;
      if (avg > 350) return 500;
      return 200;
    }
    case 'ch07-m1':
      return 5;
    default: {
      const avg = (a + b) / 2;
      if (avg <= 16) return 10;
      if (avg <= 35) return 20;
      if (avg <= 70) return 50;
      if (avg <= 150) return 100;
      if (avg <= 350) return 200;
      if (avg <= 700) return 500;
      return 1000;
    }
  }
}

export function buildGuidedSteps(method, q) {
  const cleanQ = q.question
    .replace(/\(.*?\)/g, '')
    .replace(/^Sheet\s+\d+:\s*/i, '')
    .replace(/^Bonus Sprint:\s*/i, '')
    .replace(/,/g, '')
    .trim();

  // 1. REFERENCE CIRCLES (Ch 1, 2, 3, 4, 6.1–6.3, 7.1, 7.3)
  if (method.visualEngine === 'reference-circles') {
    const m = cleanQ.match(/^(\d+)\s*×\s*(\d+)$/);
    if (m) {
      const a = Number(m[1]);
      const b = Number(m[2]);
      const ref = pickReferenceNumber(method, q.question, a, b);
      const diffA = a - ref;
      const diffB = b - ref;
      const cross = a + diffB;
      const subtotal = cross * ref;
      const circleProd = diffA * diffB;
      const finalAns = a * b;

      const signDiff = (d) => (d >= 0 ? `+${d}` : `${d}`);

      return {
        type: 'reference-circles',
        meta: { a, b, ref, diffA, diffB, cross, subtotal, circleProd, finalAns },
        steps: [
          {
            id: 'diffA',
            title: `Circle for ${a}`,
            prompt: `Using Reference (${ref}), how far is ${a} from ${ref}?`,
            hint: diffA < 0 ? `${a} is below ${ref}: ${a} − ${ref} = ${diffA}` : `${a} is above ${ref}: ${a} − ${ref} = +${diffA}`,
            displayAnswer: signDiff(diffA),
            accepted: makeAccepted(signDiff(diffA), [String(diffA), String(Math.abs(diffA))])
          },
          {
            id: 'diffB',
            title: `Circle for ${b}`,
            prompt: `Using Reference (${ref}), how far is ${b} from ${ref}?`,
            hint: diffB < 0 ? `${b} is below ${ref}: ${b} − ${ref} = ${diffB}` : `${b} is above ${ref}: ${b} − ${ref} = +${diffB}`,
            displayAnswer: signDiff(diffB),
            accepted: makeAccepted(signDiff(diffB), [String(diffB), String(Math.abs(diffB))])
          },
          {
            id: 'cross',
            title: 'Combine Crossways',
            prompt:
              diffB >= 0
                ? `Add diagonally: ${a} + ${diffB} = ?`
                : `Subtract diagonally: ${a} − ${Math.abs(diffB)} = ?`,
            hint: `Either diagonal gives the same number: ${cross}!`,
            displayAnswer: String(cross),
            accepted: makeAccepted(cross)
          },
          {
            id: 'subtotal',
            title: `Multiply by Reference (${ref})`,
            prompt: `Multiply your crossways number by Reference (${ref}): ${cross} × ${ref} = ?`,
            hint:
              ref === 10
                ? `Just put a 0 on the end of ${cross}!`
                : ref === 100
                  ? `Attach two zeros to ${cross}!`
                  : ref === 50
                    ? `Multiply ${cross} × 100, then cut in half!`
                    : ref === 20
                      ? `Double ${cross}, then put a 0 on the end!`
                      : `${cross} × ${ref} = ${subtotal.toLocaleString()}`,
            displayAnswer: String(subtotal),
            accepted: makeAccepted(subtotal)
          },
          {
            id: 'circleProd',
            title: 'Multiply the Two Circles',
            prompt: `Multiply the two circle numbers: ${Math.abs(diffA)} × ${Math.abs(diffB)} = ?`,
            hint:
              circleProd < 0
                ? `Opposite signs (+ and −), so we will SUBTRACT ${Math.abs(circleProd)}!`
                : `Same signs, so we will ADD ${circleProd}!`,
            displayAnswer: circleProd < 0 ? `${circleProd}` : String(circleProd),
            accepted: makeAccepted(String(Math.abs(circleProd)), [String(circleProd), `+${Math.abs(circleProd)}`])
          },
          {
            id: 'final',
            title: 'Combine for Final Answer!',
            prompt:
              circleProd >= 0
                ? `Add them together: ${subtotal.toLocaleString()} + ${circleProd} = ?`
                : `Subtract the circle product: ${subtotal.toLocaleString()} − ${Math.abs(circleProd)} = ?`,
            hint: `Final answer is ${finalAns.toLocaleString()}!`,
            displayAnswer: String(finalAns),
            accepted: makeAccepted(finalAns, q.acceptedAnswers || [])
          }
        ]
      };
    }
  }

  // 2. MULTIPLY BY 11 (2-digit)
  if (method.id === 'ch08-m1') {
    const m = cleanQ.match(/^(\d)(\d)\s*×\s*11$/);
    if (m) {
      const d1 = Number(m[1]);
      const d2 = Number(m[2]);
      const sum = d1 + d2;
      const ans = Number(m[1] + m[2]) * 11;
      return {
        type: 'generic',
        steps: [
          {
            id: 'mid',
            title: 'Add the Two Digits',
            prompt: `Split ${d1} and ${d2} apart! What is ${d1} + ${d2}?`,
            hint: `Add the two digits to find what goes in the middle: ${d1} + ${d2} = ${sum}.`,
            displayAnswer: String(sum),
            accepted: makeAccepted(sum)
          },
          {
            id: 'final',
            title: 'Put It Together!',
            prompt:
              sum < 10
                ? `Drop ${sum} right between ${d1} and ${d2}: what is ${d1}${d2} × 11?`
                : `Put ${sum % 10} in the middle and carry 1 to ${d1}: what is ${d1}${d2} × 11?`,
            hint: `Answer: ${ans}`,
            displayAnswer: String(ans),
            accepted: makeAccepted(ans, q.acceptedAnswers || [])
          }
        ]
      };
    }
  }

  // 3. MULTIPLES OF 11 (22, 33, 44)
  if (method.id === 'ch08-m3') {
    const m = cleanQ.match(/^(\d+)\s*×\s*(\d)\2$/);
    if (m) {
      const a = Number(m[1]);
      const k = Number(m[2]);
      const mid = a * k;
      const ans = mid * 11;
      return {
        type: 'generic',
        steps: [
          {
            id: 'single',
            title: `Step 1: Multiply by ${k}`,
            prompt: `Split ${k}${k} into ${k} × 11. First, what is ${a} × ${k}?`,
            hint: `${a} × ${k} = ${mid}`,
            displayAnswer: String(mid),
            accepted: makeAccepted(mid)
          },
          {
            id: 'final',
            title: 'Step 2: Now Multiply by 11!',
            prompt: `Use the ×11 trick on ${mid}: what is ${mid} × 11?`,
            hint: `Split and add the digits of ${mid}!`,
            displayAnswer: String(ans),
            accepted: makeAccepted(ans, q.acceptedAnswers || [])
          }
        ]
      };
    }
  }

  // 4. DECIMALS (Ch 9.1)
  if (method.id === 'ch09-m1') {
    const m = cleanQ.match(/^(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)$/);
    if (m) {
      const sA = m[1], sB = m[2];
      const decA = sA.includes('.') ? sA.split('.')[1].length : 0;
      const decB = sB.includes('.') ? sB.split('.')[1].length : 0;
      const wA = Number(sA.replace('.', ''));
      const wB = Number(sB.replace('.', ''));
      const wProd = wA * wB;
      const totalHops = decA + decB;
      return {
        type: 'generic',
        steps: [
          {
            id: 'whole',
            title: 'Hide Dots & Multiply Whole Numbers',
            prompt: `Ignore the decimal points: what is ${wA} × ${wB}?`,
            hint: q.hint,
            displayAnswer: String(wProd),
            accepted: makeAccepted(wProd)
          },
          {
            id: 'hops',
            title: 'Count Total Decimal Hops',
            prompt: `How many digits are after the decimal points in BOTH ${sA} and ${sB} combined?`,
            hint: `${decA} in ${sA} + ${decB} in ${sB} = ${totalHops}`,
            displayAnswer: String(totalHops),
            accepted: makeAccepted(totalHops)
          },
          {
            id: 'final',
            title: 'Hop the Decimal Point Left!',
            prompt: `Hop the dot ${totalHops} ${totalHops === 1 ? 'place' : 'places'} left in ${wProd}: what is ${sA} × ${sB}?`,
            hint: `Final answer: ${q.answer}`,
            displayAnswer: String(q.answer),
            accepted: makeAccepted(q.answer, q.acceptedAnswers || [])
          }
        ]
      };
    }
  }

  // 5. ALL FROM 9, LAST FROM 10 (Ch 12.4)
  if (method.id === 'ch12-m4') {
    const m = cleanQ.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) {
      const top = Number(m[1]);
      const botStr = m[2];
      const finalAns = top - Number(botStr);
      if (top === 1000 || top === 10000) {
        const digits = botStr.split('').map(Number);
        const steps = digits.map((d, idx) => {
          const isLast = idx === digits.length - 1;
          const target = isLast ? 10 : 9;
          const val = target - d;
          return {
            id: `d-${idx}`,
            title: isLast ? `Last Digit from 10` : `Digit #${idx + 1} from 9`,
            prompt: isLast ? `LAST from 10: what is 10 − ${d}?` : `All from 9: what is 9 − ${d}?`,
            hint: `${target} − ${d} = ${val}`,
            displayAnswer: String(val),
            accepted: makeAccepted(val)
          };
        });
        steps.push({
          id: 'final',
          title: 'Read Straight Across!',
          prompt: `Put all those digits together: what is ${top.toLocaleString()} − ${Number(botStr).toLocaleString()}?`,
          hint: `Answer: ${finalAns.toLocaleString()}`,
          displayAnswer: String(finalAns),
          accepted: makeAccepted(finalAns, q.acceptedAnswers || [])
        });
        return { type: 'generic', steps };
      }
    }
  }

  // 6. BUTTERFLY & UNIT FRACTIONS
  if (method.visualEngine === 'fraction-butterfly') {
    const m = cleanQ.match(/^(\d+)\/(\d+)\s*([+\-÷])\s*(\d+)\/(\d+)$/);
    if (m) {
      const n1 = Number(m[1]), d1 = Number(m[2]), op = m[3], n2 = Number(m[4]), d2 = Number(m[5]);
      // Dedicated super-clear Unit Fraction Shortcut (1/a + 1/b)
      if (method.id === 'ch18-m2' && n1 === 1 && n2 === 1 && op === '+') {
        const newTop = d1 + d2;
        const newBot = d1 * d2;
        return {
          type: 'generic',
          steps: [
            {
              id: 'top',
              title: 'Top = ADD the Two Bottoms',
              prompt: `Both tops are 1! Add the two bottoms (${d1} and ${d2}): ${d1} + ${d2} = ?`,
              hint: `${d1} + ${d2} = ${newTop} (that is your new top!)`,
              displayAnswer: String(newTop),
              accepted: makeAccepted(newTop)
            },
            {
              id: 'bot',
              title: 'Bottom = MULTIPLY the Two Bottoms',
              prompt: `Now multiply the two bottoms: ${d1} × ${d2} = ?`,
              hint: `${d1} × ${d2} = ${newBot} (that is your new bottom!)`,
              displayAnswer: String(newBot),
              accepted: makeAccepted(newBot)
            },
            {
              id: 'final',
              title: 'Put Top Over Bottom!',
              prompt: `Write the final fraction (${newTop} over ${newBot}) for 1/${d1} + 1/${d2}:`,
              hint: `${newTop}/${newBot}`,
              displayAnswer: String(q.answer),
              accepted: makeAccepted(q.answer, [`${newTop}/${newBot}`, ...(q.acceptedAnswers || [])])
            }
          ]
        };
      }
      if (op === '+' || op === '-') {
        const wL = n1 * d2;
        const wR = n2 * d1;
        const newTop = op === '+' ? wL + wR : wL - wR;
        const newBot = d1 * d2;
        return {
          type: 'generic',
          steps: [
            {
              id: 'wL',
              title: 'Left Butterfly Wing (↗)',
              prompt: `Multiply top-left × bottom-right: ${n1} × ${d2} = ?`,
              hint: `${n1} × ${d2} = ${wL}`,
              displayAnswer: String(wL),
              accepted: makeAccepted(wL)
            },
            {
              id: 'wR',
              title: 'Right Butterfly Wing (↖)',
              prompt: `Multiply top-right × bottom-left: ${n2} × ${d1} = ?`,
              hint: `${n2} × ${d1} = ${wR}`,
              displayAnswer: String(wR),
              accepted: makeAccepted(wR)
            },
            {
              id: 'top',
              title: op === '+' ? 'Add the Wings (New Top)' : 'Subtract the Wings (New Top)',
              prompt: `What is ${wL} ${op === '+' ? '+' : '−'} ${wR}?`,
              hint: `That is your new numerator: ${newTop}`,
              displayAnswer: String(newTop),
              accepted: makeAccepted(newTop)
            },
            {
              id: 'bot',
              title: 'Multiply Bottoms (New Bottom)',
              prompt: `Multiply the denominators: ${d1} × ${d2} = ?`,
              hint: `${d1} × ${d2} = ${newBot}`,
              displayAnswer: String(newBot),
              accepted: makeAccepted(newBot)
            },
            {
              id: 'final',
              title: 'Write Final Fraction!',
              prompt: `Write the final (simplified) fraction for ${n1}/${d1} ${op} ${n2}/${d2}:`,
              hint: q.hint,
              displayAnswer: String(q.answer),
              accepted: makeAccepted(q.answer, [`${newTop}/${newBot}`, ...(q.acceptedAnswers || [])])
            }
          ]
        };
      } else if (op === '÷') {
        return {
          type: 'generic',
          steps: [
            {
              id: 'flip',
              title: 'Flip the Second Fraction!',
              prompt: `Flip ${n2}/${d2} upside down (like a somersault!):`,
              hint: `Swap top and bottom → ${d2}/${n2}`,
              displayAnswer: `${d2}/${n2}`,
              accepted: makeAccepted(`${d2}/${n2}`, n2 === 1 ? [String(d2)] : [])
            },
            {
              id: 'final',
              title: 'Multiply Straight Across!',
              prompt: `Now multiply ${n1}/${d1} × ${d2}/${n2} and simplify:`,
              hint: q.hint,
              displayAnswer: String(q.answer),
              accepted: makeAccepted(q.answer, q.acceptedAnswers || [])
            }
          ]
        };
      }
    }
  }

  // 7. SQUARING NUMBERS ENDING IN 5 (Bonus App. J)
  if (method.id === 'bonus-m4') {
    const m = cleanQ.match(/^(\d+)5²$/);
    if (m) {
      const front = Number(m[1]);
      const next = front + 1;
      const frontProd = front * next;
      const ans = `${frontProd}25`;
      return {
        type: 'generic',
        steps: [
          {
            id: 'front',
            title: 'Multiply Front × Next Number Up',
            prompt: `Split ${front} | 5. Multiply ${front} × ${next} = ?`,
            hint: `${front} × ${next} = ${frontProd}`,
            displayAnswer: String(frontProd),
            accepted: makeAccepted(frontProd)
          },
          {
            id: 'tail',
            title: 'What Does It Always End In?',
            prompt: `5 × 5 always puts which two digits on the end?`,
            hint: `5 × 5 = 25!`,
            displayAnswer: '25',
            accepted: makeAccepted('25')
          },
          {
            id: 'final',
            title: 'Combine Both Parts!',
            prompt: `Stick ${frontProd} and 25 together: what is ${front}5²?`,
            hint: `${frontProd}25!`,
            displayAnswer: ans,
            accepted: makeAccepted(ans, q.acceptedAnswers || [])
          }
        ]
      };
    }
  }

  // 8. MULTIPLY BY 5 (Ch 7.2)
  if (method.id === 'ch07-m2') {
    const m = cleanQ.match(/^(\d+)\s*×\s*5$/);
    if (m) {
      const n = Number(m[1]);
      return {
        type: 'generic',
        steps: [
          {
            id: 'times10',
            title: 'Multiply by 10 First',
            prompt: `Put a zero on the end: ${n} × 10 = ?`,
            hint: `${n} × 10 = ${n * 10}`,
            displayAnswer: String(n * 10),
            accepted: makeAccepted(n * 10)
          },
          {
            id: 'final',
            title: 'Now Cut in Half!',
            prompt: `Divide by 2: ${n * 10} ÷ 2 = ?`,
            hint: `Half of ${n * 10} is ${n * 5}!`,
            displayAnswer: String(n * 5),
            accepted: makeAccepted(n * 5, q.acceptedAnswers || [])
          }
        ]
      };
    }
  }

  // 9. DIVISION BY 9 SHORTCUT (Ch 13.3)
  if (method.id === 'ch13-m3') {
    const m = cleanQ.match(/^(\d)(\d)\s*÷\s*9$/);
    if (m) {
      const t = Number(m[1]);
      const o = Number(m[2]);
      const digitSum = t + o;
      return {
        type: 'generic',
        steps: [
          {
            id: 'first',
            title: 'Grab the First Digit',
            prompt: `What is the first (tens) digit of ${t}${o}?`,
            hint: `The first digit gives your starting quotient: ${t}!`,
            displayAnswer: String(t),
            accepted: makeAccepted(t)
          },
          {
            id: 'sum',
            title: 'Add the Two Digits',
            prompt: `Add the digits for the starting remainder: ${t} + ${o} = ?`,
            hint: `${t} + ${o} = ${digitSum}${digitSum >= 9 ? ' (bigger than 9, so we will bump up!)' : '!'}`,
            displayAnswer: String(digitSum),
            accepted: makeAccepted(digitSum)
          },
          {
            id: 'final',
            title: 'Final Quotient & Remainder!',
            prompt:
              digitSum >= 9
                ? `Since ${digitSum} ≥ 9, bump ${t} up by 1 and subtract 9 from ${digitSum} (format like "8 r3"):`
                : `Write your final answer (format like "${t} r${digitSum}"):`,
            hint: q.hint,
            displayAnswer: String(q.answer),
            accepted: makeAccepted(q.answer, q.acceptedAnswers || [])
          }
        ]
      };
    }
  }

  // 10. UNIVERSAL SMART PARSER FROM solutionSteps (covers every remaining method cleanly!)
  const parsedSteps = [];
  const solSteps = q.solutionSteps || [];
  solSteps.forEach((line, idx) => {
    // Only extract intermediate equations (skip the final line if it just repeats the answer)
    if (idx === solSteps.length - 1 && solSteps.length > 1) return;
    const eqMatch = line.match(/^([^=→]+)=\s*([−\-]?[\d,./]+(?:\s*r\s*\d+)?)/);
    if (eqMatch) {
      const lhs = eqMatch[1].trim();
      const rhs = eqMatch[2].trim();
      if (norm(rhs) !== norm(q.answer) && lhs.length <= 42) {
        parsedSteps.push({
          id: `sol-${idx}`,
          title: `Step ${parsedSteps.length + 1}`,
          prompt: `Calculate: ${lhs} = ?`,
          hint: line,
          displayAnswer: rhs,
          accepted: makeAccepted(rhs)
        });
      }
    }
  });

  parsedSteps.push({
    id: 'final',
    title: parsedSteps.length > 0 ? 'Final Answer!' : 'Solve with the Trick!',
    prompt: `Now finish the problem: ${q.question} = ?`,
    hint: q.hint,
    displayAnswer: String(q.answer),
    accepted: makeAccepted(q.answer, q.acceptedAnswers || [])
  });

  return { type: 'generic', steps: parsedSteps };
}
