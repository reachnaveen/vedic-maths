// Chapters 1 to 5 — Complete curriculum, examples, drag-and-drop workshops, and Test Yourself exercises
export const part1Chapters = [
  {
    chapterId: 'ch01',
    chapterNumber: 1,
    chapterTitle: 'Multiplication: Getting Started',
    worldId: 'circle-magic',
    color: 'from-amber-400 to-orange-500',
    emoji: '🌟',
    summary: 'Learn the secret circle trick to multiply numbers up to 100 in seconds!',
    methods: [
      {
        id: 'ch01-m1',
        slug: 'm1-speed-math-below-10',
        methodNumber: '1.1',
        methodName: 'THE SPEED MATHEMATICS METHOD',
        subtitle: 'Multiply numbers just below 10 with magic circles',
        bookPage: 'pp. 4–9',
        difficulty: 1,
        badge: { icon: '🎯', name: 'Circle Starter' },
        visualEngine: 'reference-circles',
        kidIntro: 'Forget memorizing boring times tables! Draw two little circles under the numbers and watch the answer appear like magic.',
        steps: [
          {
            stepNumber: 1,
            title: 'Set Reference Number (10) & Draw Circles',
            description: 'Put reference number (10) on the left and draw a circle underneath each number showing how far below 10 it is.',
            tip: 'For 8, write -2 below 10. For 6, write -4 below 10.'
          },
          {
            stepNumber: 2,
            title: 'Subtract Crossways',
            description: 'Subtract diagonally — either way gives the exact same number!',
            tip: '8 - 4 = 4 (or 6 - 2 = 4). Pick whichever diagonal feels easier!'
          },
          {
            stepNumber: 3,
            title: 'Multiply by the Reference Number (× 10)',
            description: 'Multiply your crossways answer by the reference number 10 (just stick a zero on the end) to get your subtotal!',
            tip: '4 × 10 = 40! That is why 4 becomes the tens place!'
          },
          {
            stepNumber: 4,
            title: 'Multiply the Circles & Add',
            description: 'Multiply the two numbers inside the circles together and add that to your subtotal!',
            tip: '2 × 4 = 8 → 40 + 8 = 48!'
          }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '8 × 6',
            answer: '48',
            visual: {
              a: 8,
              b: 6,
              ref: 10,
              diffA: -2,
              diffB: -4,
              crossResult: 4,
              subtotal: 40,
              circleProduct: 8,
              finalAnswer: 48,
              showRef: true
            },
            walkthrough: [
              'Start with 8 × 6 using Reference Number (10) on the left!',
              'Draw circles below: 8 is 2 below 10 (-2), and 6 is 4 below 10 (-4).',
              'Subtract crossways: 8 - 4 = 4 (or 6 - 2 = 4).',
              'Multiply by Reference Number (10): 4 × 10 = 40!',
              'Multiply the circles (2 × 4 = 8) and add: 40 + 8 = 48!'
            ],
            dragChallenge: {
              instruction: 'Drag the missing numbers into the magic circles, ×10 subtotal, and circle product for 8 × 6!',
              slots: [
                { id: 'diffA', label: 'Circle under 8', expected: '-2', zoneHint: '8 - 10 = ?' },
                { id: 'diffB', label: 'Circle under 6', expected: '-4', zoneHint: '6 - 10 = ?' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '40', zoneHint: '(8 - 4) × 10' },
                { id: 'prod', label: 'Multiply circles', expected: '8', zoneHint: '2 × 4 = ?' }
              ],
              tiles: ['-2', '-4', '40', '8', '60', '6'],
              celebration: 'Woohoo! (4 × 10) + (2 × 4) = 40 + 8 = 48!'
            }
          },
          {
            id: 'ex-2',
            problem: '7 × 8',
            answer: '56',
            visual: {
              a: 7,
              b: 8,
              ref: 10,
              diffA: -3,
              diffB: -2,
              crossResult: 5,
              subtotal: 50,
              circleProduct: 6,
              finalAnswer: 56,
              showRef: true
            },
            walkthrough: [
              'Start with 7 × 8 using Reference Number (10) on the left!',
              '7 is 3 below 10 (-3). 8 is 2 below 10 (-2).',
              'Subtract crossways: 7 - 2 = 5 (or 8 - 3 = 5).',
              'Multiply by Reference Number (10): 5 × 10 = 50!',
              'Multiply the circles (3 × 2 = 6) and add: 50 + 6 = 56!'
            ],
            dragChallenge: {
              instruction: 'Build the circle + Reference (10) solution for 7 × 8!',
              slots: [
                { id: 'diffA', label: 'Circle under 7', expected: '-3', zoneHint: '7 - 10 = ?' },
                { id: 'diffB', label: 'Circle under 8', expected: '-2', zoneHint: '8 - 10 = ?' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '50', zoneHint: '(7 - 2) × 10' },
                { id: 'prod', label: 'Multiply circles', expected: '6', zoneHint: '3 × 2 = ?' }
              ],
              tiles: ['-3', '-2', '50', '6', '40', '5'],
              celebration: 'Spot on! (5 × 10) + (3 × 2) = 50 + 6 = 56!'
            }
          }
        ],
        testYourself: [
          {
            id: 'ty-1',
            question: '9 × 9',
            answer: '81',
            hint: 'Circles below 10: 1 and 1. Crossways: 9 - 1 = 8. Circles: 1 × 1 = 1.',
            solutionSteps: ['9 is 1 below 10; 9 is 1 below 10.', '9 - 1 = 8 (tens digit).', '1 × 1 = 1 (ones digit).', 'Answer: 81.'],
            targetSeconds: 6
          },
          {
            id: 'ty-2',
            question: '8 × 8',
            answer: '64',
            hint: 'Circles below 10: 2 and 2. Crossways: 8 - 2 = 6. Circles: 2 × 2 = 4.',
            solutionSteps: ['8 is 2 below 10; 8 is 2 below 10.', '8 - 2 = 6.', '2 × 2 = 4.', 'Answer: 64.'],
            targetSeconds: 6
          },
          {
            id: 'ty-3',
            question: '7 × 7',
            answer: '49',
            hint: 'Circles below 10: 3 and 3. Crossways: 7 - 3 = 4. Circles: 3 × 3 = 9.',
            solutionSteps: ['7 is 3 below 10; 7 is 3 below 10.', '7 - 3 = 4.', '3 × 3 = 9.', 'Answer: 49.'],
            targetSeconds: 7
          },
          {
            id: 'ty-4',
            question: '7 × 9',
            answer: '63',
            hint: 'Circles below 10: 3 and 1. Crossways: 7 - 1 = 6. Circles: 3 × 1 = 3.',
            solutionSteps: ['7 is 3 below 10; 9 is 1 below 10.', '7 - 1 = 6 (or 9 - 3 = 6).', '3 × 1 = 3.', 'Answer: 63.'],
            targetSeconds: 7
          },
          {
            id: 'ty-5',
            question: '8 × 9',
            answer: '72',
            hint: 'Circles below 10: 2 and 1. Crossways: 8 - 1 = 7. Circles: 2 × 1 = 2.',
            solutionSteps: ['8 is 2 below 10; 9 is 1 below 10.', '8 - 1 = 7.', '2 × 1 = 2.', 'Answer: 72.'],
            targetSeconds: 7
          },
          {
            id: 'ty-6',
            question: '9 × 6',
            answer: '54',
            hint: 'Circles below 10: 1 and 4. Crossways: 6 - 1 = 5. Circles: 1 × 4 = 4.',
            solutionSteps: ['9 is 1 below 10; 6 is 4 below 10.', '6 - 1 = 5 (or 9 - 4 = 5).', '1 × 4 = 4.', 'Answer: 54.'],
            targetSeconds: 7
          },
          {
            id: 'ty-7',
            question: '5 × 9',
            answer: '45',
            hint: 'Circles below 10: 5 and 1. Crossways: 5 - 1 = 4. Circles: 5 × 1 = 5.',
            solutionSteps: ['5 is 5 below 10; 9 is 1 below 10.', '5 - 1 = 4.', '5 × 1 = 5.', 'Answer: 45.'],
            targetSeconds: 7
          },
          {
            id: 'ty-8',
            question: '8 × 7',
            answer: '56',
            hint: 'Circles below 10: 2 and 3. Crossways: 8 - 3 = 5. Circles: 2 × 3 = 6.',
            solutionSteps: ['8 is 2 below 10; 7 is 3 below 10.', '8 - 3 = 5.', '2 × 3 = 6.', 'Answer: 56.'],
            targetSeconds: 7
          }
        ]
      },
      {
        id: 'ch01-m2',
        slug: 'm2-multiplying-below-100',
        methodNumber: '1.2',
        methodName: 'MULTIPLYING NUMBERS JUST BELOW 100',
        subtitle: 'Beat a calculator on big numbers like 96 × 97!',
        bookPage: 'pp. 9–12',
        difficulty: 1,
        badge: { icon: '⚡', name: 'Calculator Beater' },
        visualEngine: 'reference-circles',
        kidIntro: 'Ready to amaze your friends? The exact same circle trick works on numbers near 100 — and you can beat a calculator!',
        steps: [
          {
            stepNumber: 1,
            title: 'Set Reference (100) & Circles Below',
            description: 'Put reference number (100) on the left and write how far below 100 each number is.',
            tip: '96 is -4 below 100. 97 is -3 below 100.'
          },
          {
            stepNumber: 2,
            title: 'Subtract Crossways',
            description: 'Subtract diagonally to get your starting number.',
            tip: '96 - 3 = 93 (or 97 - 4 = 93).'
          },
          {
            stepNumber: 3,
            title: 'Multiply by Reference Number (× 100)',
            description: 'Multiply your crossways answer by 100 (attach two zeros) to get your subtotal!',
            tip: '93 × 100 = 9,300!'
          },
          {
            stepNumber: 4,
            title: 'Multiply the Circles & Add!',
            description: 'Multiply the two small circle numbers and add them to your subtotal!',
            tip: '4 × 3 = 12 → 9,300 + 12 = 9,312! Beat the calculator!'
          }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '96 × 97',
            answer: '9312',
            visual: {
              a: 96,
              b: 97,
              ref: 100,
              diffA: -4,
              diffB: -3,
              crossResult: 93,
              subtotal: 9300,
              circleProduct: 12,
              finalAnswer: 9312,
              showRef: true
            },
            walkthrough: [
              'Start with 96 × 97 using Reference Number (100)!',
              '96 is -4 below 100. 97 is -3 below 100.',
              'Subtract crossways: 96 - 3 = 93.',
              'Multiply by Reference Number (100): 93 × 100 = 9,300!',
              'Multiply circles (4 × 3 = 12) and add: 9,300 + 12 = 9,312!'
            ],
            dragChallenge: {
              instruction: 'Beat the calculator! Drag the circles, ×100 subtotal, and circle product for 96 × 97.',
              slots: [
                { id: 'diffA', label: 'Circle under 96', expected: '-4', zoneHint: '96 - 100' },
                { id: 'diffB', label: 'Circle under 97', expected: '-3', zoneHint: '97 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '9300', zoneHint: '(96 - 3) × 100' },
                { id: 'prod', label: 'Circle product', expected: '12', zoneHint: '4 × 3' }
              ],
              tiles: ['-4', '-3', '9300', '12', '9400', '7'],
              celebration: 'Lightning fast! 9,300 + 12 = 9,312!'
            }
          },
          {
            id: 'ex-2',
            problem: '98 × 95',
            answer: '9310',
            visual: {
              a: 98,
              b: 95,
              ref: 100,
              diffA: -2,
              diffB: -5,
              crossResult: 93,
              subtotal: 9300,
              circleProduct: 10,
              finalAnswer: 9310,
              showRef: true
            },
            walkthrough: [
              'Start with 98 × 95 using Reference Number (100)!',
              '98 is -2 below 100. 95 is -5 below 100.',
              'Subtract diagonally: 95 - 2 = 93 (or 98 - 5 = 93).',
              'Multiply by Reference Number (100): 93 × 100 = 9,300!',
              'Multiply circles (2 × 5 = 10) and add: 9,300 + 10 = 9,310!'
            ],
            dragChallenge: {
              instruction: 'Drag tiles to solve 98 × 95 with Reference (100)!',
              slots: [
                { id: 'diffA', label: 'Circle under 98', expected: '-2', zoneHint: '98 - 100' },
                { id: 'diffB', label: 'Circle under 95', expected: '-5', zoneHint: '95 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '9300', zoneHint: '(95 - 2) × 100' },
                { id: 'prod', label: 'Circle product', expected: '10', zoneHint: '2 × 5' }
              ],
              tiles: ['-2', '-5', '9300', '10', '9200', '7'],
              celebration: 'You beat the calculator! 9,300 + 10 = 9,310!'
            }
          },
          {
            id: 'ex-3',
            problem: '96 × 96',
            answer: '9216',
            visual: {
              a: 96,
              b: 96,
              ref: 100,
              diffA: -4,
              diffB: -4,
              crossResult: 92,
              subtotal: 9200,
              circleProduct: 16,
              finalAnswer: 9216,
              showRef: true
            },
            walkthrough: [
              'Squaring 96 × 96 with Reference Number (100)!',
              'Both 96s are -4 below 100.',
              'Subtract crossways: 96 - 4 = 92.',
              'Multiply by Reference Number (100): 92 × 100 = 9,200!',
              'Multiply circles (4 × 4 = 16) and add: 9,200 + 16 = 9,216!'
            ],
            dragChallenge: {
              instruction: 'Solve 96 × 96 by dragging the circles and ×100 subtotal!',
              slots: [
                { id: 'diffA', label: 'Circle under 96', expected: '-4', zoneHint: '96 - 100' },
                { id: 'diffB', label: 'Circle under 96', expected: '-4', zoneHint: '96 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '9200', zoneHint: '(96 - 4) × 100' },
                { id: 'prod', label: 'Circle product', expected: '16', zoneHint: '4 × 4' }
              ],
              tiles: ['-4', '-4', '9200', '16', '9000', '8'],
              celebration: 'Awesome squaring! 9,200 + 16 = 9,216!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '96 × 96', answer: '9216', hint: 'Circles: 4 and 4. 96 - 4 = 92; 4 × 4 = 16.', solutionSteps: ['100 - 96 = 4 (both circles).', '96 - 4 = 92.', '4 × 4 = 16.', 'Answer: 9,216.'], targetSeconds: 9 },
          { id: 'ty-2', question: '97 × 95', answer: '9215', hint: 'Circles: 3 and 5. 95 - 3 = 92; 3 × 5 = 15.', solutionSteps: ['Circles: 3 and 5.', '95 - 3 = 92.', '3 × 5 = 15.', 'Answer: 9,215.'], targetSeconds: 9 },
          { id: 'ty-3', question: '95 × 95', answer: '9025', hint: 'Circles: 5 and 5. 95 - 5 = 90; 5 × 5 = 25.', solutionSteps: ['Circles: 5 and 5.', '95 - 5 = 90.', '5 × 5 = 25.', 'Answer: 9,025.'], targetSeconds: 9 },
          { id: 'ty-4', question: '98 × 95', answer: '9310', hint: 'Circles: 2 and 5. 95 - 2 = 93; 2 × 5 = 10.', solutionSteps: ['Circles: 2 and 5.', '95 - 2 = 93.', '2 × 5 = 10.', 'Answer: 9,310.'], targetSeconds: 9 },
          { id: 'ty-5', question: '98 × 94', answer: '9212', hint: 'Circles: 2 and 6. 94 - 2 = 92; 2 × 6 = 12.', solutionSteps: ['Circles: 2 and 6.', '94 - 2 = 92.', '2 × 6 = 12.', 'Answer: 9,212.'], targetSeconds: 9 },
          { id: 'ty-6', question: '97 × 94', answer: '9118', hint: 'Circles: 3 and 6. 94 - 3 = 91; 3 × 6 = 18.', solutionSteps: ['Circles: 3 and 6.', '94 - 3 = 91.', '3 × 6 = 18.', 'Answer: 9,118.'], targetSeconds: 10 },
          { id: 'ty-7', question: '98 × 92', answer: '9016', hint: 'Circles: 2 and 8. 92 - 2 = 90; 2 × 8 = 16.', solutionSteps: ['Circles: 2 and 8.', '92 - 2 = 90.', '2 × 8 = 16.', 'Answer: 9,016.'], targetSeconds: 10 },
          { id: 'ty-8', question: '97 × 93', answer: '9021', hint: 'Circles: 3 and 7. 93 - 3 = 90; 3 × 7 = 21.', solutionSteps: ['Circles: 3 and 7.', '93 - 3 = 90.', '3 × 7 = 21.', 'Answer: 9,021.'], targetSeconds: 10 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch02',
    chapterNumber: 2,
    chapterTitle: 'Using a Reference Number',
    worldId: 'circle-magic',
    color: 'from-sky-400 to-blue-600',
    emoji: '🧭',
    summary: 'Unlock reference numbers (10 and 100) and even double-circle multiplication!',
    methods: [
      {
        id: 'ch02-m1',
        slug: 'm1-reference-number-10',
        methodNumber: '2.1',
        methodName: 'USING 10 AS A REFERENCE NUMBER',
        subtitle: 'Handle tricky two-digit circle products like 6 × 7 effortlessly!',
        bookPage: 'pp. 13–16',
        difficulty: 1,
        badge: { icon: '🔟', name: 'Ref-10 Explorer' },
        visualEngine: 'reference-circles',
        kidIntro: 'What happens when the two circles multiply to a two-digit number, like 4 × 3 = 12? Reference number (10) makes it crystal clear!',
        steps: [
          { stepNumber: 1, title: 'Write (10) on the Left', description: 'Put the reference number (10) in a circle to the left of your problem.', tip: '10 is super easy to multiply by — just put a zero on the end!' },
          { stepNumber: 2, title: 'Draw Minus Circles Below', description: 'Because the numbers are below 10, draw circles underneath with minus signs.', tip: '6 is -4 below 10; 7 is -3 below 10.' },
          { stepNumber: 3, title: 'Crossways × Reference 10', description: 'Subtract crossways, then multiply that result by 10 to get your subtotal.', tip: '6 - 3 = 3, and 3 × 10 = 30!' },
          { stepNumber: 4, title: 'Add the Circle Product', description: 'Multiply the circle numbers and ADD them to your subtotal!', tip: '4 × 3 = 12, then 30 + 12 = 42!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '6 × 7',
            answer: '42',
            visual: { a: 6, b: 7, ref: 10, diffA: -4, diffB: -3, crossResult: 3, subtotal: 30, circleProduct: 12, finalAnswer: 42, showRef: true },
            walkthrough: [
              'Write reference number (10) to the left of 6 × 7.',
              '6 is 4 below 10 (-4). 7 is 3 below 10 (-3).',
              'Subtract crossways: 6 - 3 = 3. Multiply by ref 10 → 30.',
              'Multiply circles: 4 × 3 = 12. Add to subtotal: 30 + 12 = 42!'
            ],
            dragChallenge: {
              instruction: 'Use Reference Number (10) to solve 6 × 7!',
              slots: [
                { id: 'diffA', label: 'Circle under 6', expected: '-4', zoneHint: '6 - 10' },
                { id: 'diffB', label: 'Circle under 7', expected: '-3', zoneHint: '7 - 10' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '30', zoneHint: '(6 - 3) × 10' },
                { id: 'prod', label: 'Circle product', expected: '12', zoneHint: '4 × 3' }
              ],
              tiles: ['-4', '-3', '30', '12', '40', '7'],
              celebration: 'Boom! 30 + 12 = 42 — two-digit circle products are easy!'
            }
          },
          {
            id: 'ex-2',
            problem: '7 × 8',
            answer: '56',
            visual: { a: 7, b: 8, ref: 10, diffA: -3, diffB: -2, crossResult: 5, subtotal: 50, circleProduct: 6, finalAnswer: 56, showRef: true },
            walkthrough: [
              'Write reference number (10) beside 7 × 8.',
              '7 is -3 below 10, and 8 is -2 below 10.',
              'Crossways: 7 - 2 = 5. Multiply by 10 → 50.',
              'Multiply circles: 3 × 2 = 6. Add: 50 + 6 = 56!'
            ],
            dragChallenge: {
              instruction: 'Drag each piece to solve 7 × 8 with Reference (10)!',
              slots: [
                { id: 'diffA', label: 'Circle under 7', expected: '-3', zoneHint: '7 - 10' },
                { id: 'diffB', label: 'Circle under 8', expected: '-2', zoneHint: '8 - 10' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '50', zoneHint: '(7 - 2) × 10' },
                { id: 'prod', label: 'Circle product', expected: '6', zoneHint: '3 × 2' }
              ],
              tiles: ['-3', '-2', '50', '6', '60', '5'],
              celebration: 'Brilliant! 50 + 6 = 56!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '6 × 7', answer: '42', hint: 'Ref 10: -4, -3. (6-3)×10 = 30; 4×3 = 12; 30+12.', solutionSteps: ['Circles: -4 and -3.', 'Crossways: 6 - 3 = 3 → ×10 = 30.', 'Circles: 4 × 3 = 12.', '30 + 12 = 42.'], targetSeconds: 8 },
          { id: 'ty-2', question: '7 × 5', answer: '35', hint: 'Ref 10: -3, -5. (5-3)×10 = 20; 3×5 = 15; 20+15.', solutionSteps: ['Circles: -3 and -5.', '5 - 3 = 2 → ×10 = 20.', '3 × 5 = 15.', '20 + 15 = 35.'], targetSeconds: 8 },
          { id: 'ty-3', question: '8 × 5', answer: '40', hint: 'Ref 10: -2, -5. (5-2)×10 = 30; 2×5 = 10; 30+10.', solutionSteps: ['Circles: -2 and -5.', '5 - 2 = 3 → ×10 = 30.', '2 × 5 = 10.', '30 + 10 = 40.'], targetSeconds: 8 },
          { id: 'ty-4', question: '8 × 4', answer: '32', hint: 'Ref 10: -2, -6. (4-2)×10 = 20; 2×6 = 12; 20+12.', solutionSteps: ['Circles: -2 and -6.', '4 - 2 = 2 → ×10 = 20.', '2 × 6 = 12.', '20 + 12 = 32.'], targetSeconds: 8 },
          { id: 'ty-5', question: '3 × 8', answer: '24', hint: 'Ref 10: -7, -2. (3-2)×10 = 10; 7×2 = 14; 10+14.', solutionSteps: ['Circles: -7 and -2.', '3 - 2 = 1 → ×10 = 10.', '7 × 2 = 14.', '10 + 14 = 24.'], targetSeconds: 9 },
          { id: 'ty-6', question: '6 × 5', answer: '30', hint: 'Ref 10: -4, -5. (5-4)×10 = 10; 4×5 = 20; 10+20.', solutionSteps: ['Circles: -4 and -5.', '5 - 4 = 1 → ×10 = 10.', '4 × 5 = 20.', '10 + 20 = 30.'], targetSeconds: 8 }
        ]
      },
      {
        id: 'ch02-m2',
        slug: 'm2-reference-number-100',
        methodNumber: '2.2',
        methodName: 'USING 100 AS A REFERENCE NUMBER',
        subtitle: 'Never get tripped up by zeros like 98 × 98 = 9,604!',
        bookPage: 'pp. 16–18',
        difficulty: 1,
        badge: { icon: '💯', name: 'Century Ace' },
        visualEngine: 'reference-circles',
        kidIntro: 'When you multiply by reference (100), you get two zeros at the end — so adding a single digit like 4 gives 9,604 automatically!',
        steps: [
          { stepNumber: 1, title: 'Set Reference (100)', description: 'Write (100) to the left and draw minus circles below both numbers.', tip: '98 is -2 below 100.' },
          { stepNumber: 2, title: 'Subtract Crossways', description: 'Subtract diagonally to get the hundreds value.', tip: '98 - 2 = 96.' },
          { stepNumber: 3, title: 'Multiply by 100', description: 'Attach two zeros to make your subtotal.', tip: '96 × 100 = 9,600!' },
          { stepNumber: 4, title: 'Add the Circle Product', description: 'Multiply the circle numbers and add to the subtotal.', tip: '2 × 2 = 4, and 9,600 + 4 = 9,604 (not 964!).' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '98 × 98',
            answer: '9604',
            visual: { a: 98, b: 98, ref: 100, diffA: -2, diffB: -2, crossResult: 96, subtotal: 9600, circleProduct: 4, finalAnswer: 9604, showRef: true },
            walkthrough: [
              'Use reference number (100) for 98 × 98.',
              'Both 98s are -2 below 100.',
              'Subtract crossways: 98 - 2 = 96. Multiply by 100 → 9,600.',
              'Multiply circles: 2 × 2 = 4. Add: 9,600 + 4 = 9,604!'
            ],
            dragChallenge: {
              instruction: 'Watch that zero! Drag the right tiles for 98 × 98 with Reference (100).',
              slots: [
                { id: 'diffA', label: 'Circle under 98', expected: '-2', zoneHint: '98 - 100' },
                { id: 'diffB', label: 'Circle under 98', expected: '-2', zoneHint: '98 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '9600', zoneHint: '96 × 100' },
                { id: 'prod', label: 'Circle product', expected: '4', zoneHint: '2 × 2' }
              ],
              tiles: ['-2', '-2', '9600', '4', '960', '8'],
              celebration: 'Zero-trap dodged! 9,600 + 4 = 9,604!'
            }
          },
          {
            id: 'ex-2',
            problem: '96 × 97',
            answer: '9312',
            visual: { a: 96, b: 97, ref: 100, diffA: -4, diffB: -3, crossResult: 93, subtotal: 9300, circleProduct: 12, finalAnswer: 9312, showRef: true },
            walkthrough: [
              'Write (100) to the left of 96 × 97.',
              'Circles below: -4 and -3.',
              'Crossways: 96 - 3 = 93 → ×100 = 9,300.',
              'Circles: 4 × 3 = 12 → 9,300 + 12 = 9,312!'
            ],
            dragChallenge: {
              instruction: 'Solve 96 × 97 using Reference (100)!',
              slots: [
                { id: 'diffA', label: 'Circle under 96', expected: '-4', zoneHint: '96 - 100' },
                { id: 'diffB', label: 'Circle under 97', expected: '-3', zoneHint: '97 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '9300', zoneHint: '93 × 100' },
                { id: 'prod', label: 'Circle product', expected: '12', zoneHint: '4 × 3' }
              ],
              tiles: ['-4', '-3', '9300', '12', '9200', '7'],
              celebration: 'Spot on! 9,300 + 12 = 9,312!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '96 × 96', answer: '9216', hint: 'Ref 100: -4, -4. 9,200 + 16.', solutionSteps: ['Circles: -4, -4.', '96 - 4 = 92 → 9,200.', '4 × 4 = 16.', '9,200 + 16 = 9,216.'], targetSeconds: 9 },
          { id: 'ty-2', question: '97 × 97', answer: '9409', hint: 'Ref 100: -3, -3. 9,400 + 9 = 9,409 (remember the 0!).', solutionSteps: ['Circles: -3, -3.', '97 - 3 = 94 → 9,400.', '3 × 3 = 9.', '9,400 + 9 = 9,409.'], targetSeconds: 9 },
          { id: 'ty-3', question: '99 × 99', answer: '9801', hint: 'Ref 100: -1, -1. 9,800 + 1 = 9,801.', solutionSteps: ['Circles: -1, -1.', '99 - 1 = 98 → 9,800.', '1 × 1 = 1.', '9,800 + 1 = 9,801.'], targetSeconds: 8 },
          { id: 'ty-4', question: '95 × 95', answer: '9025', hint: 'Ref 100: -5, -5. 9,000 + 25.', solutionSteps: ['Circles: -5, -5.', '95 - 5 = 90 → 9,000.', '5 × 5 = 25.', '9,000 + 25 = 9,025.'], targetSeconds: 9 },
          { id: 'ty-5', question: '98 × 97', answer: '9506', hint: 'Ref 100: -2, -3. 9,500 + 6 = 9,506.', solutionSteps: ['Circles: -2, -3.', '97 - 2 = 95 → 9,500.', '2 × 3 = 6.', '9,500 + 6 = 9,506.'], targetSeconds: 9 }
        ]
      },
      {
        id: 'ch02-m3',
        slug: 'm3-double-multiplication',
        methodNumber: '2.3',
        methodName: 'DOUBLE MULTIPLICATION',
        subtitle: 'Stack a second pair of circles when the first circles are tricky to multiply!',
        bookPage: 'pp. 18–20',
        difficulty: 2,
        badge: { icon: '🫧', name: 'Double Bubble Pro' },
        visualEngine: 'reference-circles',
        kidIntro: 'What if you forget 8 × 6 when solving 92 × 94? Just draw a SECOND row of circles underneath to solve 8 × 6 too!',
        steps: [
          { stepNumber: 1, title: 'First Row (Ref 100)', description: 'Write (100) and find how far each number is below 100.', tip: '92 is -8 and 94 is -6.' },
          { stepNumber: 2, title: 'Crossways Subtotal', description: 'Subtract crossways and multiply by 100.', tip: '92 - 6 = 86 → 8,600!' },
          { stepNumber: 3, title: 'Second Row (Ref 10)', description: 'Draw mini circles below 8 and 6 using reference (10): -2 and -4!', tip: '8 - 4 = 4 (tens), 2 × 4 = 8 (ones) → 48!' },
          { stepNumber: 4, title: 'Combine Both Results', description: 'Add the mini-circle result (48) to your subtotal (8,600)!', tip: '8,600 + 48 = 8,648!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '92 × 94',
            answer: '8648',
            visual: {
              a: 92, b: 94, ref: 100, diffA: -8, diffB: -6, crossResult: 86, subtotal: 8600, circleProduct: 48, finalAnswer: 8648, showRef: true,
              nested: { a: 8, b: 6, ref: 10, diffA: -2, diffB: -4, result: 48 }
            },
            walkthrough: [
              'Start 92 × 94 with Reference (100). Circles: -8 and -6.',
              'Crossways: 92 - 6 = 86 → ×100 = 8,600.',
              'Need 8 × 6? Draw nested Ref (10) circles: -2 and -4 → (8-4)×10 + (2×4) = 48!',
              'Add together: 8,600 + 48 = 8,648!'
            ],
            dragChallenge: {
              instruction: 'Use Double Multiplication to solve 92 × 94!',
              slots: [
                { id: 'diffA', label: 'Circle under 92', expected: '-8', zoneHint: '92 - 100' },
                { id: 'diffB', label: 'Circle under 94', expected: '-6', zoneHint: '94 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '8600', zoneHint: '(92 - 6) × 100' },
                { id: 'prod', label: 'Nested 8 × 6 result', expected: '48', zoneHint: 'Mini circles -2, -4 → 48' }
              ],
              tiles: ['-8', '-6', '8600', '48', '8800', '42'],
              celebration: 'Double-bubble mastery! 92 × 94 = 8,648!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '92 × 94', answer: '8648', hint: 'Ref 100: -8, -6 → 8,600. Nested 8×6 (Ref 10: -2, -4) = 48.', solutionSteps: ['Ref 100 circles: -8 and -6.', '92 - 6 = 86 → 8,600.', '8 × 6 = 48 (nested circles -2, -4).', '8,600 + 48 = 8,648.'], targetSeconds: 12 },
          { id: 'ty-2', question: '93 × 92', answer: '8556', hint: 'Ref 100: -7, -8 → 8,500. Nested 7×8 = 56.', solutionSteps: ['Circles: -7 and -8.', '93 - 8 = 85 → 8,500.', '7 × 8 = 56 (nested -3, -2).', '8,500 + 56 = 8,556.'], targetSeconds: 12 },
          { id: 'ty-3', question: '91 × 93', answer: '8463', hint: 'Ref 100: -9, -7 → 8,400. Nested 9×7 = 63.', solutionSteps: ['Circles: -9 and -7.', '91 - 7 = 84 → 8,400.', '9 × 7 = 63.', '8,400 + 63 = 8,463.'], targetSeconds: 12 },
          { id: 'ty-4', question: '94 × 93', answer: '8742', hint: 'Ref 100: -6, -7 → 8,700. Nested 6×7 = 42.', solutionSteps: ['Circles: -6 and -7.', '94 - 7 = 87 → 8,700.', '6 × 7 = 42.', '8,700 + 42 = 8,742.'], targetSeconds: 12 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch03',
    chapterNumber: 3,
    chapterTitle: 'Numbers Above the Reference Number',
    worldId: 'circle-magic',
    color: 'from-emerald-400 to-teal-600',
    emoji: '🎈',
    summary: 'Float circles ABOVE the numbers to multiply teens, numbers over 100, and eighties!',
    methods: [
      {
        id: 'ch03-m1',
        slug: 'm1-multiplying-teens-ref-10',
        methodNumber: '3.1',
        methodName: 'MULTIPLYING NUMBERS IN THE TEENS',
        subtitle: 'Put plus circles ABOVE the numbers and ADD crossways!',
        bookPage: 'pp. 21–24',
        difficulty: 1,
        badge: { icon: '🎈', name: 'Teen Balloonist' },
        visualEngine: 'reference-circles',
        kidIntro: 'When numbers are ABOVE 10, the circles float above like balloons with + signs — and we ADD crossways instead of subtracting!',
        steps: [
          { stepNumber: 1, title: 'Float Circles Above', description: 'Because the numbers are bigger than 10, draw circles ABOVE them with plus signs (+).', tip: '13 is +3 above 10; 15 is +5 above 10.' },
          { stepNumber: 2, title: 'Add Crossways', description: 'Add diagonally! Either diagonal gives the same number.', tip: '13 + 5 = 18 (or 15 + 3 = 18).' },
          { stepNumber: 3, title: 'Multiply by Reference 10', description: 'Multiply your crossways sum by 10 (stick a zero on the end).', tip: '18 × 10 = 180!' },
          { stepNumber: 4, title: 'Add the Circle Product', description: 'Multiply the numbers in the balloon circles and add to 180!', tip: '3 × 5 = 15 → 180 + 15 = 195!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '13 × 15',
            answer: '195',
            visual: { a: 13, b: 15, ref: 10, diffA: 3, diffB: 5, crossResult: 18, subtotal: 180, circleProduct: 15, finalAnswer: 195, showRef: true },
            walkthrough: [
              'Write (10) beside 13 × 15. Both numbers are above 10!',
              'Draw balloon circles ABOVE: +3 over 13, and +5 over 15.',
              'Add crossways: 13 + 5 = 18. Multiply by 10 → 180.',
              'Multiply circles: 3 × 5 = 15. Add: 180 + 15 = 195!'
            ],
            dragChallenge: {
              instruction: 'Float the plus-balloon tiles above 13 × 15!',
              slots: [
                { id: 'diffA', label: 'Balloon above 13', expected: '+3', zoneHint: '13 - 10' },
                { id: 'diffB', label: 'Balloon above 15', expected: '+5', zoneHint: '15 - 10' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '180', zoneHint: '(13 + 5) × 10' },
                { id: 'prod', label: 'Circle product', expected: '15', zoneHint: '3 × 5' }
              ],
              tiles: ['+3', '+5', '180', '15', '160', '8'],
              celebration: 'Up, up, and away! 13 × 15 = 195!'
            }
          },
          {
            id: 'ex-2',
            problem: '12 × 17',
            answer: '204',
            visual: { a: 12, b: 17, ref: 10, diffA: 2, diffB: 7, crossResult: 19, subtotal: 190, circleProduct: 14, finalAnswer: 204, showRef: true },
            walkthrough: [
              'Reference (10) with 12 × 17.',
              'Balloons above: +2 and +7.',
              'Add crossways: 12 + 7 = 19 → ×10 = 190.',
              'Multiply circles: 2 × 7 = 14 → 190 + 14 = 204!'
            ],
            dragChallenge: {
              instruction: 'Solve 12 × 17 with above-10 balloons!',
              slots: [
                { id: 'diffA', label: 'Balloon above 12', expected: '+2', zoneHint: '12 - 10' },
                { id: 'diffB', label: 'Balloon above 17', expected: '+7', zoneHint: '17 - 10' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '190', zoneHint: '(12 + 7) × 10' },
                { id: 'prod', label: 'Circle product', expected: '14', zoneHint: '2 × 7' }
              ],
              tiles: ['+2', '+7', '190', '14', '170', '9'],
              celebration: 'Superstar! 190 + 14 = 204!'
            }
          },
          {
            id: 'ex-3',
            problem: '13 × 21',
            answer: '273',
            visual: { a: 13, b: 21, ref: 10, diffA: 3, diffB: 11, crossResult: 24, subtotal: 240, circleProduct: 33, finalAnswer: 273, showRef: true },
            walkthrough: [
              'Even 13 × 21 works with Reference (10)!',
              'Balloons above: +3 and +11.',
              'Add crossways: 21 + 3 = 24 → ×10 = 240.',
              'Multiply circles: 3 × 11 = 33 → 240 + 33 = 273!'
            ],
            dragChallenge: {
              instruction: 'Stretch Ref (10) to solve 13 × 21!',
              slots: [
                { id: 'diffA', label: 'Balloon above 13', expected: '+3', zoneHint: '13 - 10' },
                { id: 'diffB', label: 'Balloon above 21', expected: '+11', zoneHint: '21 - 10' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '240', zoneHint: '(21 + 3) × 10' },
                { id: 'prod', label: 'Circle product', expected: '33', zoneHint: '3 × 11' }
              ],
              tiles: ['+3', '+11', '240', '33', '230', '14'],
              celebration: 'Awesome stretch! 240 + 33 = 273!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '12 × 15', answer: '180', hint: '+2, +5 → 170 + 10.', solutionSteps: ['+2 and +5.', '15 + 2 = 17 → 170.', '2 × 5 = 10.', '170 + 10 = 180.'], targetSeconds: 8 },
          { id: 'ty-2', question: '13 × 14', answer: '182', hint: '+3, +4 → 170 + 12.', solutionSteps: ['+3 and +4.', '14 + 3 = 17 → 170.', '3 × 4 = 12.', '170 + 12 = 182.'], targetSeconds: 8 },
          { id: 'ty-3', question: '12 × 12', answer: '144', hint: '+2, +2 → 140 + 4.', solutionSteps: ['+2 and +2.', '12 + 2 = 14 → 140.', '2 × 2 = 4.', '140 + 4 = 144.'], targetSeconds: 7 },
          { id: 'ty-4', question: '13 × 13', answer: '169', hint: '+3, +3 → 160 + 9.', solutionSteps: ['+3 and +3.', '13 + 3 = 16 → 160.', '3 × 3 = 9.', '160 + 9 = 169.'], targetSeconds: 7 },
          { id: 'ty-5', question: '12 × 14', answer: '168', hint: '+2, +4 → 160 + 8.', solutionSteps: ['+2 and +4.', '14 + 2 = 16 → 160.', '2 × 4 = 8.', '160 + 8 = 168.'], targetSeconds: 8 },
          { id: 'ty-6', question: '12 × 16', answer: '192', hint: '+2, +6 → 180 + 12.', solutionSteps: ['+2 and +6.', '16 + 2 = 18 → 180.', '2 × 6 = 12.', '180 + 12 = 192.'], targetSeconds: 8 },
          { id: 'ty-7', question: '14 × 14', answer: '196', hint: '+4, +4 → 180 + 16.', solutionSteps: ['+4 and +4.', '14 + 4 = 18 → 180.', '4 × 4 = 16.', '180 + 16 = 196.'], targetSeconds: 9 },
          { id: 'ty-8', question: '15 × 15', answer: '225', hint: '+5, +5 → 200 + 25.', solutionSteps: ['+5 and +5.', '15 + 5 = 20 → 200.', '5 × 5 = 25.', '200 + 25 = 225.'], targetSeconds: 8 },
          { id: 'ty-9', question: '12 × 18', answer: '216', hint: '+2, +8 → 200 + 16.', solutionSteps: ['+2 and +8.', '18 + 2 = 20 → 200.', '2 × 8 = 16.', '200 + 16 = 216.'], targetSeconds: 8 },
          { id: 'ty-10', question: '16 × 14', answer: '224', hint: '+6, +4 → 200 + 24.', solutionSteps: ['+6 and +4.', '16 + 4 = 20 → 200.', '6 × 4 = 24.', '200 + 24 = 224.'], targetSeconds: 9 }
        ]
      },
      {
        id: 'ch03-m2',
        slug: 'm2-multiplying-above-100',
        methodNumber: '3.2',
        methodName: 'MULTIPLYING NUMBERS ABOVE 100',
        subtitle: 'Multiply huge three-digit numbers like 113 × 102 in your head!',
        bookPage: 'pp. 24–26',
        difficulty: 2,
        badge: { icon: '🚀', name: 'Rocket Multiplier' },
        visualEngine: 'reference-circles',
        kidIntro: '113 × 102 looks scary, right? With Reference (100), it is just 115 hundred plus 26 — 11,526 in two seconds!',
        steps: [
          { stepNumber: 1, title: 'Use Reference (100)', description: 'Write + circles ABOVE both numbers showing how much over 100 they are.', tip: '113 is +13; 102 is +2.' },
          { stepNumber: 2, title: 'Add Crossways', description: 'Add diagonally to get the hundreds.', tip: '113 + 2 = 115.' },
          { stepNumber: 3, title: 'Multiply by 100', description: 'Add two zeros: 115 becomes 11,500.', tip: 'Say "eleven thousand five hundred" in your mind!' },
          { stepNumber: 4, title: 'Add Circle Product', description: 'Multiply 13 × 2 = 26 and add it on!', tip: '11,500 + 26 = 11,526!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '113 × 102',
            answer: '11526',
            visual: { a: 113, b: 102, ref: 100, diffA: 13, diffB: 2, crossResult: 115, subtotal: 11500, circleProduct: 26, finalAnswer: 11526, showRef: true },
            walkthrough: [
              'Set Reference (100) for 113 × 102.',
              'Balloons above: +13 and +2.',
              'Add crossways: 113 + 2 = 115 → ×100 = 11,500.',
              'Multiply circles: 13 × 2 = 26 → 11,500 + 26 = 11,526!'
            ],
            dragChallenge: {
              instruction: 'Launch 113 × 102 into orbit with Reference (100)!',
              slots: [
                { id: 'diffA', label: 'Balloon above 113', expected: '+13', zoneHint: '113 - 100' },
                { id: 'diffB', label: 'Balloon above 102', expected: '+2', zoneHint: '102 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '11500', zoneHint: '(113 + 2) × 100' },
                { id: 'prod', label: 'Circle product', expected: '26', zoneHint: '13 × 2' }
              ],
              tiles: ['+13', '+2', '11500', '26', '11400', '15'],
              celebration: 'Blast off! 113 × 102 = 11,526!'
            }
          },
          {
            id: 'ex-2',
            problem: '16 × 16',
            answer: '256',
            visual: { a: 16, b: 16, ref: 10, diffA: 6, diffB: 6, crossResult: 22, subtotal: 220, circleProduct: 36, finalAnswer: 256, showRef: true },
            walkthrough: [
              'Solving 16 × 16 in your head with Ref (10)!',
              'Balloons above: +6 and +6.',
              'Add crossways: 16 + 6 = 22 → ×10 = 220.',
              'Multiply circles: 6 × 6 = 36 → 220 + 36 = 256!'
            ],
            dragChallenge: {
              instruction: 'Do the book’s mental-math challenge: 16 × 16!',
              slots: [
                { id: 'diffA', label: 'Balloon above 16', expected: '+6', zoneHint: '16 - 10' },
                { id: 'diffB', label: 'Balloon above 16', expected: '+6', zoneHint: '16 - 10' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '220', zoneHint: '(16 + 6) × 10' },
                { id: 'prod', label: 'Circle product', expected: '36', zoneHint: '6 × 6' }
              ],
              tiles: ['+6', '+6', '220', '36', '210', '12'],
              celebration: 'Brain power! 16 × 16 = 256!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '104 × 106', answer: '11024', hint: 'Ref 100: +4, +6 → 11,000 + 24.', solutionSteps: ['+4 and +6.', '104 + 6 = 110 → 11,000.', '4 × 6 = 24.', 'Answer: 11,024.'], targetSeconds: 9 },
          { id: 'ty-2', question: '107 × 103', answer: '11021', hint: 'Ref 100: +7, +3 → 11,000 + 21.', solutionSteps: ['+7 and +3.', '107 + 3 = 110 → 11,000.', '7 × 3 = 21.', 'Answer: 11,021.'], targetSeconds: 9 },
          { id: 'ty-3', question: '112 × 104', answer: '11648', hint: 'Ref 100: +12, +4 → 11,600 + 48.', solutionSteps: ['+12 and +4.', '112 + 4 = 116 → 11,600.', '12 × 4 = 48.', 'Answer: 11,648.'], targetSeconds: 10 },
          { id: 'ty-4', question: '108 × 108', answer: '11664', hint: 'Ref 100: +8, +8 → 11,600 + 64.', solutionSteps: ['+8 and +8.', '108 + 8 = 116 → 11,600.', '8 × 8 = 64.', 'Answer: 11,664.'], targetSeconds: 10 },
          { id: 'ty-5', question: '109 × 105', answer: '11445', hint: 'Ref 100: +9, +5 → 11,400 + 45.', solutionSteps: ['+9 and +5.', '109 + 5 = 114 → 11,400.', '9 × 5 = 45.', 'Answer: 11,445.'], targetSeconds: 10 }
        ]
      },
      {
        id: 'ch03-m3',
        slug: 'm3-double-multiplication-eighties',
        methodNumber: '3.3',
        methodName: 'DOUBLE MULTIPLICATION IN THE EIGHTIES',
        subtitle: 'Combine below-100 circles with teen multiplication!',
        bookPage: 'pp. 26–28',
        difficulty: 2,
        badge: { icon: '🏆', name: 'Eighties Champion' },
        visualEngine: 'reference-circles',
        kidIntro: 'Now combine your superpowers! For 88 × 84, the circles below 100 are teens (12 and 16) — which you already know how to multiply fast!',
        steps: [
          { stepNumber: 1, title: 'Circles Below 100', description: 'Find how far below 100 each eighty-something number is.', tip: '88 is -12; 84 is -16.' },
          { stepNumber: 2, title: 'Crossways × 100', description: 'Subtract diagonally and multiply by 100.', tip: '84 - 12 = 72 → 7,200!' },
          { stepNumber: 3, title: 'Teen Trick on the Circles', description: 'Multiply 12 × 16 using Reference (10) above circles (+2, +6)!', tip: '16 + 2 = 18 → 180 + 12 = 192!' },
          { stepNumber: 4, title: 'Add Subtotal + Teen Product', description: 'Add 192 onto 7,200!', tip: '7,200 + 192 = 7,392!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '88 × 84',
            answer: '7392',
            visual: {
              a: 88, b: 84, ref: 100, diffA: -12, diffB: -16, crossResult: 72, subtotal: 7200, circleProduct: 192, finalAnswer: 7392, showRef: true,
              nested: { a: 12, b: 16, ref: 10, diffA: 2, diffB: 6, result: 192 }
            },
            walkthrough: [
              'Start 88 × 84 with Reference (100). Circles below: -12 and -16.',
              'Subtract crossways: 84 - 12 = 72 → ×100 = 7,200.',
              'Multiply 12 × 16 with Ref (10) balloons (+2, +6): 180 + 12 = 192.',
              'Combine: 7,200 + 192 = 7,392!'
            ],
            dragChallenge: {
              instruction: 'Combine Ref (100) and Teen Balloons to conquer 88 × 84!',
              slots: [
                { id: 'diffA', label: 'Circle under 88', expected: '-12', zoneHint: '88 - 100' },
                { id: 'diffB', label: 'Circle under 84', expected: '-16', zoneHint: '84 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '7200', zoneHint: '(84 - 12) × 100' },
                { id: 'prod', label: 'Nested 12 × 16', expected: '192', zoneHint: '180 + 12' }
              ],
              tiles: ['-12', '-16', '7200', '192', '7400', '182'],
              celebration: 'Double-level genius! 88 × 84 = 7,392!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '87 × 86', answer: '7482', hint: 'Ref 100: -13, -14 → 7,300. Teen 13×14 = 182. 7,300 + 182.', solutionSteps: ['Circles: -13 and -14.', '87 - 14 = 73 → 7,300.', '13 × 14 = 182.', '7,300 + 182 = 7,482.'], targetSeconds: 15 },
          { id: 'ty-2', question: '88 × 88', answer: '7744', hint: 'Ref 100: -12, -12 → 7,600. Teen 12×12 = 144.', solutionSteps: ['Circles: -12 and -12.', '88 - 12 = 76 → 7,600.', '12 × 12 = 144.', '7,600 + 144 = 7,744.'], targetSeconds: 14 },
          { id: 'ty-3', question: '88 × 87', answer: '7656', hint: 'Ref 100: -12, -13 → 7,500. Teen 12×13 = 156.', solutionSteps: ['Circles: -12 and -13.', '88 - 13 = 75 → 7,500.', '12 × 13 = 156.', '7,500 + 156 = 7,656.'], targetSeconds: 15 },
          { id: 'ty-4', question: '88 × 85', answer: '7480', hint: 'Ref 100: -12, -15 → 7,300. Teen 12×15 = 180.', solutionSteps: ['Circles: -12 and -15.', '88 - 15 = 73 → 7,300.', '12 × 15 = 180.', '7,300 + 180 = 7,480.'], targetSeconds: 15 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch04',
    chapterNumber: 4,
    chapterTitle: 'Multiplying Above & Below the Reference',
    worldId: 'circle-magic',
    color: 'from-violet-400 to-purple-600',
    emoji: '⚖️',
    summary: 'Mix one circle below and one balloon above — then SUBTRACT the circle product!',
    methods: [
      {
        id: 'ch04-m1',
        slug: 'm1-above-and-below-reference',
        methodNumber: '4.1',
        methodName: 'ONE ABOVE & ONE BELOW THE REFERENCE',
        subtitle: 'Follow the sign of the circle, and subtract the circle product!',
        bookPage: 'pp. 29–33',
        difficulty: 2,
        badge: { icon: '⚖️', name: 'Balance Wizard' },
        visualEngine: 'reference-circles',
        kidIntro: 'What if one number is BELOW 100 (like 97) and the other is ABOVE 100 (like 125)? One circle goes below (-), one floats above (+), and we SUBTRACT their product!',
        steps: [
          { stepNumber: 1, title: 'One Below (-), One Above (+)', description: 'Put a minus circle below the smaller number and a plus balloon above the larger number.', tip: '97 gets -3 below; 125 gets +25 above.' },
          { stepNumber: 2, title: 'Follow the Sign Crossways', description: 'Either subtract the minus circle OR add the plus balloon diagonally — both match!', tip: '125 - 3 = 122, and 97 + 25 = 122! Pick the easier one!' },
          { stepNumber: 3, title: 'Multiply by Reference', description: 'Multiply your crossways answer by the reference number (100 or 10).', tip: '122 × 100 = 12,200.' },
          { stepNumber: 4, title: 'SUBTRACT the Circle Product', description: 'A plus times a minus is MINUS! Subtract the circle product from the subtotal.', tip: 'Shortcut for subtracting 75: subtract 100, then add back 25! 12,200 - 100 + 25 = 12,125!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '97 × 125',
            answer: '12125',
            visual: { a: 97, b: 125, ref: 100, diffA: -3, diffB: 25, crossResult: 122, subtotal: 12200, circleProduct: -75, finalAnswer: 12125, showRef: true },
            walkthrough: [
              'Reference (100) sits right between 97 and 125!',
              '97 gets -3 below; 125 gets +25 above.',
              'Crossways (pick the easy way!): 125 - 3 = 122 → ×100 = 12,200.',
              'Circles: (-3) × (+25) = -75. Subtract: 12,200 - 75 = 12,125!'
            ],
            dragChallenge: {
              instruction: 'Balance one below and one above for 97 × 125!',
              slots: [
                { id: 'diffA', label: 'Circle under 97', expected: '-3', zoneHint: '97 - 100' },
                { id: 'diffB', label: 'Balloon above 125', expected: '+25', zoneHint: '125 - 100' },
                { id: 'subtotal', label: 'Crossways × 100', expected: '12200', zoneHint: '(125 - 3) × 100' },
                { id: 'prod', label: 'Subtract circle product', expected: '-75', zoneHint: '-3 × 25' }
              ],
              tiles: ['-3', '+25', '12200', '-75', '+75', '12800'],
              celebration: 'Perfect balance! 12,200 - 75 = 12,125!'
            }
          },
          {
            id: 'ex-2',
            problem: '8 × 42',
            answer: '336',
            visual: { a: 8, b: 42, ref: 10, diffA: -2, diffB: 32, crossResult: 40, subtotal: 400, circleProduct: -64, finalAnswer: 336, showRef: true },
            walkthrough: [
              'Try Reference (10) on 8 × 42!',
              '8 gets -2 below; 42 gets +32 above.',
              'Easy crossways: 42 - 2 = 40 → ×10 = 400.',
              'Circles: (-2) × (+32) = -64. Subtract: 400 - 64 = 336!'
            ],
            dragChallenge: {
              instruction: 'Solve 8 × 42 using one below and one above Reference (10)!',
              slots: [
                { id: 'diffA', label: 'Circle under 8', expected: '-2', zoneHint: '8 - 10' },
                { id: 'diffB', label: 'Balloon above 42', expected: '+32', zoneHint: '42 - 10' },
                { id: 'subtotal', label: 'Crossways × 10', expected: '400', zoneHint: '(42 - 2) × 10' },
                { id: 'prod', label: 'Subtract circle product', expected: '-64', zoneHint: '-2 × 32' }
              ],
              tiles: ['-2', '+32', '400', '-64', '+64', '380'],
              celebration: 'Magic! 400 - 64 = 336!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '98 × 145', answer: '14210', hint: 'Ref 100: -2, +45 → 14,300 - 90.', solutionSteps: ['Circles: -2 and +45.', '145 - 2 = 143 → 14,300.', '2 × 45 = 90 (subtract!).', '14,300 - 90 = 14,210.'], targetSeconds: 12 },
          { id: 'ty-2', question: '98 × 125', answer: '12250', hint: 'Ref 100: -2, +25 → 12,300 - 50.', solutionSteps: ['Circles: -2 and +25.', '125 - 2 = 123 → 12,300.', '2 × 25 = 50 (subtract!).', '12,300 - 50 = 12,250.'], targetSeconds: 11 },
          { id: 'ty-3', question: '95 × 120', answer: '11400', hint: 'Ref 100: -5, +20 → 11,500 - 100.', solutionSteps: ['Circles: -5 and +20.', '120 - 5 = 115 → 11,500.', '5 × 20 = 100 (subtract!).', '11,500 - 100 = 11,400.'], targetSeconds: 11 },
          { id: 'ty-4', question: '96 × 125', answer: '12000', hint: 'Ref 100: -4, +25 → 12,100 - 100.', solutionSteps: ['Circles: -4 and +25.', '125 - 4 = 121 → 12,100.', '4 × 25 = 100 (subtract!).', '12,100 - 100 = 12,000.'], targetSeconds: 11 },
          { id: 'ty-5', question: '98 × 146', answer: '14308', hint: 'Ref 100: -2, +46 → 14,400 - 92.', solutionSteps: ['Circles: -2 and +46.', '146 - 2 = 144 → 14,400.', '2 × 46 = 92 (subtract!).', '14,400 - 92 = 14,308.'], targetSeconds: 13 },
          { id: 'ty-6', question: '9 × 15', answer: '135', hint: 'Ref 10: -1, +5 → 140 - 5.', solutionSteps: ['Circles: -1 and +5.', '15 - 1 = 14 → 140.', '1 × 5 = 5 (subtract!).', '140 - 5 = 135.'], targetSeconds: 8 },
          { id: 'ty-7', question: '8 × 12', answer: '96', hint: 'Ref 10: -2, +2 → 100 - 4.', solutionSteps: ['Circles: -2 and +2.', '12 - 2 = 10 → 100.', '2 × 2 = 4 (subtract!).', '100 - 4 = 96.'], targetSeconds: 7 },
          { id: 'ty-8', question: '7 × 12', answer: '84', hint: 'Ref 10: -3, +2 → 90 - 6.', solutionSteps: ['Circles: -3 and +2.', '12 - 3 = 9 → 90.', '3 × 2 = 6 (subtract!).', '90 - 6 = 84.'], targetSeconds: 8 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch05',
    chapterNumber: 5,
    chapterTitle: 'Checking Your Answers',
    worldId: 'math-detective',
    color: 'from-rose-400 to-pink-600',
    emoji: '🕵️',
    summary: 'Become a Math Detective! Catch sneaky mistakes in seconds with Substitute Numbers and Casting Out Nines.',
    methods: [
      {
        id: 'ch05-m1',
        slug: 'm1-substitute-numbers',
        methodNumber: '5.1',
        methodName: 'SUBSTITUTE NUMBERS (DIGIT SUM CHECK)',
        subtitle: 'Shrink big numbers into single-digit clues to verify any multiplication!',
        bookPage: 'pp. 34–38',
        difficulty: 1,
        badge: { icon: '🔎', name: 'Clue Finder' },
        visualEngine: 'casting-nines',
        kidIntro: 'Never hand in a wrong answer again! Shrink every number down to a tiny 1-digit "substitute" by adding its digits together.',
        steps: [
          { stepNumber: 1, title: 'Add the Digits of Each Factor', description: 'Sum the digits of the first number until you get a single digit. Do the same for the second number.', tip: '12 → 1 + 2 = 3. 14 → 1 + 4 = 5.' },
          { stepNumber: 2, title: 'Multiply the Substitutes', description: 'Multiply your two tiny substitute digits together (and sum digits again if over 9!).', tip: '3 × 5 = 15 → 1 + 5 = 6.' },
          { stepNumber: 3, title: 'Find the Answer’s Substitute', description: 'Sum the digits of your big answer down to one digit.', tip: '168 → 1 + 6 + 8 = 15 → 1 + 5 = 6.' },
          { stepNumber: 4, title: 'Compare Clues!', description: 'If both single digits match, your answer passes the check! If they disagree, there is definitely a mistake.', tip: '6 matches 6 — Case Closed! ✓' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Check: 12 × 14 = 168',
            answer: '6 = 6 (Correct)',
            visual: {
              operation: '×',
              leftNum: '12',
              rightNum: '14',
              claimedAnswer: '168',
              leftSub: 3,
              rightSub: 5,
              combinedSub: 6,
              answerSub: 6,
              isCorrect: true,
              castPairs: []
            },
            walkthrough: [
              'Let’s check if 12 × 14 = 168 is right!',
              'Substitute for 12: 1 + 2 = 3. Substitute for 14: 1 + 4 = 5.',
              'Multiply substitutes: 3 × 5 = 15 → 1 + 5 = 6.',
              'Answer 168: 1 + 6 + 8 = 15 → 1 + 5 = 6. 6 = 6, it checks out!'
            ],
            dragChallenge: {
              instruction: 'Detective work! Drag the right substitute digits to check 12 × 14 = 168.',
              slots: [
                { id: 'leftSub', label: 'Sub for 12', expected: '3', zoneHint: '1 + 2' },
                { id: 'rightSub', label: 'Sub for 14', expected: '5', zoneHint: '1 + 4' },
                { id: 'combinedSub', label: '3 × 5 reduced', expected: '6', zoneHint: '15 → 1 + 5' },
                { id: 'answerSub', label: 'Sub for 168', expected: '6', zoneHint: '1 + 6 + 8 → ?' }
              ],
              tiles: ['3', '5', '6', '6', '4', '8'],
              celebration: 'Case solved! 6 matches 6!'
            }
          },
          {
            id: 'ex-2',
            problem: 'Check: 14 × 14 = 196',
            answer: '7 = 7 (Correct)',
            visual: {
              operation: '×',
              leftNum: '14',
              rightNum: '14',
              claimedAnswer: '196',
              leftSub: 5,
              rightSub: 5,
              combinedSub: 7,
              answerSub: 7,
              isCorrect: true,
              castPairs: ['9']
            },
            walkthrough: [
              'Check 14 × 14 = 196 using substitute numbers.',
              '14 → 1 + 4 = 5 (both factors have substitute 5).',
              'Multiply substitutes: 5 × 5 = 25 → 2 + 5 = 7.',
              '196 → 1 + 9 + 6 = 16 → 1 + 6 = 7. Match!'
            ],
            dragChallenge: {
              instruction: 'Verify 14 × 14 = 196 with substitute digits!',
              slots: [
                { id: 'leftSub', label: 'Sub for 14', expected: '5', zoneHint: '1 + 4' },
                { id: 'rightSub', label: 'Sub for 14', expected: '5', zoneHint: '1 + 4' },
                { id: 'combinedSub', label: '5 × 5 reduced', expected: '7', zoneHint: '25 → 2 + 5' },
                { id: 'answerSub', label: 'Sub for 196', expected: '7', zoneHint: '1 + 9 + 6 → ?' }
              ],
              tiles: ['5', '5', '7', '7', '6', '9'],
              celebration: 'Detective badge earned! 7 matches 7!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Find the substitute digit of 13 × 15 (and verify 195)', answer: '6', acceptedAnswers: ['6', '6=6', 'correct'], hint: '13→4, 15→6. 4×6=24→6. 195→1+9+5=15→6.', solutionSteps: ['13 → 4; 15 → 6.', '4 × 6 = 24 → 2 + 4 = 6.', '195 → 1 + 9 + 5 = 15 → 6.', 'Substitute check = 6!'], targetSeconds: 10 },
          { id: 'ty-2', question: 'Find the substitute digit of 23 × 21 (= 483)', answer: '6', acceptedAnswers: ['6', '6=6', 'correct'], hint: '23→5, 21→3. 5×3=15→6. 4+8+3=15→6.', solutionSteps: ['23 → 5; 21 → 3.', '5 × 3 = 15 → 6.', '483 → 4 + 8 + 3 = 15 → 6.'], targetSeconds: 10 },
          { id: 'ty-3', question: 'Is 16 × 14 = 234 right or wrong? (Check with substitutes)', answer: 'wrong', acceptedAnswers: ['wrong', 'no', 'false', 'incorrect'], hint: '16→7, 14→5. 7×5=35→8. But 2+3+4=9! (True answer is 224.)', solutionSteps: ['16 → 7; 14 → 5.', '7 × 5 = 35 → 8.', '234 → 2 + 3 + 4 = 9 (≠ 8!).', 'Wrong! The real answer is 224.'], targetSeconds: 12 },
          { id: 'ty-4', question: 'Is 96 × 97 = 9,312 right or wrong?', answer: 'right', acceptedAnswers: ['right', 'yes', 'true', 'correct'], hint: '96→6, 97→7. 6×7=42→6. 9+3+1+2=15→6.', solutionSteps: ['96 → 6; 97 → 7.', '6 × 7 = 42 → 6.', '9,312 → 3 + 1 + 2 = 6.', 'Right!'], targetSeconds: 12 }
        ]
      },
      {
        id: 'ch05-m2',
        slug: 'm2-casting-out-nines',
        methodNumber: '5.2',
        methodName: 'CASTING OUT NINES SHORTCUT',
        subtitle: 'Zap every 9 and every pair that adds to 9 — they act like zero!',
        bookPage: 'pp. 38–42',
        difficulty: 2,
        badge: { icon: '💥', name: 'Nine Zapper' },
        visualEngine: 'casting-nines',
        kidIntro: 'Here is a mind-blowing secret: whenever you add 9 to a digit sum, it comes right back to the same digit! So you can ZAP every 9 and every pair adding to 9!',
        steps: [
          { stepNumber: 1, title: 'Zap Every 9', description: 'Cross out any digit 9 immediately — it counts as 0!', tip: 'In 89,045, zap the 9 right away!' },
          { stepNumber: 2, title: 'Zap Pairs Adding to 9', description: 'Cross out any digits that add to 9 (like 4+5, 3+6, 2+7, 1+8)!', tip: 'In 89,045, zap 4 and 5 too — only 8 is left!' },
          { stepNumber: 3, title: 'Multiply Remaining Digits', description: 'Multiply the leftover substitute digits (if everything vanished, the substitute is 0!).', tip: 'Anything times 0 is 0!' },
          { stepNumber: 4, title: 'Catch Mistakes Fast', description: 'Zap 9s in the claimed answer. If the leftover digit does not match, you caught a bug!', tip: 'In 456 × 831 = 368,936, left gives 0, answer gives 8 — caught!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Check: 137 × 456 = 62,472',
            answer: '3 = 3 (Correct)',
            visual: {
              operation: '×',
              leftNum: '137',
              rightNum: '456',
              claimedAnswer: '62472',
              leftSub: 2,
              rightSub: 6,
              combinedSub: 3,
              answerSub: 3,
              isCorrect: true,
              castPairs: ['4+5', '2+7']
            },
            walkthrough: [
              'Let’s zap nines in 137 × 456 = 62,472!',
              '137 → 1+3+7=11 → 2. In 456, zap 4+5=9, leaving 6!',
              'Multiply substitutes: 2 × 6 = 12 → 1+2 = 3.',
              'In 62,472, zap 2+7=9! Leftover: 6+4+2=12 → 3. Match!'
            ],
            dragChallenge: {
              instruction: 'Zap the 9s and drag the surviving substitutes for 137 × 456 = 62,472!',
              slots: [
                { id: 'leftSub', label: 'Sub for 137', expected: '2', zoneHint: '1 + 3 + 7 = 11 → ?' },
                { id: 'rightSub', label: 'Sub for 456 (zap 4+5)', expected: '6', zoneHint: 'Zap 4+5, left with ?' },
                { id: 'combinedSub', label: '2 × 6 reduced', expected: '3', zoneHint: '12 → 1 + 2' },
                { id: 'answerSub', label: 'Sub for 62,472', expected: '3', zoneHint: 'Zap 2+7, then 6+4+2 → ?' }
              ],
              tiles: ['2', '6', '3', '3', '9', '5'],
              celebration: 'Nine-Zapper victory! 3 = 3!'
            }
          },
          {
            id: 'ex-2',
            problem: 'Catch the Bug: 456 × 831 = 368,936',
            answer: '0 ≠ 8 (Wrong! Fix: 378,936)',
            visual: {
              operation: '×',
              leftNum: '456',
              rightNum: '831',
              claimedAnswer: '368936',
              leftSub: 6,
              rightSub: 3,
              combinedSub: 0,
              answerSub: 8,
              isCorrect: false,
              castPairs: ['4+5', '8+1', '3+6', '9']
            },
            walkthrough: [
              'Detective alert! Check 456 × 831 = 368,936.',
              '456: zap 4+5 → 6. 831: zap 8+1 → 3.',
              'Multiply: 6 × 3 = 18 → zap 1+8 = 9 → 0!',
              'In 368,936: zap 3+6, zap 9, zap 3+6 → leaves 8! 0 ≠ 8 — MISTAKE CAUGHT! (Real answer: 378,936 → 0!)'
            ],
            dragChallenge: {
              instruction: 'Catch the bug in 456 × 831 = 368,936!',
              slots: [
                { id: 'leftSub', label: 'Sub for 456', expected: '6', zoneHint: 'Zap 4+5' },
                { id: 'rightSub', label: 'Sub for 831', expected: '3', zoneHint: 'Zap 8+1' },
                { id: 'combinedSub', label: '6 × 3 (cast out 9)', expected: '0', zoneHint: '18 → 9 → 0' },
                { id: 'answerSub', label: 'Leftover in 368,936', expected: '8', zoneHint: 'Zap 3+6, 9, 3+6' }
              ],
              tiles: ['6', '3', '0', '8', '1', '4'],
              celebration: 'Bug busted! 0 ≠ 8 — changing 6 to 7 makes 378,936!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Cast out 9s to find the substitute of 89,045', answer: '8', hint: 'Zap 9 and zap 4+5. Only 8 remains!', solutionSteps: ['Zap 9.', 'Zap 4 + 5 = 9.', '0 + 8 = 8.'], targetSeconds: 8 },
          { id: 'ty-2', question: 'Cast out 9s to find the substitute of 12,345,678', answer: '0', acceptedAnswers: ['0', '9'], hint: 'Pair up: 1+8, 2+7, 3+6, 4+5 — every single digit zaps!', solutionSteps: ['1+8=9, 2+7=9, 3+6=9, 4+5=9.', 'Everything zaps → 0!'], targetSeconds: 10 },
          { id: 'ty-3', question: 'Is 456 × 831 = 378,936 right or wrong?', answer: 'right', acceptedAnswers: ['right', 'yes', 'true', 'correct'], hint: '456→6, 831→3, 6×3=18→0. In 378,936: zap 3+6, 9, and 3+7+8=18→0!', solutionSteps: ['456 → 6; 831 → 3; 6×3=18 → 0.', '378,936: zap 9, 3+6, then 7+8+3=18 → 0.', '0 = 0 — Right!'], targetSeconds: 12 },
          { id: 'ty-4', question: 'Is 234 × 198 = 46,322 right or wrong?', answer: 'wrong', acceptedAnswers: ['wrong', 'no', 'false', 'incorrect'], hint: '234→0 (2+3+4=9), so answer must give 0. Check 4+6+3+2+2=17→8 ≠ 0!', solutionSteps: ['234 → 2+3+4=9 → 0.', 'Product substitute must be 0.', '46,322 → 4+6+3+2+2=17 → 8 ≠ 0.', 'Wrong! (Real answer: 46,332.)'], targetSeconds: 12 }
        ]
      }
    ]
  }
];
