// Chapters 16 to 20 + Bonus Appendices (Divisibility, Percentages, Estimating, Squaring Ending in 5, Practice Sheets)
export const part4Chapters = [
  {
    chapterId: 'ch16',
    chapterNumber: 16,
    chapterTitle: 'Direct Long Division',
    worldId: 'division-hero',
    color: 'from-purple-500 to-fuchsia-600',
    emoji: '⚡',
    summary: 'Do long division on ONE line by rounding the divisor down or up and adjusting as you go!',
    methods: [
      {
        id: 'ch16-m1',
        slug: 'm1-direct-long-division-round-down',
        methodNumber: '16.1',
        methodName: 'DIRECT LONG DIVISION (ROUNDING DOWN)',
        subtitle: 'Split 32 into 30 and 2 — divide by 30 and subtract (2 × quotient) at each step!',
        bookPage: 'pp. 157–162',
        difficulty: 3,
        badge: { icon: '🎯', name: 'Direct Divider' },
        visualEngine: 'division-stage',
        kidIntro: 'To divide by 32 directly on ONE line, think of 32 as 30 + 2! Divide by 3 (ignoring the 2), then subtract 2 times your answer digit!',
        steps: [
          { stepNumber: 1, title: 'Split Divisor (32 → 30 and 2)', description: 'Write 30 as your main divisor and put the 2 in a little "adjustment" pocket!', tip: 'Always divide by 3 (the tens digit) and carry the remainder!' },
          { stepNumber: 2, title: 'Divide & Bring Down', description: 'For 195 ÷ 32: divide 19 by 3 = 6 with remainder 1 → tuck 1 before 5 to make 15!', tip: 'Now adjust that 15 using your pocket digit 2!' },
          { stepNumber: 3, title: 'Subtract (Pocket × Quotient)', description: 'Multiply pocket 2 × quotient 6 = 12, and subtract from 15 → remainder 3!', tip: '195 ÷ 32 = 6 r3! (If the subtraction goes negative, just lower your quotient digit by 1!)' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '195 ÷ 32',
            answer: '6 r3',
            visual: {
              mode: 'direct-div',
              dividend: '195',
              divisor: 32,
              helper: '30 (+2 pocket)',
              quotient: '6',
              remainder: '3',
              steps: [
                { chunk: '19 ÷ 3', q: '6', r: '1', note: '3×6=18, carry 1 before 5 → 15' },
                { chunk: 'Adjust -2×6', q: '6', r: '3', note: '15 - (2 × 6) = 15 - 12 = 3!' }
              ]
            },
            walkthrough: [
              'Split 32 into 30 (main) and 2 (subtract pocket).',
              'Divide 19 by 3 = 6, remainder 1! Tuck 1 in front of 5 → 15.',
              'Subtract (pocket 2 × quotient 6 = 12) from 15: 15 - 12 = 3.',
              'Answer: 6 r3 — done in TWO tiny steps!'
            ],
            dragChallenge: {
              instruction: 'Use Direct Long Division (30 + 2) on 195 ÷ 32!',
              slots: [
                { id: 's0', label: '19 ÷ 3 (Quotient)', expected: '6', zoneHint: '3 × 6 = 18' },
                { id: 's1', label: 'Carried chunk', expected: '15', zoneHint: 'Remainder 1 + 5' },
                { id: 's2', label: 'Subtract (2 × 6)', expected: '12', zoneHint: 'Pocket × Q' },
                { id: 'rem', label: 'Final Remainder', expected: '3', zoneHint: '15 - 12' }
              ],
              tiles: ['6', '15', '12', '3', '5', '18'],
              celebration: 'Direct hit! 195 ÷ 32 = 6 r3!'
            }
          },
          {
            id: 'ex-2',
            problem: '240 ÷ 32',
            answer: '7 r16',
            visual: {
              mode: 'direct-div',
              dividend: '240',
              divisor: 32,
              helper: '30 (+2 pocket)',
              quotient: '7',
              remainder: '16',
              decimalAnswer: '7.5',
              steps: [
                { chunk: '24 ÷ 3 = 8?', q: '7', r: '3', note: '8 leaves 0 - 16 (too small!), drop to 7 r3 → 30' },
                { chunk: 'Adjust -2×7', q: '7', r: '16', note: '30 - (2 × 7) = 30 - 14 = 16! (7.5)' }
              ]
            },
            walkthrough: [
              'Try 240 ÷ 32 with 30 and pocket 2!',
              '24 ÷ 3 = 8 r0 gives 0 - 16 (negative!), so drop quotient to 7 with remainder 3 → 30.',
              'Subtract 2 × 7 = 14 from 30: 30 - 14 = 16.',
              'Answer: 7 r16 (which is 7 and 16/32 = 7.5)!'
            ],
            dragChallenge: {
              instruction: 'Adjust down from 8 to 7 to solve 240 ÷ 32!',
              slots: [
                { id: 's0', label: 'Adjusted Quotient', expected: '7', zoneHint: 'One less than 8' },
                { id: 's1', label: 'Carried chunk', expected: '30', zoneHint: '24 - 21 = 3 → 30' },
                { id: 's2', label: 'Subtract (2 × 7)', expected: '14', zoneHint: 'Pocket × Q' },
                { id: 'rem', label: 'Final Remainder', expected: '16', zoneHint: '30 - 14' }
              ],
              tiles: ['7', '30', '14', '16', '8', '12'],
              celebration: 'Awesome adjustment! 240 ÷ 32 = 7 r16 (7.5)!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '195 ÷ 32 (with remainder)', answer: '6 r3', acceptedAnswers: ['6 r3', '6r3'], hint: '19÷3=6 r1 → 15 - (2×6) = 3 → 6 r3.', solutionSteps: ['19 ÷ 3 = 6 r1 → 15.', '15 - (2 × 6) = 3 → 6 r3.'], targetSeconds: 12 },
          { id: 'ty-2', question: '430 ÷ 32 (round to 2 d.p.)', answer: '13.44', hint: '430÷32 = 13 r14 → 14/32 = 7/16 = 0.4375 → 13.44.', solutionSteps: ['43÷32 = 1 r11 → 110.', '110÷32 = 3 r14 → 13 r14.', '14/32 = 0.4375 → 13.44.'], targetSeconds: 18 },
          { id: 'ty-3', question: '224 ÷ 41 (round to 1 d.p.)', answer: '5.5', hint: 'Split 41 → 40 (+1 pocket): 22÷4=5 r2 → 24 - 5 = 19 → 5 r19 ≈ 5.46 → 5.5!', solutionSteps: ['22 ÷ 4 = 5 r2 → 24.', '24 - (1 × 5) = 19 → 5 r19.', '190 ÷ 41 ≈ 4.6 → 5.5.'], targetSeconds: 16 }
        ]
      },
      {
        id: 'ch16-m2',
        slug: 'm2-direct-long-division-round-up',
        methodNumber: '16.2',
        methodName: 'REVERSE DIRECT DIVISION (ROUNDING UPWARD)',
        subtitle: 'For 39 or 29, round UP to 40 or 30 and ADD (+1 × quotient) at each step!',
        bookPage: 'pp. 162–165',
        difficulty: 3,
        badge: { icon: '⬆️', name: 'Reverse Division Ace' },
        visualEngine: 'division-stage',
        kidIntro: 'For divisors ending in 8 or 9 (like 29 or 39), round UP to 30 or 40 — and instead of subtracting, you ADD the tiny adjustment!',
        steps: [
          { stepNumber: 1, title: 'Round UP (39 → 40 - 1)', description: 'Think of 39 as 40 with a "+1" bonus pocket!', tip: 'Because 40 is 1 too big, you ADD back (1 × quotient)!' },
          { stepNumber: 2, title: 'Divide by 4 (Tens Digit of 40)', description: 'For 319 ÷ 39: 31 ÷ 4 = 7 r3? Wait — try 8? Let’s check 7: 31 - 28 = 3 → 39 + 7 = 46 (has another 39!) → 8 r7!', tip: 'Adding is WAY easier than subtracting!' },
          { stepNumber: 3, title: 'Check Remainder < Divisor', description: 'If your remainder is ≥ 39, bump the quotient up by 1 and subtract 39!', tip: '319 ÷ 39 = 8 r7!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '231 ÷ 39',
            answer: '5 r36',
            visual: {
              mode: 'direct-div',
              dividend: '231',
              divisor: 39,
              helper: '40 (+1 add-back)',
              quotient: '5',
              remainder: '36',
              steps: [
                { chunk: '23 ÷ 4', q: '5', r: '3', note: '4×5=20, carry 3 before 1 → 31' },
                { chunk: 'Add +1×5', q: '5', r: '36', note: '31 + (1 × 5) = 36 (< 39)! Done: 5 r36!' }
              ]
            },
            walkthrough: [
              'Divide 231 ÷ 39 by rounding 39 UP to 40 (+1 add-back)!',
              'Divide 23 by 4 = 5, remainder 3! Tuck 3 before 1 → 31.',
              'ADD back (1 × 5 = 5): 31 + 5 = 36!',
              'Since 36 < 39, we are done: 5 r36!'
            ],
            dragChallenge: {
              instruction: 'Round 39 up to 40 and ADD back to solve 231 ÷ 39!',
              slots: [
                { id: 's0', label: '23 ÷ 4 (Quotient)', expected: '5', zoneHint: '4 × 5 = 20' },
                { id: 's1', label: 'Carried chunk', expected: '31', zoneHint: 'Remainder 3 + 1' },
                { id: 's2', label: 'Add back (1 × 5)', expected: '5', zoneHint: 'Bonus add!' },
                { id: 'rem', label: 'Final Remainder', expected: '36', zoneHint: '31 + 5' }
              ],
              tiles: ['5', '31', '5', '36', '26', '6'],
              celebration: 'Reverse division nailed! 231 ÷ 39 = 5 r36!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '224 ÷ 29 (round to 1 d.p.)', answer: '7.7', hint: 'Round 29 → 30 (+1): 22÷3=7 r1 → 14+7=21 → 7 r21. 210÷29 ≈ 7.2 → 7.7!', solutionSteps: ['Round 29 up to 30 (+1).', '22 ÷ 3 = 7 r1 → 14 + 7 = 21 → 7 r21.', '210 ÷ 29 ≈ 7.2 → 7.7.'], targetSeconds: 16 },
          { id: 'ty-2', question: '319 ÷ 39 (with remainder)', answer: '8 r7', acceptedAnswers: ['8 r7', '8r7'], hint: 'Round 39 → 40 (+1): 31÷4=7 r3 → 39+7=46 (one more 39!) → 8 r7.', solutionSteps: ['31 ÷ 4 = 7 r3 → 39 + 7 = 46.', '46 = 39 + 7 → bump 7 to 8 → 8 r7.'], targetSeconds: 14 },
          { id: 'ty-3', question: '224 ÷ 41 (round to 1 d.p.)', answer: '5.5', hint: 'Round 41 down to 40 (-1): 22÷4=5 r2 → 24-5=19 → 5 r19 → 5.5.', solutionSteps: ['22 ÷ 4 = 5 r2 → 24 - 5 = 19.', '190 ÷ 41 ≈ 4.6 → 5.5.'], targetSeconds: 16 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch17',
    chapterNumber: 17,
    chapterTitle: 'Checking Answers (Division)',
    worldId: 'math-detective',
    color: 'from-pink-500 to-rose-600',
    emoji: '🔬',
    summary: 'Verify division with Reverse-Multiply + Casting Out 9s, 2s, 5s, 10s, and Minus Substitutes!',
    methods: [
      {
        id: 'ch17-m1',
        slug: 'm1-checking-division-reverse-multiply',
        methodNumber: '17.1',
        methodName: 'CHECKING DIVISION (REVERSE MULTIPLY + REMAINDER)',
        subtitle: 'Turn division backward into multiplication, add the remainder, and zap 9s!',
        bookPage: 'pp. 166–169',
        difficulty: 2,
        badge: { icon: '🔄', name: 'Reverse Checker' },
        visualEngine: 'casting-nines',
        kidIntro: 'To check 581 ÷ 17 = 34 r3, flip it into multiplication: (17 × 34) + 3 = 581 — then check with tiny 1-digit substitutes!',
        steps: [
          { stepNumber: 1, title: 'Flip to Multiplication', description: 'Divisor × Quotient + Remainder must equal the Dividend!', tip: 'For 581 ÷ 17 = 34 r3 → (17 × 34) + 3 = 581.' },
          { stepNumber: 2, title: 'Find Tiny Substitutes', description: 'Cast out 9s from the divisor (17→8), quotient (34→7), and remainder (3)!', tip: 'Multiply 8 × 7 = 56 → 11 → 2, then add remainder 3 → 5!' },
          { stepNumber: 3, title: 'Compare with the Dividend!', description: 'Cast out 9s from the dividend 581: zap 8+1=9 → leaves 5! 5 = 5, verified!', tip: 'Bonus Calculator Tip: for 326 ÷ 7 = 46.571428, multiply .571428 × 7 = 4 → Remainder is 4!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Check: 581 ÷ 17 = 34 r3',
            answer: '(8 × 7) + 3 → 5 = 5 (Correct)',
            visual: {
              operation: '÷',
              leftNum: '17 × 34 (+3)',
              rightNum: 'r3',
              claimedAnswer: '581',
              leftSub: 8,
              rightSub: 7,
              combinedSub: 5,
              answerSub: 5,
              isCorrect: true,
              castPairs: ['8+1']
            },
            walkthrough: [
              'Check 581 ÷ 17 = 34 r3 by reversing it: (17 × 34) + 3 = 581!',
              'Substitutes: 17 → 8, 34 → 7.',
              '8 × 7 = 56 → 5+6=11 → 2. Add remainder 3: 2 + 3 = 5!',
              'Dividend 581: zap 8+1 = 9 → leaves 5! 5 = 5, verified!'
            ],
            dragChallenge: {
              instruction: 'Check 581 ÷ 17 = 34 r3 with substitutes!',
              slots: [
                { id: 'leftSub', label: 'Sub for 17', expected: '8', zoneHint: '1 + 7' },
                { id: 'rightSub', label: 'Sub for 34', expected: '7', zoneHint: '3 + 4' },
                { id: 'combinedSub', label: '(8×7)+3 reduced', expected: '5', zoneHint: '2 + 3' },
                { id: 'answerSub', label: 'Sub for 581', expected: '5', zoneHint: 'Zap 8+1' }
              ],
              tiles: ['8', '7', '5', '5', '3', '2'],
              celebration: 'Division verified! 5 = 5!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Check: 578 ÷ 17 = 34 (right or wrong?)', answer: 'right', acceptedAnswers: ['right', 'yes', 'correct', 'true'], hint: '17→8, 34→7, 8×7=56→2. Dividend 578: 5+7+8=20→2. Match!', solutionSteps: ['17 → 8; 34 → 7; 8×7=56 → 2.', '578 → 5+7+8=20 → 2.', '2 = 2 — Right!'], targetSeconds: 11 },
          { id: 'ty-2', question: 'Check: 581 ÷ 17 = 34 r3 (right or wrong?)', answer: 'right', acceptedAnswers: ['right', 'yes', 'correct', 'true'], hint: '8×7=56→2, + r3 = 5. Dividend 581 → 5. Match!', solutionSteps: ['8×7=56→2; 2+3=5.', '581 → zap 8+1 → 5. Right!'], targetSeconds: 11 },
          { id: 'ty-3', question: 'Calculator shows 326 ÷ 7 = 46.571428... What is the whole-number remainder?', answer: '4', hint: '46 × 7 = 322, and 326 - 322 = 4 (or 0.571428 × 7 = 4)!', solutionSteps: ['0.571428 × 7 ≈ 4 (or 326 - 46×7 = 4).', 'Remainder = 4!'], targetSeconds: 12 }
        ]
      },
      {
        id: 'ch17-m2',
        slug: 'm2-casting-out-2s-5s-10s-minus-subs',
        methodNumber: '17.2',
        methodName: 'CASTING OUT 2s, 5s, 10s & MINUS SUBSTITUTES',
        subtitle: 'Spot the right multiple-choice answer in 2 seconds using last-digit checks and minus substitutes!',
        bookPage: 'pp. 169–172',
        difficulty: 2,
        badge: { icon: '⚡', name: 'Speed Inspector' },
        visualEngine: 'casting-nines',
        kidIntro: 'Super test-taking superpower! Check the LAST digit (casting out 10s), check even/odd (casting out 2s), and use tiny MINUS substitutes (-1 instead of 8, -2 instead of 7)!',
        steps: [
          { stepNumber: 1, title: 'Last-Digit Check (Cast Out 10s)', description: 'The last digit of a product MUST match the product of the factors’ last digits!', tip: '34 × 72: 4 × 2 = 8, so the answer MUST end in 8!' },
          { stepNumber: 2, title: 'Even/Odd & Five Check', description: 'Even × Anything = Even! Multiple of 5 ends in 0 or 5!', tip: 'Instantly cross out wrong multiple-choice options!' },
          { stepNumber: 3, title: 'Minus Substitute Trick', description: 'Instead of 8 use -1 (8-9), and instead of 7 use -2 (7-9)!', tip: '7 × 8 = 56: (-2) × (-1) = +2, and 5 + 6 = 11 → 2!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Minus Subs: 7 × 8 = 56',
            answer: '(-2) × (-1) = 2 = 2 (Correct)',
            visual: {
              operation: '×',
              leftNum: '7 (sub -2)',
              rightNum: '8 (sub -1)',
              claimedAnswer: '56',
              leftSub: -2,
              rightSub: -1,
              combinedSub: 2,
              answerSub: 2,
              isCorrect: true,
              castPairs: []
            },
            walkthrough: [
              'Shrink big digits 7 and 8 into tiny minus substitutes!',
              '7 is 2 below 9 (-2). 8 is 1 below 9 (-1).',
              'Multiply: (-2) × (-1) = +2!',
              'Check 56: 5 + 6 = 11 → 1 + 1 = 2! Instant match!'
            ],
            dragChallenge: {
              instruction: 'Use tiny Minus Substitutes to verify 7 × 8 = 56!',
              slots: [
                { id: 'leftSub', label: 'Minus sub for 7', expected: '-2', zoneHint: '7 - 9' },
                { id: 'rightSub', label: 'Minus sub for 8', expected: '-1', zoneHint: '8 - 9' },
                { id: 'combinedSub', label: '(-2) × (-1)', expected: '2', zoneHint: 'Minus × Minus = +' },
                { id: 'answerSub', label: 'Sub for 56', expected: '2', zoneHint: '5 + 6 = 11 → ?' }
              ],
              tiles: ['-2', '-1', '2', '2', '-3', '5'],
              celebration: 'Minus-sub master! (-2)×(-1) = 2!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Which MUST be 34 × 72? (A: 2446, B: 2448, C: 2445, D: 2438)', answer: '2448', acceptedAnswers: ['2448', 'b', '2,448'], hint: 'Last digit 4×2=8 (rules out A, C). Cast out 9s: 34→7, 72→0 → product sub MUST be 0! 2+4+4+8=18→0!', solutionSteps: ['Last digit: 4 × 2 = 8 (eliminates A and C).', '72 → 7+2=9 → 0, so answer digits must sum to multiple of 9.', '2+4+4+8 = 18 → 0! Answer: 2,448 (B)!'], targetSeconds: 10 },
          { id: 'ty-2', question: 'What is the minus substitute of 8 (relative to 9)?', answer: '-1', hint: '8 is 1 below 9 → -1.', solutionSteps: ['8 - 9 = -1.'], targetSeconds: 5 },
          { id: 'ty-3', question: 'What must the last digit of 67 × 89 be?', answer: '3', hint: '7 × 9 = 63 → ends in 3!', solutionSteps: ['Last digits: 7 × 9 = 63 → last digit is 3.'], targetSeconds: 5 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch18',
    chapterNumber: 18,
    chapterTitle: 'Fractions Made Easy',
    worldId: 'fraction-bonus',
    color: 'from-emerald-400 to-teal-500',
    emoji: '🦋',
    summary: 'Add, subtract, multiply, and divide fractions with the colorful Butterfly Trick and Unit-Fraction Shortcut!',
    methods: [
      {
        id: 'ch18-m1',
        slug: 'm1-adding-fractions-butterfly',
        methodNumber: '18.1',
        methodName: 'ADDING FRACTIONS (BUTTERFLY CROSS-MULTIPLY)',
        subtitle: 'Cross-multiply the butterfly wings for the top, multiply bottoms for the bottom!',
        bookPage: 'pp. 173–178',
        difficulty: 1,
        badge: { icon: '🦋', name: 'Butterfly Builder' },
        visualEngine: 'fraction-butterfly',
        kidIntro: 'Forget struggling to find common denominators! Draw two glowing butterfly wings across the fractions, add the antennae, and multiply the bottoms!',
        steps: [
          { stepNumber: 1, title: 'Draw the Left Wing (↗)', description: 'Multiply the first top number by the second bottom number! Write it on the left antenna.', tip: 'In 1/3 + 2/5: 1 × 5 = 5!' },
          { stepNumber: 2, title: 'Draw the Right Wing (↖)', description: 'Multiply the second top number by the first bottom number! Write it on the right antenna.', tip: '2 × 3 = 6!' },
          { stepNumber: 3, title: 'Add the Antennae for the New Top', description: 'Add the two antenna numbers together!', tip: '5 + 6 = 11 (new numerator)!' },
          { stepNumber: 4, title: 'Multiply Bottoms for the New Bottom', description: 'Multiply the two denominators together (and simplify if possible)!', tip: '3 × 5 = 15 → 11/15!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '1/3 + 2/5',
            answer: '11/15',
            visual: { op: '+', n1: 1, d1: 3, n2: 2, d2: 5, wingLeft: 5, wingRight: 6, newNum: 11, newDen: 15, finalAnswer: '11/15' },
            walkthrough: [
              'Let’s add 1/3 + 2/5 with the Butterfly Method!',
              'Left wing: 1 × 5 = 5. Right wing: 2 × 3 = 6.',
              'Add the antennae: 5 + 6 = 11 (top)!',
              'Multiply the bottoms: 3 × 5 = 15 (bottom) → 11/15!'
            ],
            dragChallenge: {
              instruction: 'Build the butterfly to add 1/3 + 2/5!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (1 × 5)', expected: '5', zoneHint: 'Top-left × Bottom-right' },
                { id: 'wingRight', label: 'Right Wing (2 × 3)', expected: '6', zoneHint: 'Top-right × Bottom-left' },
                { id: 'newNum', label: 'Top (5 + 6)', expected: '11', zoneHint: 'Add antennae' },
                { id: 'newDen', label: 'Bottom (3 × 5)', expected: '15', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['5', '6', '11', '15', '8', '3'],
              celebration: 'Fluttering fantastic! 1/3 + 2/5 = 11/15!'
            }
          },
          {
            id: 'ex-2',
            problem: '2/5 + 3/8',
            answer: '31/40',
            visual: { op: '+', n1: 2, d1: 5, n2: 3, d2: 8, wingLeft: 16, wingRight: 15, newNum: 31, newDen: 40, finalAnswer: '31/40' },
            walkthrough: [
              'Butterfly 2/5 + 3/8!',
              'Left wing: 2 × 8 = 16. Right wing: 3 × 5 = 15.',
              'Add antennae: 16 + 15 = 31.',
              'Multiply bottoms: 5 × 8 = 40 → 31/40!'
            ],
            dragChallenge: {
              instruction: 'Drag the butterfly wing numbers for 2/5 + 3/8!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (2 × 8)', expected: '16', zoneHint: '2 × 8' },
                { id: 'wingRight', label: 'Right Wing (3 × 5)', expected: '15', zoneHint: '3 × 5' },
                { id: 'newNum', label: 'Top (16 + 15)', expected: '31', zoneHint: 'Add wings' },
                { id: 'newDen', label: 'Bottom (5 × 8)', expected: '40', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['16', '15', '31', '40', '13', '25'],
              celebration: 'Beautiful butterfly! 31/40!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '1/4 + 1/3', answer: '7/12', hint: 'Wings: 3 + 4 = 7; bottom: 4 × 3 = 12 → 7/12.', solutionSteps: ['1×3 = 3; 1×4 = 4 → 3+4 = 7.', '4 × 3 = 12 → 7/12.'], targetSeconds: 7 },
          { id: 'ty-2', question: '2/5 + 1/4', answer: '13/20', hint: 'Wings: 8 + 5 = 13; bottom: 5 × 4 = 20 → 13/20.', solutionSteps: ['2×4 = 8; 1×5 = 5 → 8+5 = 13.', '5 × 4 = 20 → 13/20.'], targetSeconds: 8 },
          { id: 'ty-3', question: '3/4 + 1/5', answer: '19/20', hint: 'Wings: 15 + 4 = 19; bottom: 4 × 5 = 20 → 19/20.', solutionSteps: ['3×5 = 15; 1×4 = 4 → 15+4 = 19.', '4 × 5 = 20 → 19/20.'], targetSeconds: 8 },
          { id: 'ty-4', question: '1/4 + 3/5', answer: '17/20', hint: 'Wings: 5 + 12 = 17; bottom: 4 × 5 = 20 → 17/20.', solutionSteps: ['1×5 = 5; 3×4 = 12 → 5+12 = 17.', '4 × 5 = 20 → 17/20.'], targetSeconds: 8 }
        ]
      },
      {
        id: 'ch18-m2',
        slug: 'm2-unit-fraction-addition',
        methodNumber: '18.2',
        methodName: 'UNIT FRACTION SHORTCUT (1/a + 1/b)',
        subtitle: 'When BOTH tops are 1: ADD the bottoms for the top, MULTIPLY the bottoms for the bottom!',
        bookPage: 'pp. 178–179',
        difficulty: 1,
        badge: { icon: '✨', name: 'Unit-Fraction Flash' },
        visualEngine: 'fraction-butterfly',
        kidIntro: 'When BOTH fractions have a 1 on top (like 1/4 + 1/5), it’s a one-second miracle: ADD 4 + 5 for the top, MULTIPLY 4 × 5 for the bottom → 9/20!',
        steps: [
          { stepNumber: 1, title: 'Check Both Numerators Are 1', description: 'Make sure both fractions look like 1/a + 1/b!', tip: 'Like 1/4 + 1/5 or 1/3 + 1/7.' },
          { stepNumber: 2, title: 'ADD the Bottoms → New Top', description: 'Add the two denominators together to get the numerator!', tip: '4 + 5 = 9!' },
          { stepNumber: 3, title: 'MULTIPLY the Bottoms → New Bottom', description: 'Multiply the two denominators for the denominator!', tip: '4 × 5 = 20 → 9/20!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '1/4 + 1/5',
            answer: '9/20',
            visual: { op: '+', n1: 1, d1: 4, n2: 1, d2: 5, wingLeft: 5, wingRight: 4, newNum: 9, newDen: 20, finalAnswer: '9/20', shortcut: 'Top: 4+5=9 | Bottom: 4×5=20' },
            walkthrough: [
              'Spot the shortcut! Both fractions in 1/4 + 1/5 have a 1 on top, so we only need the two bottoms: 4 and 5!',
              'Step 1 (Top): Lift 4 and 5 up to the top and ADD them: 4 + 5 = 9!',
              'Step 2 (Bottom): Take the exact same 4 and 5 and MULTIPLY them for the bottom: 4 × 5 = 20!',
              'Put top over bottom — instant answer: 9/20!'
            ],
            dragChallenge: {
              instruction: 'Use the instant Unit-Fraction Shortcut on 1/4 + 1/5!',
              slots: [
                { id: 'bottom1', label: 'First bottom', expected: '4', zoneHint: 'Bottom of 1/4' },
                { id: 'bottom2', label: 'Second bottom', expected: '5', zoneHint: 'Bottom of 1/5' },
                { id: 'newNum', label: 'Top (ADD: 4 + 5)', expected: '9', zoneHint: 'Add bottoms' },
                { id: 'newDen', label: 'Bottom (MULTIPLY: 4 × 5)', expected: '20', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['4', '5', '9', '20', '2', '10'],
              celebration: 'Blink-fast! (4 + 5) / (4 × 5) = 9/20!'
            }
          },
          {
            id: 'ex-2',
            problem: '1/3 + 1/7',
            answer: '10/21',
            visual: { op: '+', n1: 1, d1: 3, n2: 1, d2: 7, wingLeft: 7, wingRight: 3, newNum: 10, newDen: 21, finalAnswer: '10/21', shortcut: 'Top: 3+7=10 | Bottom: 3×7=21' },
            walkthrough: [
              'Both tops are 1 in 1/3 + 1/7! Focus on the two bottoms: 3 and 7.',
              'Step 1 (Top): ADD the bottoms: 3 + 7 = 10!',
              'Step 2 (Bottom): MULTIPLY the bottoms: 3 × 7 = 21!',
              'Put 10 over 21 — instant answer: 10/21!'
            ],
            dragChallenge: {
              instruction: 'Add bottoms for the top, multiply bottoms for the bottom: 1/3 + 1/7!',
              slots: [
                { id: 'bottom1', label: 'First bottom', expected: '3', zoneHint: 'Bottom of 1/3' },
                { id: 'bottom2', label: 'Second bottom', expected: '7', zoneHint: 'Bottom of 1/7' },
                { id: 'newNum', label: 'Top (ADD: 3 + 7)', expected: '10', zoneHint: 'Add bottoms' },
                { id: 'newDen', label: 'Bottom (MULTIPLY: 3 × 7)', expected: '21', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['3', '7', '10', '21', '4', '14'],
              celebration: 'Super fast! (3 + 7) / (3 × 7) = 10/21!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '1/4 + 1/3', answer: '7/12', hint: 'Top: 4+3=7; Bottom: 4×3=12.', solutionSteps: ['4 + 3 = 7.', '4 × 3 = 12 → 7/12.'], targetSeconds: 5 },
          { id: 'ty-2', question: '1/5 + 1/4', answer: '9/20', hint: 'Top: 5+4=9; Bottom: 5×4=20.', solutionSteps: ['5 + 4 = 9.', '5 × 4 = 20 → 9/20.'], targetSeconds: 5 },
          { id: 'ty-3', question: '1/3 + 1/5', answer: '8/15', hint: 'Top: 3+5=8; Bottom: 3×5=15.', solutionSteps: ['3 + 5 = 8.', '3 × 5 = 15 → 8/15.'], targetSeconds: 5 },
          { id: 'ty-4', question: '1/4 + 1/7', answer: '11/28', hint: 'Top: 4+7=11; Bottom: 4×7=28.', solutionSteps: ['4 + 7 = 11.', '4 × 7 = 28 → 11/28.'], targetSeconds: 6 }
        ]
      },
      {
        id: 'ch18-m3',
        slug: 'm3-subtracting-fractions',
        methodNumber: '18.3',
        methodName: 'SUBTRACTING FRACTIONS (BUTTERFLY & UNIT SHORTCUT)',
        subtitle: 'Subtract the butterfly wings — and for 1/a - 1/b, just subtract bottoms backward (b - a)!',
        bookPage: 'pp. 179–181',
        difficulty: 1,
        badge: { icon: '🦋', name: 'Subtraction Butterfly' },
        visualEngine: 'fraction-butterfly',
        kidIntro: 'Subtracting fractions uses the exact same butterfly — just SUBTRACT the right antenna from the left antenna! And for 1/2 - 1/5, just do (5 - 2) over (2 × 5) = 3/10!',
        steps: [
          { stepNumber: 1, title: 'Cross-Multiply Both Wings', description: 'Left wing (top1 × bottom2), Right wing (top2 × bottom1).', tip: 'In 2/3 - 1/4: Left = 2×4 = 8; Right = 1×3 = 3!' },
          { stepNumber: 2, title: 'SUBTRACT Left Wing Minus Right Wing', description: 'Always subtract left antenna minus right antenna!', tip: '8 - 3 = 5 (new top)!' },
          { stepNumber: 3, title: 'Multiply Bottoms (and Simplify!)', description: '3 × 4 = 12 → 5/12! Unit shortcut: 1/a - 1/b = (b - a) / (a × b)!', tip: 'If both top & bottom divide by 2 or 3 (like 4/12 → 1/3), simplify!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '2/3 - 1/4',
            answer: '5/12',
            visual: { op: '-', n1: 2, d1: 3, n2: 1, d2: 4, wingLeft: 8, wingRight: 3, newNum: 5, newDen: 12, finalAnswer: '5/12' },
            walkthrough: [
              'Butterfly subtraction for 2/3 - 1/4!',
              'Left wing: 2 × 4 = 8. Right wing: 1 × 3 = 3.',
              'Subtract antennae: 8 - 3 = 5.',
              'Multiply bottoms: 3 × 4 = 12 → 5/12!'
            ],
            dragChallenge: {
              instruction: 'Subtract 2/3 - 1/4 with the Butterfly Method!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (2 × 4)', expected: '8', zoneHint: '2 × 4' },
                { id: 'wingRight', label: 'Right Wing (1 × 3)', expected: '3', zoneHint: '1 × 3' },
                { id: 'newNum', label: 'Top (8 - 3)', expected: '5', zoneHint: 'Subtract!' },
                { id: 'newDen', label: 'Bottom (3 × 4)', expected: '12', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['8', '3', '5', '12', '11', '7'],
              celebration: 'Spot on! 2/3 - 1/4 = 5/12!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '1/2 - 1/7', answer: '5/14', hint: '(7 - 2) / (2 × 7) = 5/14.', solutionSteps: ['7 - 2 = 5.', '2 × 7 = 14 → 5/14.'], targetSeconds: 6 },
          { id: 'ty-2', question: '1/3 - 1/5', answer: '2/15', hint: '(5 - 3) / (3 × 5) = 2/15.', solutionSteps: ['5 - 3 = 2.', '3 × 5 = 15 → 2/15.'], targetSeconds: 6 },
          { id: 'ty-3', question: '1/5 - 1/7', answer: '2/35', hint: '(7 - 5) / (5 × 7) = 2/35.', solutionSteps: ['7 - 5 = 2.', '5 × 7 = 35 → 2/35.'], targetSeconds: 6 },
          { id: 'ty-4', question: '1/2 - 1/3', answer: '1/6', hint: '(3 - 2) / (2 × 3) = 1/6.', solutionSteps: ['3 - 2 = 1.', '2 × 3 = 6 → 1/6.'], targetSeconds: 5 },
          { id: 'ty-5', question: '1/4 - 1/5', answer: '1/20', hint: '(5 - 4) / (4 × 5) = 1/20.', solutionSteps: ['5 - 4 = 1.', '4 × 5 = 20 → 1/20.'], targetSeconds: 5 },
          { id: 'ty-6', question: '1/2 - 1/6 (simplify!)', answer: '1/3', acceptedAnswers: ['1/3', '4/12', '2/6'], hint: '(6 - 2) / (2 × 6) = 4/12 → simplifies to 1/3!', solutionSteps: ['6 - 2 = 4; 2 × 6 = 12 → 4/12.', 'Divide top & bottom by 4 → 1/3!'], targetSeconds: 7 },
          { id: 'ty-7', question: '1/4 - 1/7', answer: '3/28', hint: '(7 - 4) / (4 × 7) = 3/28.', solutionSteps: ['7 - 4 = 3.', '4 × 7 = 28 → 3/28.'], targetSeconds: 6 },
          { id: 'ty-8', question: '1/3 - 1/7', answer: '4/21', hint: '(7 - 3) / (3 × 7) = 4/21.', solutionSteps: ['7 - 3 = 4.', '3 × 7 = 21 → 4/21.'], targetSeconds: 6 }
        ]
      },
      {
        id: 'ch18-m4',
        slug: 'm4-multiplying-dividing-converting-fractions',
        methodNumber: '18.4',
        methodName: 'MULTIPLYING, DIVIDING & DECIMAL FRACTIONS',
        subtitle: 'Multiply straight across; to divide, FLIP the second fraction upside down and multiply!',
        bookPage: 'pp. 181–184',
        difficulty: 2,
        badge: { icon: '🤸', name: 'Fraction Flipper' },
        visualEngine: 'fraction-butterfly',
        kidIntro: 'Multiplying fractions is the easiest of all: straight across! And dividing fractions? Just do a gymnastics FLIP on the second fraction and multiply!',
        steps: [
          { stepNumber: 1, title: 'Multiply Straight Across', description: 'Top × Top over Bottom × Bottom!', tip: '2/3 × 4/5 = (2×4) / (3×5) = 8/15!' },
          { stepNumber: 2, title: 'Divide = Keep, Flip, Multiply!', description: 'Keep the first fraction, FLIP the second fraction upside down, and multiply straight across!', tip: '2/5 ÷ 1/4 → 2/5 × 4/1 = 8/5 = 1 3/5!' },
          { stepNumber: 3, title: 'Convert to Decimals', description: 'A fraction is just top ÷ bottom! 1/2 = 0.5, 1/4 = 0.25, 1/8 = 0.125!', tip: 'Think of 1/8 as half of 1/4 (half of 0.25 = 0.125)!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '2/5 ÷ 1/4',
            answer: '8/5 (or 1 3/5)',
            visual: { op: '÷', n1: 2, d1: 5, n2: 1, d2: 4, flippedN2: 4, flippedD2: 1, wingLeft: 8, wingRight: 5, newNum: 8, newDen: 5, finalAnswer: '8/5' },
            walkthrough: [
              'Divide 2/5 ÷ 1/4 with Keep-Flip-Multiply!',
              'Keep 2/5. Flip 1/4 upside down → 4/1!',
              'Multiply straight across: 2 × 4 = 8 (top), 5 × 1 = 5 (bottom).',
              'Answer: 8/5 (or 1 3/5)!'
            ],
            dragChallenge: {
              instruction: 'Flip 1/4 upside down and multiply to solve 2/5 ÷ 1/4!',
              slots: [
                { id: 'wingLeft', label: 'Flipped top', expected: '4', zoneHint: '1/4 flipped → ?/1' },
                { id: 'wingRight', label: 'Flipped bottom', expected: '1', zoneHint: '1/4 flipped → 4/?' },
                { id: 'newNum', label: 'New top (2 × 4)', expected: '8', zoneHint: '2 × 4' },
                { id: 'newDen', label: 'New bottom (5 × 1)', expected: '5', zoneHint: '5 × 1' }
              ],
              tiles: ['4', '1', '8', '5', '2', '20'],
              celebration: 'Perfect somersault! 2/5 ÷ 1/4 = 8/5 (1 3/5)!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '1/2 ÷ 1/2', answer: '1', acceptedAnswers: ['1', '2/2'], hint: 'Keep 1/2, flip to 2/1 → 2/2 = 1!', solutionSteps: ['1/2 × 2/1 = 2/2 = 1.'], targetSeconds: 5 },
          { id: 'ty-2', question: '1/3 ÷ 1/2', answer: '2/3', hint: '1/3 × 2/1 = 2/3.', solutionSteps: ['Flip 1/2 → 2/1.', '1/3 × 2/1 = 2/3.'], targetSeconds: 6 },
          { id: 'ty-3', question: '2/5 ÷ 1/4', answer: '8/5', acceptedAnswers: ['8/5', '1 3/5', '1.6'], hint: '2/5 × 4/1 = 8/5 (or 1 3/5).', solutionSteps: ['Flip 1/4 → 4/1.', '2/5 × 4/1 = 8/5 = 1 3/5.'], targetSeconds: 7 },
          { id: 'ty-4', question: '1/4 ÷ 1/4', answer: '1', acceptedAnswers: ['1', '4/4'], hint: 'Anything divided by itself is 1! (1/4 × 4/1 = 4/4 = 1.)', solutionSteps: ['1/4 × 4/1 = 4/4 = 1.'], targetSeconds: 5 }
        ]
      },
      {
        id: 'ch18-m5',
        slug: 'm5-adding-uneven-top-fractions',
        methodNumber: '18.5',
        methodName: 'ADDING UNEVEN FRACTIONS (DIFFERENT TOPS)',
        subtitle: 'Add fractions with any different top numbers like 2/5 + 3/7 and 3/4 + 5/6!',
        bookPage: 'Fractions Plus',
        difficulty: 2,
        badge: { icon: '🦋', name: 'Uneven Adder' },
        visualEngine: 'fraction-butterfly',
        kidIntro: 'When BOTH top numbers are bigger than 1 and different (like 2/5 + 3/7 or 3/4 + 5/6), cross-multiply the two butterfly wings, add them for the top, multiply the bottoms, and simplify!',
        steps: [
          { stepNumber: 1, title: 'Left Wing (Top-Left × Bottom-Right)', description: 'Multiply the first top number by the second bottom number!', tip: 'In 2/5 + 3/7: 2 × 7 = 14!' },
          { stepNumber: 2, title: 'Right Wing (Top-Right × Bottom-Left)', description: 'Multiply the second top number by the first bottom number!', tip: '3 × 5 = 15!' },
          { stepNumber: 3, title: 'Add Both Wings for the New Top', description: 'Add the left wing + right wing together!', tip: '14 + 15 = 29!' },
          { stepNumber: 4, title: 'Multiply Bottoms & Simplify', description: 'Multiply the two bottom numbers (5 × 7 = 35 → 29/35). If top & bottom share a factor, divide both to simplify!', tip: 'For 38/24, divide top & bottom by 2 → 19/12 (or 1 7/12)!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '2/5 + 3/7',
            answer: '29/35',
            visual: { op: '+', n1: 2, d1: 5, n2: 3, d2: 7, wingLeft: 14, wingRight: 15, newNum: 29, newDen: 35, finalAnswer: '29/35' },
            walkthrough: [
              'Uneven tops! Let’s add 2/5 + 3/7 with the Butterfly Method.',
              'Left wing: 2 × 7 = 14. Right wing: 3 × 5 = 15.',
              'Add the wings for the top: 14 + 15 = 29. Multiply bottoms: 5 × 7 = 35.',
              'Put top over bottom — answer: 29/35!'
            ],
            dragChallenge: {
              instruction: 'Build the butterfly for uneven-top addition: 2/5 + 3/7!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (2 × 7)', expected: '14', zoneHint: '2 × 7' },
                { id: 'wingRight', label: 'Right Wing (3 × 5)', expected: '15', zoneHint: '3 × 5' },
                { id: 'newNum', label: 'New Top (14 + 15)', expected: '29', zoneHint: 'Add both wings' },
                { id: 'newDen', label: 'New Bottom (5 × 7)', expected: '35', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['14', '15', '29', '35', '21', '10'],
              celebration: 'Uneven tops mastered! 2/5 + 3/7 = 29/35!'
            }
          },
          {
            id: 'ex-2',
            problem: '2/3 + 3/4',
            answer: '17/12',
            visual: { op: '+', n1: 2, d1: 3, n2: 3, d2: 4, wingLeft: 8, wingRight: 9, newNum: 17, newDen: 12, finalAnswer: '17/12', mixedNote: '1 5/12' },
            walkthrough: [
              'Add 2/3 + 3/4 — notice the answer will be bigger than 1!',
              'Left wing: 2 × 4 = 8. Right wing: 3 × 3 = 9.',
              'Add wings: 8 + 9 = 17. Multiply bottoms: 3 × 4 = 12.',
              'Answer: 17/12 (which is also 1 and 5/12)!'
            ],
            dragChallenge: {
              instruction: 'Cross-multiply uneven tops for 2/3 + 3/4!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (2 × 4)', expected: '8', zoneHint: '2 × 4' },
                { id: 'wingRight', label: 'Right Wing (3 × 3)', expected: '9', zoneHint: '3 × 3' },
                { id: 'newNum', label: 'New Top (8 + 9)', expected: '17', zoneHint: 'Add wings' },
                { id: 'newDen', label: 'New Bottom (3 × 4)', expected: '12', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['8', '9', '17', '12', '7', '15'],
              celebration: 'Over 1 whole! 2/3 + 3/4 = 17/12 (1 5/12)!'
            }
          },
          {
            id: 'ex-3',
            problem: '3/4 + 5/6',
            answer: '19/12',
            visual: { op: '+', n1: 3, d1: 4, n2: 5, d2: 6, wingLeft: 18, wingRight: 20, newNum: 38, newDen: 24, finalAnswer: '19/12', simplifiedAnswer: '19/12', mixedNote: '1 7/12' },
            walkthrough: [
              'Add 3/4 + 5/6 and watch the simplify step at the end!',
              'Left wing: 3 × 6 = 18. Right wing: 5 × 4 = 20.',
              'Add wings: 18 + 20 = 38. Multiply bottoms: 4 × 6 = 24 → 38/24.',
              'Both 38 and 24 are even — divide both by 2 → 19/12 (or 1 7/12)!'
            ],
            dragChallenge: {
              instruction: 'Solve 3/4 + 5/6 with the Butterfly Method!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (3 × 6)', expected: '18', zoneHint: '3 × 6' },
                { id: 'wingRight', label: 'Right Wing (5 × 4)', expected: '20', zoneHint: '5 × 4' },
                { id: 'newNum', label: 'Top (18 + 20)', expected: '38', zoneHint: 'Add wings' },
                { id: 'newDen', label: 'Bottom (4 × 6)', expected: '24', zoneHint: '38/24 simplifies to 19/12!' }
              ],
              tiles: ['18', '20', '38', '24', '15', '30'],
              celebration: 'Awesome! 38/24 simplifies to 19/12 (1 7/12)!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '2/3 + 3/5', answer: '19/15', acceptedAnswers: ['19/15', '1 4/15'], hint: 'Wings: 2×5=10 and 3×3=9 → 10+9=19; bottom: 3×5=15.', solutionSteps: ['Left wing: 2 × 5 = 10; Right wing: 3 × 3 = 9.', 'Top: 10 + 9 = 19; Bottom: 3 × 5 = 15 → 19/15 (1 4/15).'], targetSeconds: 9 },
          { id: 'ty-2', question: '3/4 + 2/5', answer: '23/20', acceptedAnswers: ['23/20', '1 3/20'], hint: 'Wings: 3×5=15 and 2×4=8 → 15+8=23; bottom: 4×5=20.', solutionSteps: ['Left: 15; Right: 8 → Top = 23.', 'Bottom: 4 × 5 = 20 → 23/20 (1 3/20).'], targetSeconds: 9 },
          { id: 'ty-3', question: '2/5 + 3/7', answer: '29/35', hint: 'Wings: 14 + 15 = 29; bottom: 5 × 7 = 35.', solutionSteps: ['2×7 = 14; 3×5 = 15 → 14+15 = 29.', '5 × 7 = 35 → 29/35.'], targetSeconds: 10 },
          { id: 'ty-4', question: '3/7 + 2/3', answer: '23/21', acceptedAnswers: ['23/21', '1 2/21'], hint: 'Wings: 9 + 14 = 23; bottom: 7 × 3 = 21.', solutionSteps: ['3×3 = 9; 2×7 = 14 → 9+14 = 23.', '7 × 3 = 21 → 23/21 (1 2/21).'], targetSeconds: 10 },
          { id: 'ty-5', question: '4/5 + 2/3', answer: '22/15', acceptedAnswers: ['22/15', '1 7/15'], hint: 'Wings: 12 + 10 = 22; bottom: 5 × 3 = 15.', solutionSteps: ['4×3 = 12; 2×5 = 10 → 12+10 = 22.', '5 × 3 = 15 → 22/15 (1 7/15).'], targetSeconds: 9 },
          { id: 'ty-6', question: '3/8 + 2/5', answer: '31/40', hint: 'Wings: 15 + 16 = 31; bottom: 8 × 5 = 40.', solutionSteps: ['3×5 = 15; 2×8 = 16 → 15+16 = 31.', '8 × 5 = 40 → 31/40.'], targetSeconds: 10 },
          { id: 'ty-7', question: '2/3 + 3/4', answer: '17/12', acceptedAnswers: ['17/12', '1 5/12'], hint: 'Wings: 8 + 9 = 17; bottom: 3 × 4 = 12.', solutionSteps: ['2×4 = 8; 3×3 = 9 → 8+9 = 17.', '3 × 4 = 12 → 17/12 (1 5/12).'], targetSeconds: 9 },
          { id: 'ty-8', question: '3/4 + 5/6 (simplify!)', answer: '19/12', acceptedAnswers: ['19/12', '38/24', '1 7/12'], hint: 'Wings: 18 + 20 = 38; bottom: 24 → 38/24 simplifies (÷2) to 19/12!', solutionSteps: ['3×6 = 18; 5×4 = 20 → 38/24.', 'Divide top & bottom by 2 → 19/12 (1 7/12).'], targetSeconds: 12 }
        ]
      },
      {
        id: 'ch18-m6',
        slug: 'm6-subtracting-uneven-top-fractions',
        methodNumber: '18.6',
        methodName: 'SUBTRACTING UNEVEN FRACTIONS (DIFFERENT TOPS)',
        subtitle: 'Subtract fractions with any different top numbers like 4/5 − 2/3 and 5/6 − 3/8!',
        bookPage: 'Fractions Minus',
        difficulty: 2,
        badge: { icon: '🦋', name: 'Uneven Subtractor' },
        visualEngine: 'fraction-butterfly',
        kidIntro: 'To subtract fractions with different top numbers (like 4/5 − 2/3 or 5/6 − 3/8), cross-multiply both wings, SUBTRACT left wing minus right wing, multiply bottoms, and simplify!',
        steps: [
          { stepNumber: 1, title: 'Left Wing First (Top-Left × Bottom-Right)', description: 'Always compute the LEFT wing first — order matters in subtraction!', tip: 'In 4/5 − 2/3: Left wing = 4 × 3 = 12!' },
          { stepNumber: 2, title: 'Right Wing (Top-Right × Bottom-Left)', description: 'Multiply the second top number by the first bottom number.', tip: 'Right wing = 2 × 5 = 10!' },
          { stepNumber: 3, title: 'Subtract Left Wing Minus Right Wing', description: 'Take away the right wing from the left wing for your new numerator!', tip: '12 − 10 = 2!' },
          { stepNumber: 4, title: 'Multiply Bottoms & Simplify', description: 'Multiply the two denominators (5 × 3 = 15 → 2/15), and simplify if both divide by 2 or 3!', tip: 'For 22/48, divide top & bottom by 2 → 11/24!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '4/5 - 2/3',
            answer: '2/15',
            visual: { op: '-', n1: 4, d1: 5, n2: 2, d2: 3, wingLeft: 12, wingRight: 10, newNum: 2, newDen: 15, finalAnswer: '2/15' },
            walkthrough: [
              'Subtract uneven-top fractions 4/5 − 2/3 with the Butterfly Method!',
              'Left wing first: 4 × 3 = 12. Right wing: 2 × 5 = 10.',
              'Subtract left minus right: 12 − 10 = 2. Multiply bottoms: 5 × 3 = 15.',
              'Answer: 2/15!'
            ],
            dragChallenge: {
              instruction: 'Subtract uneven tops for 4/5 − 2/3!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (4 × 3)', expected: '12', zoneHint: '4 × 3' },
                { id: 'wingRight', label: 'Right Wing (2 × 5)', expected: '10', zoneHint: '2 × 5' },
                { id: 'newNum', label: 'Top (12 − 10)', expected: '2', zoneHint: 'Subtract wings' },
                { id: 'newDen', label: 'Bottom (5 × 3)', expected: '15', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['12', '10', '2', '15', '22', '8'],
              celebration: 'Spot on! 4/5 − 2/3 = 2/15!'
            }
          },
          {
            id: 'ex-2',
            problem: '5/6 - 2/5',
            answer: '13/30',
            visual: { op: '-', n1: 5, d1: 6, n2: 2, d2: 5, wingLeft: 25, wingRight: 12, newNum: 13, newDen: 30, finalAnswer: '13/30' },
            walkthrough: [
              'Subtract 5/6 − 2/5 with the Butterfly Method!',
              'Left wing: 5 × 5 = 25. Right wing: 2 × 6 = 12.',
              'Subtract: 25 − 12 = 13. Multiply bottoms: 6 × 5 = 30.',
              'Answer: 13/30!'
            ],
            dragChallenge: {
              instruction: 'Build the subtraction butterfly for 5/6 − 2/5!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (5 × 5)', expected: '25', zoneHint: '5 × 5' },
                { id: 'wingRight', label: 'Right Wing (2 × 6)', expected: '12', zoneHint: '2 × 6' },
                { id: 'newNum', label: 'Top (25 − 12)', expected: '13', zoneHint: 'Subtract wings' },
                { id: 'newDen', label: 'Bottom (6 × 5)', expected: '30', zoneHint: 'Multiply bottoms' }
              ],
              tiles: ['25', '12', '13', '30', '37', '11'],
              celebration: 'Super clean! 5/6 − 2/5 = 13/30!'
            }
          },
          {
            id: 'ex-3',
            problem: '5/6 - 3/8',
            answer: '11/24',
            visual: { op: '-', n1: 5, d1: 6, n2: 3, d2: 8, wingLeft: 40, wingRight: 18, newNum: 22, newDen: 48, finalAnswer: '11/24', simplifiedAnswer: '11/24' },
            walkthrough: [
              'Subtract 5/6 − 3/8 and simplify at the end!',
              'Left wing: 5 × 8 = 40. Right wing: 3 × 6 = 18.',
              'Subtract: 40 − 18 = 22. Multiply bottoms: 6 × 8 = 48 → 22/48.',
              'Divide top & bottom by 2 to simplify: 11/24!'
            ],
            dragChallenge: {
              instruction: 'Cross-multiply and subtract 5/6 − 3/8!',
              slots: [
                { id: 'wingLeft', label: 'Left Wing (5 × 8)', expected: '40', zoneHint: '5 × 8' },
                { id: 'wingRight', label: 'Right Wing (3 × 6)', expected: '18', zoneHint: '3 × 6' },
                { id: 'newNum', label: 'Top (40 − 18)', expected: '22', zoneHint: 'Subtract wings' },
                { id: 'newDen', label: 'Bottom (6 × 8)', expected: '48', zoneHint: '22/48 simplifies to 11/24!' }
              ],
              tiles: ['40', '18', '22', '48', '58', '24'],
              celebration: 'Master level! 22/48 simplifies cleanly to 11/24!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '3/4 - 2/5', answer: '7/20', hint: 'Wings: 3×5=15 minus 2×4=8 → 7; bottom: 4×5=20.', solutionSteps: ['Left: 15; Right: 8 → 15 − 8 = 7.', 'Bottom: 4 × 5 = 20 → 7/20.'], targetSeconds: 9 },
          { id: 'ty-2', question: '4/5 - 2/3', answer: '2/15', hint: 'Wings: 12 − 10 = 2; bottom: 5 × 3 = 15.', solutionSteps: ['4×3 = 12; 2×5 = 10 → 12 − 10 = 2.', '5 × 3 = 15 → 2/15.'], targetSeconds: 9 },
          { id: 'ty-3', question: '5/6 - 2/5', answer: '13/30', hint: 'Wings: 25 − 12 = 13; bottom: 6 × 5 = 30.', solutionSteps: ['5×5 = 25; 2×6 = 12 → 25 − 12 = 13.', '6 × 5 = 30 → 13/30.'], targetSeconds: 10 },
          { id: 'ty-4', question: '3/5 - 2/7', answer: '11/35', hint: 'Wings: 21 − 10 = 11; bottom: 5 × 7 = 35.', solutionSteps: ['3×7 = 21; 2×5 = 10 → 21 − 10 = 11.', '5 × 7 = 35 → 11/35.'], targetSeconds: 10 },
          { id: 'ty-5', question: '5/8 - 2/5', answer: '9/40', hint: 'Wings: 25 − 16 = 9; bottom: 8 × 5 = 40.', solutionSteps: ['5×5 = 25; 2×8 = 16 → 25 − 16 = 9.', '8 × 5 = 40 → 9/40.'], targetSeconds: 10 },
          { id: 'ty-6', question: '4/7 - 2/5', answer: '6/35', hint: 'Wings: 20 − 14 = 6; bottom: 7 × 5 = 35.', solutionSteps: ['4×5 = 20; 2×7 = 14 → 20 − 14 = 6.', '7 × 5 = 35 → 6/35.'], targetSeconds: 10 },
          { id: 'ty-7', question: '7/8 - 2/3', answer: '5/24', hint: 'Wings: 21 − 16 = 5; bottom: 8 × 3 = 24.', solutionSteps: ['7×3 = 21; 2×8 = 16 → 21 − 16 = 5.', '8 × 3 = 24 → 5/24.'], targetSeconds: 10 },
          { id: 'ty-8', question: '5/6 - 3/4 (simplify!)', answer: '1/12', acceptedAnswers: ['1/12', '2/24'], hint: 'Wings: 20 − 18 = 2; bottom: 24 → 2/24 simplifies (÷2) to 1/12!', solutionSteps: ['5×4 = 20; 3×6 = 18 → 2/24.', 'Divide top & bottom by 2 → 1/12!'], targetSeconds: 11 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch19',
    chapterNumber: 19,
    chapterTitle: 'Direct Multiplication',
    worldId: 'super-shortcuts',
    color: 'from-rose-500 to-orange-500',
    emoji: '⚔️',
    summary: 'Multiply ANY two-digit numbers directly on one line with Split, Criss-Cross, and Negative-Digit shortcuts!',
    methods: [
      {
        id: 'ch19-m1',
        slug: 'm1-direct-split-multiplication',
        methodNumber: '19.1',
        methodName: 'DIRECT SPLIT MULTIPLICATION (& REF 60/70/80)',
        subtitle: 'Split 6 × 27 into (6 × 20) + (6 × 7) = 120 + 42 = 162 in your head!',
        bookPage: 'pp. 185–189',
        difficulty: 2,
        badge: { icon: '⚡', name: 'Left-to-Right Multiplier' },
        visualEngine: 'criss-cross',
        kidIntro: 'For a single digit times a 2-digit number (like 7 × 63), multiply the TENS first from left to right, then add the ONES!',
        steps: [
          { stepNumber: 1, title: 'Split into Tens + Ones', description: 'Break the two-digit number apart: 63 = 60 + 3!', tip: 'Always multiply the big part FIRST!' },
          { stepNumber: 2, title: 'Multiply the Tens', description: '7 × 60 = 420!', tip: '7 × 6 = 42, stick on a 0 → 420!' },
          { stepNumber: 3, title: 'Add the Ones Product', description: '7 × 3 = 21 → 420 + 21 = 441!', tip: 'And for 67 × 67, you can even use Reference (70): 64×70 + 9 = 4,489!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '7 × 63',
            answer: '441',
            visual: { mode: 'split', a: 7, b: 63, tensPart: 420, onesPart: 21, finalAnswer: 441 },
            walkthrough: [
              'Split 63 into 60 + 3!',
              'Tens: 7 × 60 = 420.',
              'Ones: 7 × 3 = 21.',
              'Add: 420 + 21 = 441!'
            ],
            dragChallenge: {
              instruction: 'Split 63 into 60 + 3 to multiply 7 × 63!',
              slots: [
                { id: 'p1', label: '7 × 60', expected: '420', zoneHint: 'Tens product' },
                { id: 'p2', label: '7 × 3', expected: '21', zoneHint: 'Ones product' },
                { id: 'final', label: '420 + 21', expected: '441', zoneHint: 'Final answer' }
              ],
              tiles: ['420', '21', '441', '431', '42'],
              celebration: 'Split & conquered! 7 × 63 = 441!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '6 × 17', answer: '102', hint: '60 + 42 = 102.', solutionSteps: ['6 × 10 = 60.', '6 × 7 = 42.', '60 + 42 = 102.'], targetSeconds: 6 },
          { id: 'ty-2', question: '6 × 27', answer: '162', hint: '120 + 42 = 162.', solutionSteps: ['6 × 20 = 120.', '6 × 7 = 42.', '120 + 42 = 162.'], targetSeconds: 6 },
          { id: 'ty-3', question: '6 × 84', answer: '504', hint: '480 + 24 = 504.', solutionSteps: ['6 × 80 = 480.', '6 × 4 = 24.', '480 + 24 = 504.'], targetSeconds: 7 },
          { id: 'ty-4', question: '8 × 27', answer: '216', hint: '160 + 56 = 216.', solutionSteps: ['8 × 20 = 160.', '8 × 7 = 56.', '160 + 56 = 216.'], targetSeconds: 7 },
          { id: 'ty-5', question: '67 × 67', answer: '4489', hint: 'Ref 70: -3, -3 → 64×70 = 4,480 + 9 = 4,489.', solutionSteps: ['Ref 70: -3 and -3.', '67 - 3 = 64 → 64 × 70 = 4,480.', '3 × 3 = 9 → 4,489.'], targetSeconds: 13 }
        ]
      },
      {
        id: 'ch19-m2',
        slug: 'm2-criss-cross-one-line',
        methodNumber: '19.2',
        methodName: 'CRISS-CROSS ONE-LINE MULTIPLICATION',
        subtitle: 'Vertical, Criss-Cross, Vertical — write the answer to ANY 2×2 multiplication on ONE line!',
        bookPage: 'pp. 189–191',
        difficulty: 3,
        badge: { icon: '⚔️', name: 'Criss-Cross Samurai' },
        visualEngine: 'criss-cross',
        kidIntro: 'The legendary Criss-Cross ("Vertically and Crosswise") trick multiplies ANY two 2-digit numbers on ONE single line with three lightning strokes: |  ✕  | !',
        steps: [
          { stepNumber: 1, title: 'Stroke 1: Right Vertical (|)', description: 'Multiply the ones digits together. Write the ones digit and carry the tens!', tip: 'In 76 × 34: 6 × 4 = 24 → write 4, carry 2!' },
          { stepNumber: 2, title: 'Stroke 2: Criss-Cross (✕)', description: 'Multiply diagonally both ways, add them together, plus the carry!', tip: '(7×4) + (6×3) + carry 2 = 28 + 18 + 2 = 48 → write 8, carry 4!' },
          { stepNumber: 3, title: 'Stroke 3: Left Vertical (|)', description: 'Multiply the tens digits together and add the carry!', tip: '(7×3) + carry 4 = 21 + 4 = 25 → 2,584!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '76 × 34',
            answer: '2584',
            visual: {
              mode: 'criss-cross',
              aTens: 7, aOnes: 6, bTens: 3, bOnes: 4,
              step1Val: 24, step1Digit: 4, carry1: 2,
              step2Val: 48, step2Digit: 8, carry2: 4,
              step3Val: 25,
              finalAnswer: '2584'
            },
            walkthrough: [
              'Multiply 76 × 34 on ONE line using |  ✕  | !',
              'Right Vertical: 6 × 4 = 24 → write 4, carry 2.',
              'Criss-Cross: (7×4) + (6×3) + 2 = 28 + 18 + 2 = 48 → write 8, carry 4.',
              'Left Vertical: (7×3) + 4 = 25 → Answer: 2,584!'
            ],
            dragChallenge: {
              instruction: 'Perform the three strokes (|  ✕  |) for 76 × 34!',
              slots: [
                { id: 'p1', label: 'Right Vertical (6×4)', expected: '24', zoneHint: 'Write 4, carry 2' },
                { id: 'p2', label: 'Criss-Cross + 2', expected: '48', zoneHint: '28 + 18 + 2' },
                { id: 'final', label: 'Left Vertical + 4', expected: '25', zoneHint: '21 + 4 → 2,584!' }
              ],
              tiles: ['24', '48', '25', '46', '21'],
              celebration: 'Samurai precision! 76 × 34 = 2,584!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '23 × 41', answer: '943', hint: '3×1=3; (2×1)+(3×4)=14 (4 c1); 2×4+1=9 → 943.', solutionSteps: ['Ones: 3 × 1 = 3.', 'Cross: 2 + 12 = 14 → 4 (c1).', 'Tens: 8 + 1 = 9 → 943.'], targetSeconds: 11 },
          { id: 'ty-2', question: '32 × 43', answer: '1376', hint: '2×3=6; (3×3)+(2×4)=17 (7 c1); 3×4+1=13 → 1,376.', solutionSteps: ['Ones: 2 × 3 = 6.', 'Cross: 9 + 8 = 17 → 7 (c1).', 'Tens: 12 + 1 = 13 → 1,376.'], targetSeconds: 12 },
          { id: 'ty-3', question: '76 × 34', answer: '2584', hint: '6×4=24 (4 c2); 28+18+2=48 (8 c4); 21+4=25 → 2,584.', solutionSteps: ['Ones: 6×4 = 24 → 4 (c2).', 'Cross: 28 + 18 + 2 = 48 → 8 (c4).', 'Tens: 21 + 4 = 25 → 2,584.'], targetSeconds: 14 },
          { id: 'ty-4', question: '54 × 23', answer: '1242', hint: '4×3=12 (2 c1); 15+8+1=24 (4 c2); 10+2=12 → 1,242.', solutionSteps: ['Ones: 4×3 = 12 → 2 (c1).', 'Cross: 15 + 8 + 1 = 24 → 4 (c2).', 'Tens: 10 + 2 = 12 → 1,242.'], targetSeconds: 12 }
        ]
      },
      {
        id: 'ch19-m3',
        slug: 'm3-direct-multiplication-negative-numbers',
        methodNumber: '19.3',
        methodName: 'DIRECT MULTIPLICATION USING NEGATIVE DIGITS',
        subtitle: 'Turn ugly 79 into (80 - 1) so you only multiply by tiny digits!',
        bookPage: 'pp. 191–194',
        difficulty: 3,
        badge: { icon: '🧊', name: 'Negative-Digit Ninja' },
        visualEngine: 'criss-cross',
        kidIntro: 'Multiplying by 8s and 9s is hard — so rewrite 79 as (80 - 1)! Now 68 × 79 is just (68 × 80) minus (68 × 1)!',
        steps: [
          { stepNumber: 1, title: 'Rewrite the Near-Ten Number', description: 'Turn 79 into (80 - 1), or 69 into (70 - 1), or 78 into (80 - 2)!', tip: 'Only ever multiply by easy numbers!' },
          { stepNumber: 2, title: 'Multiply by the Round Ten', description: '68 × 80 = (60×80 + 8×80) = 4,800 + 640 = 5,440!', tip: 'Or think (70 - 2) × 80 = 5,600 - 160 = 5,440!' },
          { stepNumber: 3, title: 'Subtract the Minus Part!', description: 'Subtract 68 × 1: 5,440 - 68 = 5,372!', tip: '5,440 - 70 + 2 = 5,372!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '68 × 79',
            answer: '5372',
            visual: { mode: 'negative-split', a: 68, b: 79, roundB: 80, negB: -1, tensPart: 5440, onesPart: -68, finalAnswer: 5372 },
            walkthrough: [
              'Rewrite 79 as (80 - 1)!',
              'Multiply 68 × 80 = 5,440.',
              'Multiply 68 × (-1) = -68.',
              'Subtract: 5,440 - 68 = 5,372!'
            ],
            dragChallenge: {
              instruction: 'Use 79 = (80 - 1) to solve 68 × 79!',
              slots: [
                { id: 'p1', label: '68 × 80', expected: '5440', zoneHint: '(70-2) × 80' },
                { id: 'p2', label: '68 × (-1)', expected: '-68', zoneHint: 'Subtract 68' },
                { id: 'final', label: '5,440 - 68', expected: '5372', zoneHint: 'Final answer' }
              ],
              tiles: ['5440', '-68', '5372', '5508', '5362'],
              celebration: 'Cool as ice! 68 × 79 = 5,372!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '64 × 69', answer: '4416', hint: '64 × (70 - 1) = 4,480 - 64 = 4,416.', solutionSteps: ['Rewrite 69 = 70 - 1.', '64 × 70 = 4,480.', '4,480 - 64 = 4,416.'], targetSeconds: 13 },
          { id: 'ty-2', question: '34 × 78', answer: '2652', hint: '34 × (80 - 2) = 2,720 - 68 = 2,652.', solutionSteps: ['Rewrite 78 = 80 - 2.', '34 × 80 = 2,720.', '2,720 - 68 = 2,652.'], targetSeconds: 13 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch20',
    chapterNumber: 20,
    chapterTitle: 'Putting It All into Practice',
    worldId: 'fraction-bonus',
    color: 'from-amber-500 to-rose-500',
    emoji: '🏆',
    summary: 'Spot the BEST trick for every problem and conquer the Mixed Math Genius Arena!',
    methods: [
      {
        id: 'ch20-m1',
        slug: 'm1-math-genius-mixed-practice',
        methodNumber: '20.1',
        methodName: 'STRATEGY PICKER & MATH GENIUS CHALLENGE',
        subtitle: 'Pause for 1 second, pick the fastest trick in your toolbox, and dazzle everyone!',
        bookPage: 'pp. 195–198',
        difficulty: 2,
        badge: { icon: '🏆', name: 'Speed Math Genius' },
        visualEngine: 'bonus-trick',
        kidIntro: 'The real secret of a Speed Math Champion is looking at a problem for 1 second and picking the EASIEST shortcut from your toolbox!',
        steps: [
          { stepNumber: 1, title: 'Spot Special Numbers First', description: 'See ×11? Split & Add! See ×5? ×10 ÷ 2! Ending in 5 squared? n×(n+1) then 25!', tip: 'Special tricks take less than 2 seconds!' },
          { stepNumber: 2, title: 'Check for a Shared Reference', description: 'Both near 10, 20, 50, 100, or 1,000? Use magic circles!', tip: 'One near 10 and one near 80? Use Two References or the .0 trick!' },
          { stepNumber: 3, title: 'Always Double-Check with 9s!', description: 'Take 2 seconds to Cast Out Nines on any big test calculation!', tip: 'Practice a few problems every day while shopping or riding in the car!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Choose Best Trick: 98 × 97',
            answer: '9506 (Ref 100 Circles)',
            visual: { mode: 'strategy', problem: '98 × 97', chosenTrick: 'Reference (100) Circles', steps: ['Circles: -2 and -3', 'Crossways: 97 - 2 = 95 → 9,500', 'Circles: 2 × 3 = 6 → 9,506!'], finalAnswer: '9,506' },
            walkthrough: [
              'Look at 98 × 97: both numbers are super close to 100!',
              'Best trick: Reference (100) circles (-2 and -3).',
              '97 - 2 = 95 → 9,500; 2 × 3 = 6.',
              'Answer: 9,506 — faster than pulling out a phone!'
            ],
            dragChallenge: {
              instruction: 'Match each problem to its FASTEST Speed Math trick!',
              slots: [
                { id: 's0', label: 'Best for 45 × 11', expected: 'Split & Add', zoneHint: '×11 shortcut' },
                { id: 's1', label: 'Best for 97 × 96', expected: 'Ref 100 Circles', zoneHint: 'Near 100' },
                { id: 's2', label: 'Best for 1,000 - 368', expected: 'All from 9, Last 10', zoneHint: 'Power of 10' },
                { id: 's3', label: 'Best for 1/4 + 1/5', expected: 'Unit Fraction Trick', zoneHint: 'Tops are 1' }
              ],
              tiles: ['Split & Add', 'Ref 100 Circles', 'All from 9, Last 10', 'Unit Fraction Trick', 'Long Division'],
              celebration: 'Toolbox mastered! You think like a Speed Math Genius!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '98 × 96', answer: '9408', hint: 'Ref 100: -2, -4 → 9,400 + 8.', solutionSteps: ['Ref 100 circles: -2, -4.', '96 - 2 = 94 → 9,400 + 8 = 9,408.'], targetSeconds: 8 },
          { id: 'ty-2', question: '63 × 11', answer: '693', hint: 'Split & Add: 6 (6+3) 3 = 693.', solutionSteps: ['6 + 3 = 9 → 693.'], targetSeconds: 5 },
          { id: 'ty-3', question: '10,000 - 4,627', answer: '5373', hint: 'All from 9, Last from 10: 9-4=5, 9-6=3, 9-2=7, 10-7=3.', solutionSteps: ['9-4=5, 9-6=3, 9-2=7, 10-7=3 → 5,373.'], targetSeconds: 7 },
          { id: 'ty-4', question: '1/3 + 1/8', answer: '11/24', hint: 'Unit fraction: (3+8)/(3×8) = 11/24.', solutionSteps: ['3 + 8 = 11; 3 × 8 = 24 → 11/24.'], targetSeconds: 6 },
          { id: 'ty-5', question: '52 × 54', answer: '2808', hint: 'Ref 50: +2, +4 → 56×50 = 2,800 + 8 = 2,808.', solutionSteps: ['Ref 50: +2, +4.', '56 ÷ 2 = 28 → 2,800 + 8 = 2,808.'], targetSeconds: 10 },
          { id: 'ty-6', question: '53 ÷ 9 (with remainder)', answer: '5 r8', acceptedAnswers: ['5 r8', '5r8'], hint: '÷9 shortcut: first digit 5, sum 5+3=8 → 5 r8.', solutionSteps: ['Quotient = 5, Remainder = 5 + 3 = 8 → 5 r8.'], targetSeconds: 5 }
        ]
      }
    ]
  },
  {
    chapterId: 'bonus',
    chapterNumber: 'Bonus',
    chapterTitle: 'Bonus Super-Tricks & Practice Sheets (Appendices)',
    worldId: 'fraction-bonus',
    color: 'from-yellow-400 to-amber-600',
    emoji: '🎁',
    summary: 'Unlock secret appendix tricks: Divisibility Tests, Easy Percentages, Estimating, Squaring Ending in 5, & Speed Drills!',
    methods: [
      {
        id: 'bonus-m1',
        slug: 'm1-divisibility-rules',
        methodNumber: 'App. D',
        methodName: 'TESTS FOR DIVISIBILITY (2 THROUGH 13)',
        subtitle: 'Tell instantly if ANY huge number divides evenly by 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, or 13!',
        bookPage: 'Appendix D (pp. 208–212)',
        difficulty: 2,
        badge: { icon: '🔍', name: 'Divisibility X-Ray' },
        visualEngine: 'bonus-trick',
        kidIntro: 'Want X-ray math vision? Spot whether a giant number divides cleanly by 3, 4, 7, 9, 11, or 13 WITHOUT even dividing!',
        steps: [
          { stepNumber: 1, title: 'Rules for 2, 5, 10, 4, 8', description: '2: last digit even. 5: ends in 0 or 5. 10: ends in 0. 4: last 2 digits ÷4. 8: last 3 digits ÷8.', tip: 'Check 1,324 for ÷4: 24 ÷ 4 = 6, YES!' },
          { stepNumber: 2, title: 'Rules for 3, 6, 9, 12', description: '3: digit sum ÷3. 9: digit sum ÷9. 6: passes BOTH 2 & 3! 12: passes BOTH 3 & 4!', tip: 'In 747: 7+4+7 = 18 → divisible by BOTH 3 and 9!' },
          { stepNumber: 3, title: 'Secret Rules for 7, 11, 13!', description: '11: alternating digit sums match (or differ by 11). 7: chop last digit, ×5, add to rest (or ×2, subtract)! 13: chop last digit, ×4, add to rest!', tip: 'Test 161 for ÷7: 16 + (1×5) = 21 → 21 ÷ 7 = 3, YES!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Is 161 divisible by 7?',
            answer: 'Yes! (16 + 1×5 = 21)',
            visual: { mode: 'divisibility', number: '161', divisor: 7, rule: 'Chop last digit (1), multiply by 5, add to rest (16)', steps: ['Split 161 → 16 and last digit 1', 'Multiply last digit by 5: 1 × 5 = 5', 'Add: 16 + 5 = 21 → 21 ÷ 7 = 3 → YES!'], finalAnswer: 'YES (÷7)' },
            walkthrough: [
              'Test if 161 is divisible by 7 using the book’s ×5 trick!',
              'Chop off the last digit (1), leaving 16.',
              'Multiply that chopped digit by 5: 1 × 5 = 5.',
              'Add to the rest: 16 + 5 = 21! Since 7 divides 21, YES — 161 is divisible by 7!'
            ],
            dragChallenge: {
              instruction: 'Use the ×5 divisibility test for 7 on 161!',
              slots: [
                { id: 's0', label: 'Rest of number', expected: '16', zoneHint: 'Drop last digit' },
                { id: 's1', label: 'Last digit × 5', expected: '5', zoneHint: '1 × 5' },
                { id: 's2', label: '16 + 5', expected: '21', zoneHint: 'Check ÷7' },
                { id: 's3', label: 'Divisible by 7?', expected: 'Yes', zoneHint: 'Does 7 divide 21?' }
              ],
              tiles: ['16', '5', '21', 'Yes', 'No', '17'],
              celebration: 'X-Ray vision activated! 161 = 7 × 23!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Is 4,716 divisible by 9? (yes or no)', answer: 'yes', acceptedAnswers: ['yes', 'y', 'true'], hint: 'Sum digits: 4 + 7 + 1 + 6 = 18 (divisible by 9!).', solutionSteps: ['4 + 7 + 1 + 6 = 18.', '18 ÷ 9 = 2 → Yes!'], targetSeconds: 7 },
          { id: 'ty-2', question: 'Is 2,574 divisible by 11? (yes or no)', answer: 'yes', acceptedAnswers: ['yes', 'y', 'true'], hint: 'Alternating sums: (2 + 7 = 9) and (5 + 4 = 9) — equal!', solutionSteps: ['2 + 7 = 9; 5 + 4 = 9.', 'Difference is 0 → Yes!'], targetSeconds: 8 },
          { id: 'ty-3', question: 'Is 169 divisible by 13 using the ×4 rule? (yes or no)', answer: 'yes', acceptedAnswers: ['yes', 'y', 'true'], hint: '16 + (9 × 4) = 16 + 36 = 52 → 52 = 13 × 4 → Yes!', solutionSteps: ['16 + (9 × 4) = 16 + 36 = 52.', '52 ÷ 13 = 4 → Yes!'], targetSeconds: 10 },
          { id: 'ty-4', question: 'Is 3,124 divisible by 4? (yes or no)', answer: 'yes', acceptedAnswers: ['yes', 'y', 'true'], hint: 'Look at the last two digits: 24 ÷ 4 = 6 → Yes!', solutionSteps: ['Last two digits = 24.', '24 ÷ 4 = 6 → Yes!'], targetSeconds: 5 }
        ]
      },
      {
        id: 'bonus-m2',
        slug: 'm2-easy-percentages',
        methodNumber: 'App. G',
        methodName: 'EASY PERCENTAGES',
        subtitle: 'Find 10% (hop 1 dot left) and 1% (hop 2 dots left) to compute ANY percentage fast!',
        bookPage: 'Appendix G (pp. 217–220)',
        difficulty: 2,
        badge: { icon: '💯', name: 'Percent Pro' },
        visualEngine: 'round-adjust',
        kidIntro: 'Percent just means "out of 100"! Find 10% by hopping the decimal 1 spot left — then double it for 20%, triple it for 30%, or halve it for 5%!',
        steps: [
          { stepNumber: 1, title: '10% = Hop Decimal 1 Left', description: '10% of $58 is $5.80! 10% of 2,500 is 250!', tip: '1% = Hop decimal 2 spots left (1% of 485 is 4.85)!' },
          { stepNumber: 2, title: 'Build Any Percent from 10% & 1%', description: 'Want 30% of $58? Just triple 10%: 3 × $5.80 = $17.40!', tip: 'Want 23% of 485? Do (20% = 97) + (3% = 14.55) = 111.55!' },
          { stepNumber: 3, title: 'Score as a Percentage', description: 'Got 32 out of 58 on a test? Divide 32 ÷ 58 × 100 = 55.17%!', tip: 'Multiply the top by 100 first (3,200 ÷ 58)!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '30% of $58',
            answer: '$17.40',
            visual: { mode: 'percent', original: 58, percent: 30, rounded: 5.8, adjust: 3, stepA: '10% of 58 = 5.80', stepB: '3 × 5.80 = 17.40', expression: '3 × (10% of 58)', finalAnswer: 17.4 },
            walkthrough: [
              'Find 30% of $58 in two quick hops!',
              'Step 1: Find 10% by hopping the decimal 1 left → $5.80.',
              'Step 2: 30% is three 10%s → 3 × $5.80 = (3×$6 - 3×$0.20) = $17.40!',
              'Answer: $17.40!'
            ],
            dragChallenge: {
              instruction: 'Find 30% of 58 using the 10% building block!',
              slots: [
                { id: 'rounded', label: '10% of 58', expected: '5.8', zoneHint: 'Hop 1 left' },
                { id: 'partA', label: 'Multiply 10% by', expected: '3', zoneHint: '30% = 3 × 10%' },
                { id: 'partB', label: '3 × 6 minus', expected: '0.6', zoneHint: '3 × 0.2' },
                { id: 'final', label: '30% of 58', expected: '17.4', zoneHint: '18 - 0.6' }
              ],
              tiles: ['5.8', '3', '0.6', '17.4', '16.4', '58'],
              celebration: 'Shopping discount pro! 30% of $58 = $17.40!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '20% of 2,500', answer: '500', hint: '10% = 250; double it = 500!', solutionSteps: ['10% of 2,500 = 250.', '20% = 2 × 250 = 500.'], targetSeconds: 6 },
          { id: 'ty-2', question: '30% of 58', answer: '17.4', acceptedAnswers: ['17.4', '17.40', '$17.40'], hint: '10% = 5.8; 3 × 5.8 = 17.4.', solutionSteps: ['10% = 5.8.', '3 × 5.8 = 17.4.'], targetSeconds: 8 },
          { id: 'ty-3', question: '23% of 485', answer: '111.55', hint: '20% = 97; 3% = 3 × 4.85 = 14.55; 97 + 14.55 = 111.55.', solutionSteps: ['10% = 48.5 → 20% = 97.', '1% = 4.85 → 3% = 14.55.', '97 + 14.55 = 111.55.'], targetSeconds: 15 },
          { id: 'ty-4', question: '32 out of 58 as a percentage (round to 2 d.p.)', answer: '55.17%', acceptedAnswers: ['55.17%', '55.17'], hint: '3,200 ÷ 58 = 55.172... → 55.17%.', solutionSteps: ['32 / 58 × 100 = 3,200 ÷ 58.', '= 55.17%.'], targetSeconds: 18 }
        ]
      },
      {
        id: 'bonus-m3',
        slug: 'm3-quick-estimating',
        methodNumber: 'App. I',
        methodName: 'QUICK ESTIMATING',
        subtitle: 'Round numbers to friendly zeros to know the ballpark answer in 1 second!',
        bookPage: 'Appendix I (pp. 225–227)',
        difficulty: 1,
        badge: { icon: '🔭', name: 'Ballpark Spotter' },
        visualEngine: 'round-adjust',
        kidIntro: 'Before calculating (or typing on a calculator!), round each number to the nearest big ten or hundred so you ALWAYS catch wild mistakes!',
        steps: [
          { stepNumber: 1, title: 'Round Each Number to 1 Nonzero Digit', description: '58 → 60, 399 → 400! 489 → 500, 706 → 700!', tip: 'If one rounds up and one rounds down, the estimate is EXTRA accurate!' },
          { stepNumber: 2, title: 'Multiply the Front Digits', description: '6 × 4 = 24; 5 × 7 = 35!', tip: 'Easy single-digit multiplication!' },
          { stepNumber: 3, title: 'Count All the Zeros!', description: '60 (1 zero) × 400 (2 zeros) → 3 zeros → 24,000!', tip: 'Exact 58 × 399 = 23,142 — right next to 24,000!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Estimate: 58 × 399',
            answer: '24,000',
            visual: { mode: 'estimate', original: 58, addend: 399, rounded: 60, adjust: 400, stepA: '58 ≈ 60 and 399 ≈ 400', stepB: '6 × 4 = 24 + three 0s = 24,000', expression: '60 × 400 ≈ 24,000', finalAnswer: 24000 },
            walkthrough: [
              'Estimate 58 × 399 in a blink!',
              'Round 58 up to 60; round 399 up to 400.',
              'Multiply 6 × 4 = 24.',
              'Attach 1 + 2 = 3 zeros → 24,000!'
            ],
            dragChallenge: {
              instruction: 'Round and estimate 58 × 399!',
              slots: [
                { id: 'rounded', label: '58 rounds to', expected: '60', zoneHint: 'Nearest ten' },
                { id: 'partA', label: '399 rounds to', expected: '400', zoneHint: 'Nearest hundred' },
                { id: 'partB', label: '6 × 4', expected: '24', zoneHint: 'Front digits' },
                { id: 'final', label: 'Estimate (3 zeros)', expected: '24000', zoneHint: '60 × 400' }
              ],
              tiles: ['60', '400', '24', '24000', '2400', '300'],
              celebration: 'Spot-on estimate! About 24,000!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Estimate 58 × 399 (using 60 × 400)', answer: '24000', hint: '60 × 400 = 24,000.', solutionSteps: ['58 ≈ 60; 399 ≈ 400.', '60 × 400 = 24,000.'], targetSeconds: 5 },
          { id: 'ty-2', question: 'Estimate 489 × 706 (using 500 × 700)', answer: '350000', hint: '5 × 7 = 35, plus 4 zeros = 350,000.', solutionSteps: ['489 ≈ 500; 706 ≈ 700.', '500 × 700 = 350,000.'], targetSeconds: 6 },
          { id: 'ty-3', question: 'Estimate 81 × 295 (using 80 × 300)', answer: '24000', hint: '8 × 3 = 24, plus 3 zeros = 24,000.', solutionSteps: ['81 ≈ 80; 295 ≈ 300.', '80 × 300 = 24,000.'], targetSeconds: 6 }
        ]
      },
      {
        id: 'bonus-m4',
        slug: 'm4-squaring-numbers-ending-in-5',
        methodNumber: 'App. J',
        methodName: 'SQUARING NUMBERS ENDING IN 5',
        subtitle: 'Multiply the front part by the NEXT number up, then slap 25 on the end!',
        bookPage: 'Appendix J (pp. 228–230)',
        difficulty: 1,
        badge: { icon: '🌟', name: 'Five-Square Wizard' },
        visualEngine: 'bonus-trick',
        kidIntro: 'Want to square 75 × 75 or 985 × 985 in ONE second? Multiply the front digits by the next number up, then stick 25 on the end!',
        steps: [
          { stepNumber: 1, title: 'Split Off the Ending 5', description: 'Separate the front number from the 5 at the end.', tip: '75 splits into 7 | 5. 135 splits into 13 | 5.' },
          { stepNumber: 2, title: 'Multiply Front × (Front + 1)', description: 'Multiply the front number by ONE MORE than itself!', tip: 'For 75²: 7 × 8 = 56! For 135²: 13 × 14 = 182!' },
          { stepNumber: 3, title: 'Slap 25 on the End!', description: 'The answer ALWAYS ends in 25 (from 5 × 5)!', tip: '56 | 25 → 5,625! And 182 | 25 → 18,225!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '75² (75 × 75)',
            answer: '5625',
            visual: { mode: 'square-5', number: 75, front: 7, nextFront: 8, frontProduct: 56, tail: '25', finalAnswer: '5625' },
            walkthrough: [
              'Square 75 in one second!',
              'Split 75 into front 7 and ending 5.',
              'Multiply 7 × next number (8) = 56.',
              'Slap 25 on the end → 5,625!'
            ],
            dragChallenge: {
              instruction: 'Square 75 in a flash with the Ending-in-5 trick!',
              slots: [
                { id: 's0', label: 'Front digit', expected: '7', zoneHint: 'Before the 5' },
                { id: 's1', label: 'Next number up', expected: '8', zoneHint: '7 + 1' },
                { id: 's2', label: '7 × 8', expected: '56', zoneHint: 'Front product' },
                { id: 's3', label: 'Always ends in', expected: '25', zoneHint: '5 × 5' }
              ],
              tiles: ['7', '8', '56', '25', '49', '15'],
              celebration: 'Five-square magic! 75² = 5,625!'
            }
          },
          {
            id: 'ex-2',
            problem: '135² (135 × 135)',
            answer: '18225',
            visual: { mode: 'square-5', number: 135, front: 13, nextFront: 14, frontProduct: 182, tail: '25', finalAnswer: '18225' },
            walkthrough: [
              'Even 3-digit 135² works! Split into 13 and 5.',
              'Multiply 13 × 14 (use Teen Circles: 170 + 12 = 182!).',
              'Slap 25 on the end!',
              'Answer: 18,225!'
            ],
            dragChallenge: {
              instruction: 'Combine Teen Circles + Ending-in-5 to square 135²!',
              slots: [
                { id: 's0', label: 'Front part', expected: '13', zoneHint: 'Before the 5' },
                { id: 's1', label: 'Next number up', expected: '14', zoneHint: '13 + 1' },
                { id: 's2', label: '13 × 14', expected: '182', zoneHint: 'Teen circles!' },
                { id: 's3', label: 'Ending digits', expected: '25', zoneHint: '5 × 5' }
              ],
              tiles: ['13', '14', '182', '25', '169', '75'],
              celebration: 'Showstopper! 135² = 18,225!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '35² (35 × 35)', answer: '1225', hint: '3 × 4 = 12, then 25 → 1,225.', solutionSteps: ['3 × 4 = 12.', 'Attach 25 → 1,225.'], targetSeconds: 5 },
          { id: 'ty-2', question: '85² (85 × 85)', answer: '7225', hint: '8 × 9 = 72, then 25 → 7,225.', solutionSteps: ['8 × 9 = 72.', 'Attach 25 → 7,225.'], targetSeconds: 5 },
          { id: 'ty-3', question: '115² (115 × 115)', answer: '13225', hint: '11 × 12 = 132, then 25 → 13,225.', solutionSteps: ['11 × 12 = 132.', 'Attach 25 → 13,225.'], targetSeconds: 8 },
          { id: 'ty-4', question: '985² (985 × 985)', answer: '970225', hint: '98 × 99 (Ref 100: -2, -1 → 9,702), then 25 → 970,225!', solutionSteps: ['98 × 99 = 9,702 (Ref 100).', 'Attach 25 → 970,225!'], targetSeconds: 12 }
        ]
      },
      {
        id: 'bonus-m5',
        slug: 'm5-speed-practice-sheets',
        methodNumber: 'App. K',
        methodName: 'PRACTICE SHEETS 1–7 SPEED DRILL',
        subtitle: 'Race the clock through Bill Handley’s classic Speed Practice Sheets!',
        bookPage: 'Appendix K (pp. 231–238)',
        difficulty: 2,
        badge: { icon: '🏁', name: 'Practice Sheet Champion' },
        visualEngine: 'bonus-trick',
        kidIntro: 'Ready for the ultimate speed workout? These drills come straight from Appendix K Practice Sheets 1–7 — try Beat the Calculator mode!',
        steps: [
          { stepNumber: 1, title: 'Warm Up (Ref 10 & 100)', description: 'Start fast with below-10 and below-100 circle multiplications!', tip: 'Visualize the circles in your head without writing!' },
          { stepNumber: 2, title: 'Power Up (Teens & Above/Below)', description: 'Switch seamlessly between plus balloons and mixed signs!', tip: 'Remember: opposite signs SUBTRACT the circle product!' },
          { stepNumber: 3, title: 'Turbo Finish (Ref 20 & 50)', description: 'Double for 20, halve for 50 — race the Calculator Bot!', tip: 'Try to beat your personal best time!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Speed Sheet Combo: 48 × 46',
            answer: '2208',
            visual: { mode: 'strategy', problem: '48 × 46', chosenTrick: 'Reference (50) Drill', steps: ['Circles below 50: -2 and -4', 'Crossways: 46 - 2 = 44 → ×50 = 2,200', 'Circles: 2 × 4 = 8 → 2,208!'], finalAnswer: '2,208' },
            walkthrough: [
              'Practice Sheet 7 style: 48 × 46!',
              'Use Reference (50): circles -2 and -4.',
              '46 - 2 = 44 → half is 22 → 2,200.',
              '2 × 4 = 8 → 2,208!'
            ],
            dragChallenge: {
              instruction: 'Complete the Practice Sheet speed drill for 48 × 46!',
              slots: [
                { id: 's0', label: 'Circle under 48', expected: '-2', zoneHint: '48 - 50' },
                { id: 's1', label: 'Circle under 46', expected: '-4', zoneHint: '46 - 50' },
                { id: 's2', label: '44 × 50', expected: '2200', zoneHint: 'Half of 44, add 00' },
                { id: 's3', label: 'Final Answer', expected: '2208', zoneHint: '2,200 + 8' }
              ],
              tiles: ['-2', '-4', '2200', '2208', '2212', '4400'],
              celebration: 'Checkered flag! 48 × 46 = 2,208!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Sheet 1: 7 × 9', answer: '63', hint: 'Ref 10: -3, -1 → 60 + 3.', solutionSteps: ['60 + 3 = 63.'], targetSeconds: 5 },
          { id: 'ty-2', question: 'Sheet 2: 94 × 98', answer: '9212', hint: 'Ref 100: -6, -2 → 9,200 + 12.', solutionSteps: ['9,200 + 12 = 9,212.'], targetSeconds: 8 },
          { id: 'ty-3', question: 'Sheet 3: 14 × 15', answer: '210', hint: 'Ref 10: +4, +5 → 190 + 20.', solutionSteps: ['190 + 20 = 210.'], targetSeconds: 7 },
          { id: 'ty-4', question: 'Sheet 4: 97 × 112', answer: '10864', hint: 'Ref 100: -3, +12 → 10,900 - 36.', solutionSteps: ['10,900 - 36 = 10,864.'], targetSeconds: 11 },
          { id: 'ty-5', question: 'Sheet 5: 22 × 23', answer: '506', hint: 'Ref 20: +2, +3 → 25×20 = 500 + 6.', solutionSteps: ['500 + 6 = 506.'], targetSeconds: 8 },
          { id: 'ty-6', question: 'Sheet 6: 46 × 48', answer: '2208', hint: 'Ref 50: -4, -2 → 44×50 = 2,200 + 8.', solutionSteps: ['2,200 + 8 = 2,208.'], targetSeconds: 9 },
          { id: 'ty-7', question: 'Sheet 7: 53 × 54', answer: '2862', hint: 'Ref 50: +3, +4 → 57×50 = 2,850 + 12.', solutionSteps: ['2,850 + 12 = 2,862.'], targetSeconds: 10 },
          { id: 'ty-8', question: 'Bonus Sprint: 65²', answer: '4225', hint: '6 × 7 = 42, slap on 25 → 4,225.', solutionSteps: ['6 × 7 = 42 → 4,225.'], targetSeconds: 5 }
        ]
      }
    ]
  }
];
