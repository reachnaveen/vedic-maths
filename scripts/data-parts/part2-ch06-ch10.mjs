// Chapters 6 to 10 — Any Reference Number, Lower Numbers, Multiply by 11, Decimals, Two Reference Numbers
export const part2Chapters = [
  {
    chapterId: 'ch06',
    chapterNumber: 6,
    chapterTitle: 'Multiplication Using Any Reference Number',
    worldId: 'reference-master',
    color: 'from-cyan-400 to-teal-600',
    emoji: '🎯',
    summary: 'Master Reference 20, 50, 200, 500, 1,000 — plus lightning-fast Doubling and Halving!',
    methods: [
      {
        id: 'ch06-m1',
        slug: 'm1-reference-number-20',
        methodNumber: '6.1',
        methodName: 'USING 20 AS A REFERENCE NUMBER',
        subtitle: 'Multiply by 20 fast: double the number, then stick a zero on the end!',
        bookPage: 'pp. 43–48',
        difficulty: 2,
        badge: { icon: '✌️', name: 'Ref-20 Ace' },
        visualEngine: 'reference-circles',
        kidIntro: 'To multiply by 20, just multiply by 2 and then by 10! Now numbers in the 20s and 30s are just as easy as the teens!',
        steps: [
          { stepNumber: 1, title: 'Write (20) as Reference', description: 'Put (20) on the left and draw + balloons above or - circles below.', tip: '23 is +3 above 20; 21 is +1 above 20.' },
          { stepNumber: 2, title: 'Combine Crossways', description: 'Add (for + balloons) or subtract (for - circles) diagonally.', tip: '23 + 1 = 24.' },
          { stepNumber: 3, title: 'Multiply by 20 (×2 then ×10)', description: 'Double your crossways number, then attach a zero!', tip: '24 × 2 = 48 → ×10 = 480!' },
          { stepNumber: 4, title: 'Combine Circle Product', description: 'Add (same signs) or subtract (opposite signs) the product of the circles!', tip: '3 × 1 = 3 → 480 + 3 = 483!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '23 × 21',
            answer: '483',
            visual: { a: 23, b: 21, ref: 20, diffA: 3, diffB: 1, crossResult: 24, subtotal: 480, circleProduct: 3, finalAnswer: 483, showRef: true },
            walkthrough: [
              'Use Reference (20) for 23 × 21.',
              'Balloons above: +3 and +1.',
              'Crossways: 23 + 1 = 24. Double it (48), ×10 → 480!',
              'Circles: 3 × 1 = 3. Add: 480 + 3 = 483!'
            ],
            dragChallenge: {
              instruction: 'Use Reference (20) to solve 23 × 21!',
              slots: [
                { id: 'diffA', label: 'Balloon above 23', expected: '+3', zoneHint: '23 - 20' },
                { id: 'diffB', label: 'Balloon above 21', expected: '+1', zoneHint: '21 - 20' },
                { id: 'subtotal', label: 'Crossways × 20', expected: '480', zoneHint: '24 × 2 × 10' },
                { id: 'prod', label: 'Circle product', expected: '3', zoneHint: '3 × 1' }
              ],
              tiles: ['+3', '+1', '480', '3', '240', '4'],
              celebration: 'Double-and-zero magic! 23 × 21 = 483!'
            }
          },
          {
            id: 'ex-2',
            problem: '18 × 17',
            answer: '306',
            visual: { a: 18, b: 17, ref: 20, diffA: -2, diffB: -3, crossResult: 15, subtotal: 300, circleProduct: 6, finalAnswer: 306, showRef: true },
            walkthrough: [
              'Both 18 and 17 are close to 20 — use Ref (20)!',
              'Circles below: -2 and -3.',
              'Crossways: 17 - 2 = 15. Multiply by 20 (15 × 2 × 10) = 300!',
              'Circles: 2 × 3 = 6. Add: 300 + 6 = 306!'
            ],
            dragChallenge: {
              instruction: 'Solve 18 × 17 from below Reference (20)!',
              slots: [
                { id: 'diffA', label: 'Circle under 18', expected: '-2', zoneHint: '18 - 20' },
                { id: 'diffB', label: 'Circle under 17', expected: '-3', zoneHint: '17 - 20' },
                { id: 'subtotal', label: 'Crossways × 20', expected: '300', zoneHint: '15 × 20' },
                { id: 'prod', label: 'Circle product', expected: '6', zoneHint: '2 × 3' }
              ],
              tiles: ['-2', '-3', '300', '6', '150', '5'],
              celebration: 'Smooth! 300 + 6 = 306!'
            }
          },
          {
            id: 'ex-3',
            problem: '18 × 34',
            answer: '612',
            visual: { a: 18, b: 34, ref: 20, diffA: -2, diffB: 14, crossResult: 32, subtotal: 640, circleProduct: -28, finalAnswer: 612, showRef: true },
            walkthrough: [
              'One below and one above Reference (20): 18 × 34!',
              '18 gets -2 below; 34 gets +14 above.',
              'Crossways: 34 - 2 = 32 → ×20 = 640.',
              'Circles: (-2) × (+14) = -28 → 640 - 28 = 612!'
            ],
            dragChallenge: {
              instruction: 'Mix above and below Reference (20) for 18 × 34!',
              slots: [
                { id: 'diffA', label: 'Circle under 18', expected: '-2', zoneHint: '18 - 20' },
                { id: 'diffB', label: 'Balloon above 34', expected: '+14', zoneHint: '34 - 20' },
                { id: 'subtotal', label: 'Crossways × 20', expected: '640', zoneHint: '32 × 20' },
                { id: 'prod', label: 'Subtract circle product', expected: '-28', zoneHint: '-2 × 14' }
              ],
              tiles: ['-2', '+14', '640', '-28', '+28', '620'],
              celebration: 'Awesome mix! 640 - 28 = 612!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '21 × 24', answer: '504', hint: 'Ref 20: +1, +4 → 25×20 = 500 + 4.', solutionSteps: ['+1 and +4.', '24 + 1 = 25 → ×20 = 500.', '1 × 4 = 4.', '500 + 4 = 504.'], targetSeconds: 9 },
          { id: 'ty-2', question: '24 × 24', answer: '576', hint: 'Ref 20: +4, +4 → 28×20 = 560 + 16.', solutionSteps: ['+4 and +4.', '24 + 4 = 28 → ×20 = 560.', '4 × 4 = 16.', '560 + 16 = 576.'], targetSeconds: 10 },
          { id: 'ty-3', question: '23 × 23', answer: '529', hint: 'Ref 20: +3, +3 → 26×20 = 520 + 9.', solutionSteps: ['+3 and +3.', '23 + 3 = 26 → ×20 = 520.', '3 × 3 = 9.', '520 + 9 = 529.'], targetSeconds: 10 },
          { id: 'ty-4', question: '23 × 27', answer: '621', hint: 'Ref 20: +3, +7 → 30×20 = 600 + 21.', solutionSteps: ['+3 and +7.', '27 + 3 = 30 → ×20 = 600.', '3 × 7 = 21.', '600 + 21 = 621.'], targetSeconds: 10 },
          { id: 'ty-5', question: '21 × 35', answer: '735', hint: 'Ref 20: +1, +15 → 36×20 = 720 + 15.', solutionSteps: ['+1 and +15.', '35 + 1 = 36 → ×20 = 720.', '1 × 15 = 15.', '720 + 15 = 735.'], targetSeconds: 11 },
          { id: 'ty-6', question: '26 × 24', answer: '624', hint: 'Ref 20: +6, +4 → 30×20 = 600 + 24.', solutionSteps: ['+6 and +4.', '26 + 4 = 30 → ×20 = 600.', '6 × 4 = 24.', '600 + 24 = 624.'], targetSeconds: 10 }
        ]
      },
      {
        id: 'ch06-m2',
        slug: 'm2-reference-number-50',
        methodNumber: '6.2',
        methodName: 'USING 50 AS A REFERENCE NUMBER',
        subtitle: '50 is half of 100! Multiply by 100, then cut in half!',
        bookPage: 'pp. 49–53',
        difficulty: 2,
        badge: { icon: '🪙', name: 'Half-Century Hero' },
        visualEngine: 'reference-circles',
        kidIntro: 'To multiply by 50 super fast, just multiply by 100 and cut the answer in HALF! It makes numbers in the 40s, 50s, and 60s effortless.',
        steps: [
          { stepNumber: 1, title: 'Set Reference (50)', description: 'Put (50) on the left and write how far above (+) or below (-) 50 each number is.', tip: '47 is -3; 45 is -5.' },
          { stepNumber: 2, title: 'Combine Crossways', description: 'Add or subtract diagonally.', tip: '45 - 3 = 42.' },
          { stepNumber: 3, title: 'Multiply by 50 (×100 ÷ 2)', description: 'Attach two zeros (×100), then halve it (or halve first, then ×100)!', tip: 'Half of 42 is 21 → 2,100! (If odd like 43, half is 21.5 → 2,150!)' },
          { stepNumber: 4, title: 'Add/Subtract Circle Product', description: 'Multiply the circles and add (or subtract if mixed signs) to the subtotal!', tip: '3 × 5 = 15 → 2,100 + 15 = 2,115!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '47 × 45',
            answer: '2115',
            visual: { a: 47, b: 45, ref: 50, diffA: -3, diffB: -5, crossResult: 42, subtotal: 2100, circleProduct: 15, finalAnswer: 2115, showRef: true },
            walkthrough: [
              'Reference (50) for 47 × 45.',
              'Circles below: -3 and -5.',
              'Crossways: 45 - 3 = 42. Half of 42 is 21 → ×100 = 2,100!',
              'Circles: 3 × 5 = 15 → 2,100 + 15 = 2,115!'
            ],
            dragChallenge: {
              instruction: 'Use Reference (50) to solve 47 × 45!',
              slots: [
                { id: 'diffA', label: 'Circle under 47', expected: '-3', zoneHint: '47 - 50' },
                { id: 'diffB', label: 'Circle under 45', expected: '-5', zoneHint: '45 - 50' },
                { id: 'subtotal', label: 'Crossways × 50', expected: '2100', zoneHint: '42 × 100 ÷ 2' },
                { id: 'prod', label: 'Circle product', expected: '15', zoneHint: '3 × 5' }
              ],
              tiles: ['-3', '-5', '2100', '15', '4200', '8'],
              celebration: 'Half-hundred hero! 47 × 45 = 2,115!'
            }
          },
          {
            id: 'ex-2',
            problem: '53 × 57',
            answer: '3021',
            visual: { a: 53, b: 57, ref: 50, diffA: 3, diffB: 7, crossResult: 60, subtotal: 3000, circleProduct: 21, finalAnswer: 3021, showRef: true },
            walkthrough: [
              'Reference (50) for 53 × 57.',
              'Balloons above: +3 and +7.',
              'Crossways: 53 + 7 = 60. Half of 60 is 30 → ×100 = 3,000!',
              'Circles: 3 × 7 = 21 → 3,000 + 21 = 3,021!'
            ],
            dragChallenge: {
              instruction: 'Solve 53 × 57 with Reference (50)!',
              slots: [
                { id: 'diffA', label: 'Balloon above 53', expected: '+3', zoneHint: '53 - 50' },
                { id: 'diffB', label: 'Balloon above 57', expected: '+7', zoneHint: '57 - 50' },
                { id: 'subtotal', label: 'Crossways × 50', expected: '3000', zoneHint: '60 × 50' },
                { id: 'prod', label: 'Circle product', expected: '21', zoneHint: '3 × 7' }
              ],
              tiles: ['+3', '+7', '3000', '21', '6000', '10'],
              celebration: 'Spot on! 3,000 + 21 = 3,021!'
            }
          },
          {
            id: 'ex-3',
            problem: '51 × 64',
            answer: '3264',
            visual: { a: 51, b: 64, ref: 50, diffA: 1, diffB: 14, crossResult: 65, subtotal: 3250, circleProduct: 14, finalAnswer: 3264, showRef: true },
            walkthrough: [
              'Odd crossways alert! Reference (50) for 51 × 64.',
              'Balloons above: +1 and +14.',
              'Crossways: 64 + 1 = 65. Half of 6,500 is 3,250!',
              'Circles: 1 × 14 = 14 → 3,250 + 14 = 3,264!'
            ],
            dragChallenge: {
              instruction: 'Handle the odd crossways (65 × 50 = 3,250) in 51 × 64!',
              slots: [
                { id: 'diffA', label: 'Balloon above 51', expected: '+1', zoneHint: '51 - 50' },
                { id: 'diffB', label: 'Balloon above 64', expected: '+14', zoneHint: '64 - 50' },
                { id: 'subtotal', label: '65 × 50', expected: '3250', zoneHint: '6,500 ÷ 2' },
                { id: 'prod', label: 'Circle product', expected: '14', zoneHint: '1 × 14' }
              ],
              tiles: ['+1', '+14', '3250', '14', '3200', '15'],
              celebration: 'You handled the odd half like a pro! 3,264!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '45 × 45', answer: '2025', hint: 'Ref 50: -5, -5 → 40×50 = 2,000 + 25.', solutionSteps: ['-5 and -5.', '45 - 5 = 40 → ×50 = 2,000.', '5 × 5 = 25.', '2,000 + 25 = 2,025.'], targetSeconds: 9 },
          { id: 'ty-2', question: '49 × 49', answer: '2401', hint: 'Ref 50: -1, -1 → 48×50 = 2,400 + 1.', solutionSteps: ['-1 and -1.', '49 - 1 = 48 → ×50 = 2,400.', '1 × 1 = 1.', '2,400 + 1 = 2,401.'], targetSeconds: 9 },
          { id: 'ty-3', question: '47 × 43', answer: '2021', hint: 'Ref 50: -3, -7 → 40×50 = 2,000 + 21.', solutionSteps: ['-3 and -7.', '47 - 7 = 40 → ×50 = 2,000.', '3 × 7 = 21.', '2,000 + 21 = 2,021.'], targetSeconds: 10 },
          { id: 'ty-4', question: '44 × 44', answer: '1936', hint: 'Ref 50: -6, -6 → 38×50 = 1,900 + 36.', solutionSteps: ['-6 and -6.', '44 - 6 = 38 → ×50 = 1,900.', '6 × 6 = 36.', '1,900 + 36 = 1,936.'], targetSeconds: 10 },
          { id: 'ty-5', question: '51 × 57', answer: '2907', hint: 'Ref 50: +1, +7 → 58×50 = 2,900 + 7.', solutionSteps: ['+1 and +7.', '57 + 1 = 58 → ×50 = 2,900.', '1 × 7 = 7.', '2,900 + 7 = 2,907.'], targetSeconds: 10 },
          { id: 'ty-6', question: '54 × 56', answer: '3024', hint: 'Ref 50: +4, +6 → 60×50 = 3,000 + 24.', solutionSteps: ['+4 and +6.', '54 + 6 = 60 → ×50 = 3,000.', '4 × 6 = 24.', '3,000 + 24 = 3,024.'], targetSeconds: 10 },
          { id: 'ty-7', question: '51 × 68', answer: '3468', hint: 'Ref 50: +1, +18 → 69×50 = 3,450 + 18.', solutionSteps: ['+1 and +18.', '68 + 1 = 69 → ×50 = 3,450.', '1 × 18 = 18.', '3,450 + 18 = 3,468.'], targetSeconds: 12 },
          { id: 'ty-8', question: '51 × 72', answer: '3672', hint: 'Ref 50: +1, +22 → 73×50 = 3,650 + 22.', solutionSteps: ['+1 and +22.', '72 + 1 = 73 → ×50 = 3,650.', '1 × 22 = 22.', '3,650 + 22 = 3,672.'], targetSeconds: 12 }
        ]
      },
      {
        id: 'ch06-m3',
        slug: 'm3-higher-reference-numbers',
        methodNumber: '6.3',
        methodName: 'HIGHER REFERENCE NUMBERS (200, 500, 1000)',
        subtitle: 'Multiply GIANT three-digit numbers like 989 × 994 in seconds!',
        bookPage: 'pp. 53–56',
        difficulty: 3,
        badge: { icon: '🏔️', name: 'Giant Number Climber' },
        visualEngine: 'reference-circles',
        kidIntro: 'Ready for monster numbers? Use (200), (500), or (1000) as your reference number — the exact same circle steps work on GIANT numbers!',
        steps: [
          { stepNumber: 1, title: 'Pick the Nearest Giant Reference', description: 'Choose 200, 500, or 1,000 — whichever is closest to your numbers!', tip: 'For 212 × 212 use (200); for 511 × 503 use (500); for 989 × 994 use (1000).' },
          { stepNumber: 2, title: 'Find the Circle Differences', description: 'Write how far above or below the giant reference each number is.', tip: '989 is -11 below 1,000; 994 is -6 below 1,000.' },
          { stepNumber: 3, title: 'Multiply Crossways by Giant Ref', description: '×200 means double & add 00; ×500 means halve & add 000; ×1000 means add 000!', tip: '983 × 1,000 = 983,000!' },
          { stepNumber: 4, title: 'Add the Circle Product', description: 'Multiply the small circles and add to your giant subtotal!', tip: '11 × 6 = 66 → 983,066!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '212 × 212',
            answer: '44944',
            visual: { a: 212, b: 212, ref: 200, diffA: 12, diffB: 12, crossResult: 224, subtotal: 44800, circleProduct: 144, finalAnswer: 44944, showRef: true },
            walkthrough: [
              'Use Reference (200) for 212 × 212.',
              'Balloons above: +12 and +12.',
              'Crossways: 212 + 12 = 224. Double (448) × 100 = 44,800!',
              'Circles: 12 × 12 = 144. Add: 44,800 + 144 = 44,944!'
            ],
            dragChallenge: {
              instruction: 'Conquer 212 × 212 with Reference (200)!',
              slots: [
                { id: 'diffA', label: 'Balloon above 212', expected: '+12', zoneHint: '212 - 200' },
                { id: 'diffB', label: 'Balloon above 212', expected: '+12', zoneHint: '212 - 200' },
                { id: 'subtotal', label: '224 × 200', expected: '44800', zoneHint: 'Double 224, add 00' },
                { id: 'prod', label: 'Circle product', expected: '144', zoneHint: '12 × 12' }
              ],
              tiles: ['+12', '+12', '44800', '144', '22400', '124'],
              celebration: 'Mega brain! 212 × 212 = 44,944!'
            }
          },
          {
            id: 'ex-2',
            problem: '511 × 503',
            answer: '257033',
            visual: { a: 511, b: 503, ref: 500, diffA: 11, diffB: 3, crossResult: 514, subtotal: 257000, circleProduct: 33, finalAnswer: 257033, showRef: true },
            walkthrough: [
              'Use Reference (500) for 511 × 503.',
              'Balloons above: +11 and +3.',
              'Crossways: 511 + 3 = 514. Half of 514 is 257 → ×1,000 = 257,000!',
              'Circles: 11 × 3 = 33 → 257,033!'
            ],
            dragChallenge: {
              instruction: 'Use Reference (500) to multiply 511 × 503!',
              slots: [
                { id: 'diffA', label: 'Balloon above 511', expected: '+11', zoneHint: '511 - 500' },
                { id: 'diffB', label: 'Balloon above 503', expected: '+3', zoneHint: '503 - 500' },
                { id: 'subtotal', label: '514 × 500', expected: '257000', zoneHint: 'Half of 514, add 000' },
                { id: 'prod', label: 'Circle product', expected: '33', zoneHint: '11 × 3' }
              ],
              tiles: ['+11', '+3', '257000', '33', '514000', '14'],
              celebration: 'Quarter-million mastered! 257,033!'
            }
          },
          {
            id: 'ex-3',
            problem: '989 × 994',
            answer: '983066',
            visual: { a: 989, b: 994, ref: 1000, diffA: -11, diffB: -6, crossResult: 983, subtotal: 983000, circleProduct: 66, finalAnswer: 983066, showRef: true },
            walkthrough: [
              'Almost a million! Use Reference (1000) for 989 × 994.',
              'Circles below: -11 and -6.',
              'Crossways: 989 - 6 = 983 → ×1,000 = 983,000!',
              'Circles: 11 × 6 = 66 → 983,066!'
            ],
            dragChallenge: {
              instruction: 'Solve 989 × 994 with Reference (1000)!',
              slots: [
                { id: 'diffA', label: 'Circle under 989', expected: '-11', zoneHint: '989 - 1000' },
                { id: 'diffB', label: 'Circle under 994', expected: '-6', zoneHint: '994 - 1000' },
                { id: 'subtotal', label: '983 × 1000', expected: '983000', zoneHint: '983 with 000' },
                { id: 'prod', label: 'Circle product', expected: '66', zoneHint: '11 × 6' }
              ],
              tiles: ['-11', '-6', '983000', '66', '984000', '17'],
              celebration: 'Unbelievable speed! 989 × 994 = 983,066!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '204 × 206', answer: '42024', hint: 'Ref 200: +4, +6 → 210×200 = 42,000 + 24.', solutionSteps: ['+4, +6.', '210 × 200 = 42,000.', '4 × 6 = 24.', '42,024.'], targetSeconds: 11 },
          { id: 'ty-2', question: '504 × 508', answer: '256032', hint: 'Ref 500: +4, +8 → 512×500 = 256,000 + 32.', solutionSteps: ['+4, +8.', '512 ÷ 2 = 256 → 256,000.', '4 × 8 = 32.', '256,032.'], targetSeconds: 12 },
          { id: 'ty-3', question: '996 × 995', answer: '991020', hint: 'Ref 1000: -4, -5 → 991,000 + 20.', solutionSteps: ['-4, -5.', '995 - 4 = 991 → 991,000.', '4 × 5 = 20.', '991,020.'], targetSeconds: 11 },
          { id: 'ty-4', question: '992 × 997', answer: '989024', hint: 'Ref 1000: -8, -3 → 989,000 + 24.', solutionSteps: ['-8, -3.', '992 - 3 = 989 → 989,000.', '8 × 3 = 24.', '989,024.'], targetSeconds: 11 }
        ]
      },
      {
        id: 'ch06-m4',
        slug: 'm4-doubling-and-halving',
        methodNumber: '6.4',
        methodName: 'DOUBLING AND HALVING NUMBERS',
        subtitle: 'Round up to a neat ten, double/halve it, then subtract the tiny extra!',
        bookPage: 'pp. 56–58',
        difficulty: 1,
        badge: { icon: '✂️', name: 'Half & Double Ninja' },
        visualEngine: 'round-adjust',
        kidIntro: 'To halve 78 or double 38 in a split second, think of them as 80 minus 2 and 40 minus 2!',
        steps: [
          { stepNumber: 1, title: 'See the Nearest Round Ten', description: 'Think of a tricky number as a neat round ten minus a tiny bit.', tip: '78 is just 80 - 2! And 38 is just 40 - 2!' },
          { stepNumber: 2, title: 'Double or Halve the Round Ten', description: 'Round tens are super easy to cut in half or double!', tip: 'Half of 80 is 40. Double 40 is 80.' },
          { stepNumber: 3, title: 'Double or Halve the Tiny Bit', description: 'Do the exact same thing to the small piece you subtracted.', tip: 'Half of 2 is 1. Double 2 is 4.' },
          { stepNumber: 4, title: 'Subtract!', description: 'Take away the adjusted tiny bit to get your exact answer!', tip: '40 - 1 = 39! And 80 - 4 = 76!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '78 ÷ 2',
            answer: '39',
            visual: { mode: 'halve', original: 78, rounded: 80, adjust: -2, stepA: '80 ÷ 2 = 40', stepB: '2 ÷ 2 = 1', expression: '40 - 1', finalAnswer: 39 },
            walkthrough: [
              'Halve 78! Notice 78 is super close to 80.',
              'Rewrite 78 as 80 - 2.',
              'Halve both parts: half of 80 is 40, and half of 2 is 1.',
              'Subtract: 40 - 1 = 39!'
            ],
            dragChallenge: {
              instruction: 'Cut 78 in half by rounding up to 80!',
              slots: [
                { id: 'rounded', label: 'Neat round ten', expected: '80', zoneHint: 'Closest ten above 78' },
                { id: 'partA', label: 'Half of 80', expected: '40', zoneHint: '80 ÷ 2' },
                { id: 'partB', label: 'Half of 2', expected: '1', zoneHint: '2 ÷ 2' },
                { id: 'final', label: '40 - 1', expected: '39', zoneHint: 'Final answer' }
              ],
              tiles: ['80', '40', '1', '39', '38', '2'],
              celebration: 'Snip snap! Half of 78 is 39!'
            }
          },
          {
            id: 'ex-2',
            problem: '38 × 2',
            answer: '76',
            visual: { mode: 'double', original: 38, rounded: 40, adjust: -2, stepA: '40 × 2 = 80', stepB: '2 × 2 = 4', expression: '80 - 4', finalAnswer: 76 },
            walkthrough: [
              'Double 38! Think of 38 as 40 - 2.',
              'Double 40 to get 80.',
              'Double 2 to get 4.',
              'Subtract: 80 - 4 = 76!'
            ],
            dragChallenge: {
              instruction: 'Double 38 using the 40 - 2 shortcut!',
              slots: [
                { id: 'rounded', label: 'Neat round ten', expected: '40', zoneHint: 'Closest ten above 38' },
                { id: 'partA', label: 'Double 40', expected: '80', zoneHint: '40 × 2' },
                { id: 'partB', label: 'Double 2', expected: '4', zoneHint: '2 × 2' },
                { id: 'final', label: '80 - 4', expected: '76', zoneHint: 'Final answer' }
              ],
              tiles: ['40', '80', '4', '76', '78', '2'],
              celebration: 'Double trouble solved! 38 × 2 = 76!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '58 ÷ 2', answer: '29', hint: '60 - 2 → 30 - 1 = 29.', solutionSteps: ['58 = 60 - 2.', '30 - 1 = 29.'], targetSeconds: 6 },
          { id: 'ty-2', question: '76 ÷ 2', answer: '38', hint: '80 - 4 → 40 - 2 = 38.', solutionSteps: ['76 = 80 - 4.', '40 - 2 = 38.'], targetSeconds: 6 },
          { id: 'ty-3', question: '38 ÷ 2', answer: '19', hint: '40 - 2 → 20 - 1 = 19.', solutionSteps: ['38 = 40 - 2.', '20 - 1 = 19.'], targetSeconds: 6 },
          { id: 'ty-4', question: '94 ÷ 2', answer: '47', hint: '100 - 6 → 50 - 3 = 47.', solutionSteps: ['94 = 100 - 6.', '50 - 3 = 47.'], targetSeconds: 7 },
          { id: 'ty-5', question: '54 ÷ 2', answer: '27', hint: '60 - 6 → 30 - 3 = 27.', solutionSteps: ['54 = 60 - 6.', '30 - 3 = 27.'], targetSeconds: 6 },
          { id: 'ty-6', question: '36 ÷ 2', answer: '18', hint: '40 - 4 → 20 - 2 = 18.', solutionSteps: ['36 = 40 - 4.', '20 - 2 = 18.'], targetSeconds: 6 },
          { id: 'ty-7', question: '78 ÷ 2', answer: '39', hint: '80 - 2 → 40 - 1 = 39.', solutionSteps: ['78 = 80 - 2.', '40 - 1 = 39.'], targetSeconds: 6 },
          { id: 'ty-8', question: '56 ÷ 2', answer: '28', hint: '60 - 4 → 30 - 2 = 28.', solutionSteps: ['56 = 60 - 4.', '30 - 2 = 28.'], targetSeconds: 6 },
          { id: 'ty-9', question: '18 × 2', answer: '36', hint: '20 - 2 → 40 - 4 = 36.', solutionSteps: ['18 = 20 - 2.', '40 - 4 = 36.'], targetSeconds: 6 },
          { id: 'ty-10', question: '39 × 2', answer: '78', hint: '40 - 1 → 80 - 2 = 78.', solutionSteps: ['39 = 40 - 1.', '80 - 2 = 78.'], targetSeconds: 6 },
          { id: 'ty-11', question: '49 × 2', answer: '98', hint: '50 - 1 → 100 - 2 = 98.', solutionSteps: ['49 = 50 - 1.', '100 - 2 = 98.'], targetSeconds: 6 },
          { id: 'ty-12', question: '67 × 2', answer: '134', hint: '70 - 3 → 140 - 6 = 134.', solutionSteps: ['67 = 70 - 3.', '140 - 6 = 134.'], targetSeconds: 7 },
          { id: 'ty-13', question: '77 × 2', answer: '154', hint: '80 - 3 → 160 - 6 = 154.', solutionSteps: ['77 = 80 - 3.', '160 - 6 = 154.'], targetSeconds: 7 },
          { id: 'ty-14', question: '48 × 2', answer: '96', hint: '50 - 2 → 100 - 4 = 96.', solutionSteps: ['48 = 50 - 2.', '100 - 4 = 96.'], targetSeconds: 6 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch07',
    chapterNumber: 7,
    chapterTitle: 'Multiplying Lower Numbers',
    worldId: 'reference-master',
    color: 'from-lime-400 to-emerald-600',
    emoji: '🖐️',
    summary: 'Use Reference 5, the High-Five ×5 shortcut, and experiment with ANY reference number!',
    methods: [
      {
        id: 'ch07-m1',
        slug: 'm1-reference-number-5',
        methodNumber: '7.1',
        methodName: 'USING 5 AS A REFERENCE NUMBER',
        subtitle: 'Multiply small numbers like 4 × 4 and 6 × 4 with Reference (5)!',
        bookPage: 'pp. 59–62',
        difficulty: 1,
        badge: { icon: '🖐️', name: 'High-Five Wiz' },
        visualEngine: 'reference-circles',
        kidIntro: 'To multiply small numbers like 3, 4, 6, and 7, put (5) as your reference number — multiplying by 5 is just ×10 then cut in half!',
        steps: [
          { stepNumber: 1, title: 'Set Reference (5)', description: 'Write (5) to the left and draw circles above (+) or below (-).', tip: '6 is +1 above 5; 4 is -1 below 5.' },
          { stepNumber: 2, title: 'Combine Crossways', description: 'Follow the circle sign diagonally.', tip: '6 - 1 = 5 (or 4 + 1 = 5).' },
          { stepNumber: 3, title: 'Multiply by 5 (×10 ÷ 2)', description: 'Multiply your crossways number by 5.', tip: '5 × 5 = 25!' },
          { stepNumber: 4, title: 'Add or Subtract Circle Product', description: 'Same signs ADD; different signs SUBTRACT!', tip: '(+1) × (-1) = -1 → 25 - 1 = 24!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '6 × 4',
            answer: '24',
            visual: { a: 6, b: 4, ref: 5, diffA: 1, diffB: -1, crossResult: 5, subtotal: 25, circleProduct: -1, finalAnswer: 24, showRef: true },
            walkthrough: [
              'Use Reference (5) for 6 × 4.',
              '6 is +1 above 5; 4 is -1 below 5.',
              'Crossways: 6 - 1 = 5 → ×5 = 25.',
              'Circles: (+1) × (-1) = -1 → 25 - 1 = 24!'
            ],
            dragChallenge: {
              instruction: 'Use Reference (5) to solve 6 × 4!',
              slots: [
                { id: 'diffA', label: 'Balloon above 6', expected: '+1', zoneHint: '6 - 5' },
                { id: 'diffB', label: 'Circle under 4', expected: '-1', zoneHint: '4 - 5' },
                { id: 'subtotal', label: 'Crossways × 5', expected: '25', zoneHint: '5 × 5' },
                { id: 'prod', label: 'Circle product', expected: '-1', zoneHint: '+1 × -1' }
              ],
              tiles: ['+1', '-1', '25', '-1', '+1', '20'],
              celebration: 'High five! 25 - 1 = 24!'
            }
          },
          {
            id: 'ex-2',
            problem: '4 × 4',
            answer: '16',
            visual: { a: 4, b: 4, ref: 5, diffA: -1, diffB: -1, crossResult: 3, subtotal: 15, circleProduct: 1, finalAnswer: 16, showRef: true },
            walkthrough: [
              'Reference (5) for 4 × 4.',
              'Both 4s are -1 below 5.',
              'Crossways: 4 - 1 = 3 → ×5 = 15.',
              'Circles: (-1) × (-1) = +1 → 15 + 1 = 16!'
            ],
            dragChallenge: {
              instruction: 'Solve 4 × 4 using Reference (5)!',
              slots: [
                { id: 'diffA', label: 'Circle under 4', expected: '-1', zoneHint: '4 - 5' },
                { id: 'diffB', label: 'Circle under 4', expected: '-1', zoneHint: '4 - 5' },
                { id: 'subtotal', label: 'Crossways × 5', expected: '15', zoneHint: '3 × 5' },
                { id: 'prod', label: 'Circle product', expected: '1', zoneHint: '1 × 1' }
              ],
              tiles: ['-1', '-1', '15', '1', '20', '2'],
              celebration: 'Awesome! 15 + 1 = 16!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '3 × 4', answer: '12', hint: 'Ref 5: -2, -1 → 2×5 = 10 + 2.', solutionSteps: ['-2 and -1.', '3 - 1 = 2 → ×5 = 10.', '2 × 1 = 2.', '10 + 2 = 12.'], targetSeconds: 7 },
          { id: 'ty-2', question: '3 × 3', answer: '9', hint: 'Ref 5: -2, -2 → 1×5 = 5 + 4.', solutionSteps: ['-2 and -2.', '3 - 2 = 1 → ×5 = 5.', '2 × 2 = 4.', '5 + 4 = 9.'], targetSeconds: 7 },
          { id: 'ty-3', question: '6 × 6', answer: '36', hint: 'Ref 5: +1, +1 → 7×5 = 35 + 1.', solutionSteps: ['+1 and +1.', '6 + 1 = 7 → ×5 = 35.', '1 × 1 = 1.', '35 + 1 = 36.'], targetSeconds: 7 },
          { id: 'ty-4', question: '3 × 6', answer: '18', hint: 'Ref 5: -2, +1 → 4×5 = 20 - 2.', solutionSteps: ['-2 and +1.', '6 - 2 = 4 → ×5 = 20.', '(-2) × (+1) = -2.', '20 - 2 = 18.'], targetSeconds: 8 },
          { id: 'ty-5', question: '3 × 7', answer: '21', hint: 'Ref 5: -2, +2 → 5×5 = 25 - 4.', solutionSteps: ['-2 and +2.', '7 - 2 = 5 → ×5 = 25.', '(-2) × (+2) = -4.', '25 - 4 = 21.'], targetSeconds: 8 },
          { id: 'ty-6', question: '4 × 7', answer: '28', hint: 'Ref 5: -1, +2 → 6×5 = 30 - 2.', solutionSteps: ['-1 and +2.', '7 - 1 = 6 → ×5 = 30.', '(-1) × (+2) = -2.', '30 - 2 = 28.'], targetSeconds: 8 }
        ]
      },
      {
        id: 'ch07-m2',
        slug: 'm2-multiplying-by-5',
        methodNumber: '7.2',
        methodName: 'MULTIPLICATION BY 5',
        subtitle: 'Times 10, then cut in half — works for ANY even or odd number!',
        bookPage: 'pp. 62–64',
        difficulty: 1,
        badge: { icon: '⭐', name: 'Five-Star Flyer' },
        visualEngine: 'round-adjust',
        kidIntro: 'Since 5 is half of 10, multiplying ANY number by 5 is super easy: just multiply by 10 and chop it in half!',
        steps: [
          { stepNumber: 1, title: 'Multiply by 10 First', description: 'Put a zero at the end of your number.', tip: '14 becomes 140; 7 becomes 70.' },
          { stepNumber: 2, title: 'Cut It in Half!', description: 'Divide that tens number by 2.', tip: 'Half of 140 is 70!' },
          { stepNumber: 3, title: 'Odd Number Secret', description: 'For an odd number like 7, split 70 into 60 + 10, then halve both: 30 + 5 = 35!', tip: 'Odd numbers × 5 ALWAYS end in 5; even numbers × 5 ALWAYS end in 0!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '14 × 5',
            answer: '70',
            visual: { mode: 'times5', original: 14, rounded: 140, adjust: 0, stepA: '14 × 10 = 140', stepB: '140 ÷ 2 = 70', expression: '140 ÷ 2', finalAnswer: 70 },
            walkthrough: [
              'Multiply 14 × 5 using the ×10 ÷ 2 trick!',
              'Step 1: 14 × 10 = 140.',
              'Step 2: Half of 140 is 70!',
              'Answer: 70!'
            ],
            dragChallenge: {
              instruction: 'Multiply 14 × 5 the fast way!',
              slots: [
                { id: 'rounded', label: '14 × 10', expected: '140', zoneHint: 'Add a zero' },
                { id: 'partA', label: 'Divide by', expected: '2', zoneHint: 'Cut in half' },
                { id: 'partB', label: 'Ends in', expected: '0', zoneHint: '14 is even!' },
                { id: 'final', label: 'Final answer', expected: '70', zoneHint: '140 ÷ 2' }
              ],
              tiles: ['140', '2', '0', '70', '65', '5'],
              celebration: 'High five! 14 × 5 = 70!'
            }
          },
          {
            id: 'ex-2',
            problem: '23 × 5',
            answer: '115',
            visual: { mode: 'times5', original: 23, rounded: 230, adjust: 5, stepA: '23 × 10 = 230 (220 + 10)', stepB: '110 + 5 = 115', expression: '230 ÷ 2', finalAnswer: 115 },
            walkthrough: [
              'Odd number trick for 23 × 5!',
              'Step 1: 23 × 10 = 230.',
              'Step 2: Split 230 into 220 + 10. Half of 220 is 110; half of 10 is 5.',
              '110 + 5 = 115!'
            ],
            dragChallenge: {
              instruction: 'Use the ×10 ÷ 2 trick on odd number 23 × 5!',
              slots: [
                { id: 'rounded', label: '23 × 10', expected: '230', zoneHint: 'Add a zero' },
                { id: 'partA', label: 'Half of 220', expected: '110', zoneHint: '220 ÷ 2' },
                { id: 'partB', label: 'Half of 10', expected: '5', zoneHint: '10 ÷ 2' },
                { id: 'final', label: '110 + 5', expected: '115', zoneHint: 'Final answer' }
              ],
              tiles: ['230', '110', '5', '115', '120', '105'],
              celebration: 'Oddly awesome! 23 × 5 = 115!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '8 × 5', answer: '40', hint: '80 ÷ 2 = 40.', solutionSteps: ['8 × 10 = 80.', '80 ÷ 2 = 40.'], targetSeconds: 5 },
          { id: 'ty-2', question: '4 × 5', answer: '20', hint: '40 ÷ 2 = 20.', solutionSteps: ['4 × 10 = 40.', '40 ÷ 2 = 20.'], targetSeconds: 5 },
          { id: 'ty-3', question: '2 × 5', answer: '10', hint: '20 ÷ 2 = 10.', solutionSteps: ['2 × 10 = 20.', '20 ÷ 2 = 10.'], targetSeconds: 5 },
          { id: 'ty-4', question: '6 × 5', answer: '30', hint: '60 ÷ 2 = 30.', solutionSteps: ['6 × 10 = 60.', '60 ÷ 2 = 30.'], targetSeconds: 5 },
          { id: 'ty-5', question: '3 × 5', answer: '15', hint: '30 ÷ 2 = 15 (20+10 halved).', solutionSteps: ['3 × 10 = 30.', '30 ÷ 2 = 15.'], targetSeconds: 5 },
          { id: 'ty-6', question: '5 × 5', answer: '25', hint: '50 ÷ 2 = 25.', solutionSteps: ['5 × 10 = 50.', '50 ÷ 2 = 25.'], targetSeconds: 5 },
          { id: 'ty-7', question: '9 × 5', answer: '45', hint: '90 ÷ 2 = 45.', solutionSteps: ['9 × 10 = 90.', '90 ÷ 2 = 45.'], targetSeconds: 6 },
          { id: 'ty-8', question: '7 × 5', answer: '35', hint: '70 ÷ 2 = 35.', solutionSteps: ['7 × 10 = 70.', '70 ÷ 2 = 35.'], targetSeconds: 6 }
        ]
      },
      {
        id: 'ch07-m3',
        slug: 'm3-experimenting-reference-numbers',
        methodNumber: '7.3',
        methodName: 'EXPERIMENTING WITH ANY REFERENCE NUMBER',
        subtitle: 'Discover that ANY reference number (even 7, 9, or 11!) gives the exact same answer!',
        bookPage: 'pp. 65–68',
        difficulty: 2,
        badge: { icon: '🧪', name: 'Math Scientist' },
        visualEngine: 'reference-circles',
        kidIntro: 'Did you know the circle method is a real law of algebra? No matter WHICH reference number you pick — 9, 8, 7, 3, or 11 — you ALWAYS get the exact same answer!',
        steps: [
          { stepNumber: 1, title: 'Pick Any Reference Number', description: 'Try an unusual reference like (9), (7), or (11) to see the magic prove itself!', tip: 'Let’s test 7 × 8 using Reference (9)!' },
          { stepNumber: 2, title: 'Find Circles Relative to Your Ref', description: 'Compare each number to your chosen reference.', tip: 'With Ref (9): 7 is -2 and 8 is -1!' },
          { stepNumber: 3, title: 'Crossways × Reference', description: 'Combine diagonally, then multiply by your reference number.', tip: '7 - 1 = 6 → 6 × 9 = 54.' },
          { stepNumber: 4, title: 'Add/Sub Circle Product', description: 'Add the circle product — it ALWAYS lands on the exact same answer!', tip: '2 × 1 = 2 → 54 + 2 = 56! Just like Ref (10)!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '7 × 8 (using Ref 9)',
            answer: '56',
            visual: { a: 7, b: 8, ref: 9, diffA: -2, diffB: -1, crossResult: 6, subtotal: 54, circleProduct: 2, finalAnswer: 56, showRef: true },
            walkthrough: [
              'Experiment! Solve 7 × 8 with Reference (9)!',
              '7 is -2 below 9; 8 is -1 below 9.',
              'Crossways: 7 - 1 = 6. Multiply by Ref 9: 6 × 9 = 54.',
              'Circles: 2 × 1 = 2. Add: 54 + 2 = 56 — exact match!'
            ],
            dragChallenge: {
              instruction: 'Math Lab! Prove that 7 × 8 = 56 even with Reference (9)!',
              slots: [
                { id: 'diffA', label: 'Circle under 7 (Ref 9)', expected: '-2', zoneHint: '7 - 9' },
                { id: 'diffB', label: 'Circle under 8 (Ref 9)', expected: '-1', zoneHint: '8 - 9' },
                { id: 'subtotal', label: 'Crossways × 9', expected: '54', zoneHint: '6 × 9' },
                { id: 'prod', label: 'Circle product', expected: '2', zoneHint: '2 × 1' }
              ],
              tiles: ['-2', '-1', '54', '2', '50', '6'],
              celebration: 'Science confirmed! 54 + 2 = 56!'
            }
          },
          {
            id: 'ex-2',
            problem: '6 × 4 (using Ref 7)',
            answer: '24',
            visual: { a: 6, b: 4, ref: 7, diffA: -1, diffB: -3, crossResult: 3, subtotal: 21, circleProduct: 3, finalAnswer: 24, showRef: true },
            walkthrough: [
              'Experiment! Solve 6 × 4 with Reference (7)!',
              '6 is -1 below 7; 4 is -3 below 7.',
              'Crossways: 4 - 1 = 3 → ×7 = 21.',
              'Circles: 1 × 3 = 3 → 21 + 3 = 24!'
            ],
            dragChallenge: {
              instruction: 'Test Reference (7) on 6 × 4!',
              slots: [
                { id: 'diffA', label: 'Circle under 6 (Ref 7)', expected: '-1', zoneHint: '6 - 7' },
                { id: 'diffB', label: 'Circle under 4 (Ref 7)', expected: '-3', zoneHint: '4 - 7' },
                { id: 'subtotal', label: 'Crossways × 7', expected: '21', zoneHint: '3 × 7' },
                { id: 'prod', label: 'Circle product', expected: '3', zoneHint: '1 × 3' }
              ],
              tiles: ['-1', '-3', '21', '3', '25', '4'],
              celebration: 'Every reference works! 21 + 3 = 24!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '8 × 8 (try Reference 11!)', answer: '64', hint: 'Ref 11: -3, -3 → (8-3)×11 = 55; 3×3 = 9; 55+9 = 64.', solutionSteps: ['Ref 11: -3 and -3.', '8 - 3 = 5 → 5 × 11 = 55.', '3 × 3 = 9.', '55 + 9 = 64!'], targetSeconds: 10 },
          { id: 'ty-2', question: '9 × 9 (try Reference 11!)', answer: '81', hint: 'Ref 11: -2, -2 → (9-2)×11 = 77; 2×2 = 4; 77+4 = 81.', solutionSteps: ['Ref 11: -2 and -2.', '9 - 2 = 7 → 7 × 11 = 77.', '2 × 2 = 4.', '77 + 4 = 81!'], targetSeconds: 10 },
          { id: 'ty-3', question: '6 × 4 (try Reference 8!)', answer: '24', hint: 'Ref 8: -2, -4 → (4-2)×8 = 16; 2×4 = 8; 16+8 = 24.', solutionSteps: ['Ref 8: -2 and -4.', '4 - 2 = 2 → 2 × 8 = 16.', '2 × 4 = 8.', '16 + 8 = 24!'], targetSeconds: 10 },
          { id: 'ty-4', question: '7 × 8 (try Reference 11!)', answer: '56', hint: 'Ref 11: -4, -3 → (7-3)×11 = 44; 4×3 = 12; 44+12 = 56.', solutionSteps: ['Ref 11: -4 and -3.', '7 - 3 = 4 → 4 × 11 = 44.', '4 × 3 = 12.', '44 + 12 = 56!'], targetSeconds: 11 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch08',
    chapterNumber: 8,
    chapterTitle: 'Multiplication by 11',
    worldId: 'super-shortcuts',
    color: 'from-fuchsia-400 to-purple-600',
    emoji: '🪄',
    summary: 'The famous "Split & Add" 11 trick — works on 2-digit numbers, giant numbers, and multiples of 11!',
    methods: [
      {
        id: 'ch08-m1',
        slug: 'm1-two-digit-times-11',
        methodNumber: '8.1',
        methodName: 'TWO-DIGIT NUMBER × 11',
        subtitle: 'Split the two digits apart and pop their sum right in the middle!',
        bookPage: 'pp. 69–71',
        difficulty: 1,
        badge: { icon: '🪄', name: 'Eleven Magician' },
        visualEngine: 'multiply-11',
        kidIntro: 'This is everyone’s favorite party trick! To multiply any 2-digit number by 11, pull its two digits apart and drop their sum in the middle!',
        steps: [
          { stepNumber: 1, title: 'Pull the Digits Apart', description: 'Keep the first digit on the left and the second digit on the right, leaving a space in the middle.', tip: 'For 23 × 11, write 2 _ 3.' },
          { stepNumber: 2, title: 'Add the Two Digits', description: 'Add the two digits together and drop the answer into the middle space!', tip: '2 + 3 = 5 → 253!' },
          { stepNumber: 3, title: 'What If the Sum Is 10 or More?', description: 'Put the ones digit in the middle and CARRY 1 to the left digit!', tip: '84 × 11: 8 + 4 = 12 → put 2 in middle, carry 1 to 8 → 924!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '23 × 11',
            answer: '253',
            visual: { number: '23', digits: [2, 3], middleSum: 5, carry: 0, resultDigits: [2, 5, 3], finalAnswer: '253', mode: 'two-digit' },
            walkthrough: [
              'Multiply 23 × 11!',
              'Split 2 and 3 apart: 2 _ 3.',
              'Add them: 2 + 3 = 5.',
              'Pop 5 in the middle → 253!'
            ],
            dragChallenge: {
              instruction: 'Split 23 apart and drop the middle sum to solve 23 × 11!',
              slots: [
                { id: 'left', label: 'Left digit', expected: '2', zoneHint: 'First digit of 23' },
                { id: 'mid', label: 'Middle digit (2+3)', expected: '5', zoneHint: '2 + 3' },
                { id: 'right', label: 'Right digit', expected: '3', zoneHint: 'Last digit of 23' }
              ],
              tiles: ['2', '5', '3', '6', '1'],
              celebration: 'Instant magic! 23 × 11 = 253!'
            }
          },
          {
            id: 'ex-2',
            problem: '84 × 11',
            answer: '924',
            visual: { number: '84', digits: [8, 4], middleSum: 12, carry: 1, resultDigits: [9, 2, 4], finalAnswer: '924', mode: 'two-digit' },
            walkthrough: [
              'Carry trick! Multiply 84 × 11.',
              'Add the digits: 8 + 4 = 12 (two digits!).',
              'Put 2 in the middle and carry 1 onto the 8 (8 + 1 = 9).',
              'Answer: 924!'
            ],
            dragChallenge: {
              instruction: 'Watch the carry! Drag the three answer digits for 84 × 11.',
              slots: [
                { id: 'left', label: 'Left (8 + carry 1)', expected: '9', zoneHint: '8 + 1' },
                { id: 'mid', label: 'Middle (ones of 12)', expected: '2', zoneHint: '8 + 4 = 12 → 2' },
                { id: 'right', label: 'Right digit', expected: '4', zoneHint: 'Last digit of 84' }
              ],
              tiles: ['9', '2', '4', '8', '1'],
              celebration: 'Carry conquered! 84 × 11 = 924!'
            }
          },
          {
            id: 'ex-3',
            problem: '95 × 11',
            answer: '1045',
            visual: { number: '95', digits: [9, 5], middleSum: 14, carry: 1, resultDigits: [10, 4, 5], finalAnswer: '1045', mode: 'two-digit' },
            walkthrough: [
              'Multiply 95 × 11!',
              'Add the digits: 9 + 5 = 14.',
              'Put 4 in the middle, carry 1 to 9 → 10!',
              'Answer: 1,045!'
            ],
            dragChallenge: {
              instruction: 'Solve 95 × 11 with a double-digit carry!',
              slots: [
                { id: 'left', label: 'Left (9 + carry 1)', expected: '10', zoneHint: '9 + 1' },
                { id: 'mid', label: 'Middle (ones of 14)', expected: '4', zoneHint: '9 + 5 = 14 → 4' },
                { id: 'right', label: 'Right digit', expected: '5', zoneHint: 'Last digit of 95' }
              ],
              tiles: ['10', '4', '5', '9', '14'],
              celebration: 'Over a thousand in one second! 95 × 11 = 1,045!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '42 × 11', answer: '462', hint: '4 + 2 = 6 in the middle → 462.', solutionSteps: ['Split 4 _ 2.', '4 + 2 = 6.', 'Answer: 462.'], targetSeconds: 5 },
          { id: 'ty-2', question: '53 × 11', answer: '583', hint: '5 + 3 = 8 in the middle → 583.', solutionSteps: ['Split 5 _ 3.', '5 + 3 = 8.', 'Answer: 583.'], targetSeconds: 5 },
          { id: 'ty-3', question: '21 × 11', answer: '231', hint: '2 + 1 = 3 in the middle → 231.', solutionSteps: ['Split 2 _ 1.', '2 + 1 = 3.', 'Answer: 231.'], targetSeconds: 5 },
          { id: 'ty-4', question: '25 × 11', answer: '275', hint: '2 + 5 = 7 in the middle → 275.', solutionSteps: ['Split 2 _ 5.', '2 + 5 = 7.', 'Answer: 275.'], targetSeconds: 5 },
          { id: 'ty-5', question: '36 × 11', answer: '396', hint: '3 + 6 = 9 in the middle → 396.', solutionSteps: ['Split 3 _ 6.', '3 + 6 = 9.', 'Answer: 396.'], targetSeconds: 5 },
          { id: 'ty-6', question: '62 × 11', answer: '682', hint: '6 + 2 = 8 in the middle → 682.', solutionSteps: ['Split 6 _ 2.', '6 + 2 = 8.', 'Answer: 682.'], targetSeconds: 5 }
        ]
      },
      {
        id: 'ch08-m2',
        slug: 'm2-larger-numbers-times-11',
        methodNumber: '8.2',
        methodName: 'LARGER NUMBERS × 11 (+ CHECK)',
        subtitle: 'Put a 0 in front and add every digit to its right-hand neighbor!',
        bookPage: 'pp. 71–74',
        difficulty: 2,
        badge: { icon: '🚂', name: 'Neighbor Train' },
        visualEngine: 'multiply-11',
        kidIntro: 'Even a 10-digit number times 11 takes seconds! Just put a 0 in front, then add every digit to its neighbor on the right!',
        steps: [
          { stepNumber: 1, title: 'Put a 0 in Front', description: 'Place a friendly 0 at the very front of your number.', tip: '123 becomes 0123.' },
          { stepNumber: 2, title: 'Copy the Last Digit', description: 'Start from the right! The last digit stays the same (it has no right neighbor).', tip: 'Last digit of 0123 is 3.' },
          { stepNumber: 3, title: 'Add Each Digit to Its Right Neighbor', description: 'Move right-to-left, adding each digit to the neighbor on its right (carry 1 if ≥ 10).', tip: '2+3=5, 1+2=3, 0+1=1 → 1,353!' },
          { stepNumber: 4, title: 'Bonus 11-Check!', description: 'Add alternating digits of your answer: the two sums must be equal (or differ by 11)!', tip: 'In 1,353: (1+5=6) and (3+3=6) — Verified!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '123 × 11',
            answer: '1353',
            visual: {
              number: '0123',
              digits: [0, 1, 2, 3],
              pairs: ['3', '2+3=5', '1+2=3', '0+1=1'],
              resultDigits: [1, 3, 5, 3],
              finalAnswer: '1353',
              mode: 'multi-digit'
            },
            walkthrough: [
              'Put a 0 in front of 123 → 0123.',
              'Start on the right: copy 3.',
              'Add right neighbors: 2+3=5, then 1+2=3, then 0+1=1.',
              'Read it: 1,353! Check: 1+5 = 6 and 3+3 = 6!'
            ],
            dragChallenge: {
              instruction: 'Build 0123 × 11 by dragging each neighbor-sum digit!',
              slots: [
                { id: 'd0', label: '0 + 1', expected: '1', zoneHint: 'Thousands' },
                { id: 'd1', label: '1 + 2', expected: '3', zoneHint: 'Hundreds' },
                { id: 'd2', label: '2 + 3', expected: '5', zoneHint: 'Tens' },
                { id: 'd3', label: 'Last digit', expected: '3', zoneHint: 'Ones' }
              ],
              tiles: ['1', '3', '5', '3', '4', '2'],
              celebration: 'Choo-choo! 123 × 11 = 1,353!'
            }
          },
          {
            id: 'ex-2',
            problem: '471 × 11',
            answer: '5181',
            visual: {
              number: '0471',
              digits: [0, 4, 7, 1],
              pairs: ['1', '7+1=8', '4+7=11 (1, c1)', '0+4+1=5'],
              resultDigits: [5, 1, 8, 1],
              finalAnswer: '5181',
              mode: 'multi-digit'
            },
            walkthrough: [
              'Put a 0 in front of 471 → 0471.',
              'Copy last digit: 1. Next: 7 + 1 = 8.',
              'Next: 4 + 7 = 11 → write 1, carry 1!',
              'Last: 0 + 4 + carry 1 = 5 → 5,181!'
            ],
            dragChallenge: {
              instruction: 'Watch the carry as you build 0471 × 11!',
              slots: [
                { id: 'd0', label: '0 + 4 + carry', expected: '5', zoneHint: 'Thousands' },
                { id: 'd1', label: '4 + 7 = 11 →', expected: '1', zoneHint: 'Hundreds (carry 1)' },
                { id: 'd2', label: '7 + 1', expected: '8', zoneHint: 'Tens' },
                { id: 'd3', label: 'Last digit', expected: '1', zoneHint: 'Ones' }
              ],
              tiles: ['5', '1', '8', '1', '4', '2'],
              celebration: 'Genius! 471 × 11 = 5,181!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '234 × 11', answer: '2574', hint: '0234 → 0+2=2, 2+3=5, 3+4=7, 4.', solutionSteps: ['0234: 4, 3+4=7, 2+3=5, 0+2=2.', 'Answer: 2,574.'], targetSeconds: 9 },
          { id: 'ty-2', question: '352 × 11', answer: '3872', hint: '0352 → 3, 3+5=8, 5+2=7, 2.', solutionSteps: ['0352: 2, 5+2=7, 3+5=8, 0+3=3.', 'Answer: 3,872.'], targetSeconds: 9 },
          { id: 'ty-3', question: '562 × 11', answer: '6182', hint: '0562 → 2, 6+2=8, 5+6=11 (carry 1), 0+5+1=6.', solutionSteps: ['0562: 2, 6+2=8, 5+6=11→1 (c1), 5+1=6.', 'Answer: 6,182.'], targetSeconds: 11 },
          { id: 'ty-4', question: '1,234 × 11', answer: '13574', hint: '01234 → 1, 1+2=3, 2+3=5, 3+4=7, 4.', solutionSteps: ['01234 → 1, 3, 5, 7, 4.', 'Answer: 13,574.'], targetSeconds: 11 }
        ]
      },
      {
        id: 'ch08-m3',
        slug: 'm3-multiples-of-11',
        methodNumber: '8.3',
        methodName: 'MULTIPLYING BY MULTIPLES OF 11 (22, 33, 44)',
        subtitle: 'Multiply by the small digit first (2, 3, 4...), then do the ×11 magic!',
        bookPage: 'pp. 74–76',
        difficulty: 2,
        badge: { icon: '👯', name: 'Twin-Digit Pro' },
        visualEngine: 'multiply-11',
        kidIntro: 'To multiply by 22, 33, 44, or 55, split the twin number into 2×11, 3×11, 4×11 — multiply by the easy single digit first, then ×11!',
        steps: [
          { stepNumber: 1, title: 'Split the Twin Number', description: 'See 22 as 2 × 11, 33 as 3 × 11, 44 as 4 × 11.', tip: '17 × 22 = (17 × 2) × 11!' },
          { stepNumber: 2, title: 'Multiply by the Single Digit', description: 'Do the easy small multiplication first!', tip: '17 × 2 = 34!' },
          { stepNumber: 3, title: 'Apply the ×11 Split & Add Trick', description: 'Now multiply your result by 11 in one second!', tip: '34 × 11 → 3 (3+4) 4 = 374!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '17 × 22',
            answer: '374',
            visual: { number: '34', digits: [3, 4], middleSum: 7, carry: 0, resultDigits: [3, 7, 4], finalAnswer: '374', mode: 'two-digit', preStep: '17 × 2 = 34' },
            walkthrough: [
              'Split 22 into 2 × 11: so 17 × 22 = (17 × 2) × 11.',
              'Step 1: Double 17 → 34.',
              'Step 2: Now do 34 × 11! Split 3 _ 4, middle = 3 + 4 = 7.',
              'Answer: 374!'
            ],
            dragChallenge: {
              instruction: 'Solve 17 × 22 by doubling first, then ×11!',
              slots: [
                { id: 'left', label: '34 → Left digit', expected: '3', zoneHint: '17×2 = 34 → 3' },
                { id: 'mid', label: 'Middle (3+4)', expected: '7', zoneHint: '3 + 4' },
                { id: 'right', label: 'Right digit', expected: '4', zoneHint: 'Last digit of 34' }
              ],
              tiles: ['3', '7', '4', '8', '2'],
              celebration: 'Twin-digit victory! 17 × 22 = 374!'
            }
          },
          {
            id: 'ex-2',
            problem: '14 × 33',
            answer: '462',
            visual: { number: '42', digits: [4, 2], middleSum: 6, carry: 0, resultDigits: [4, 6, 2], finalAnswer: '462', mode: 'two-digit', preStep: '14 × 3 = 42' },
            walkthrough: [
              'Split 33 into 3 × 11.',
              'Step 1: 14 × 3 = 42.',
              'Step 2: 42 × 11 → 4 (4+2) 2 = 462!',
              'Done in two quick hops!'
            ],
            dragChallenge: {
              instruction: '14 × 3 = 42 — now finish 42 × 11!',
              slots: [
                { id: 'left', label: 'Left digit', expected: '4', zoneHint: 'First digit of 42' },
                { id: 'mid', label: 'Middle (4+2)', expected: '6', zoneHint: '4 + 2' },
                { id: 'right', label: 'Right digit', expected: '2', zoneHint: 'Last digit of 42' }
              ],
              tiles: ['4', '6', '2', '5', '8'],
              celebration: 'Awesome! 14 × 33 = 462!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '16 × 22', answer: '352', hint: '16 × 2 = 32; 32 × 11 = 352.', solutionSteps: ['16 × 2 = 32.', '32 × 11 = 352.'], targetSeconds: 9 },
          { id: 'ty-2', question: '7 × 33', answer: '231', hint: '7 × 3 = 21; 21 × 11 = 231.', solutionSteps: ['7 × 3 = 21.', '21 × 11 = 231.'], targetSeconds: 8 },
          { id: 'ty-3', question: '14 × 22', answer: '308', hint: '14 × 2 = 28; 28 × 11 = 308 (carry 1!).', solutionSteps: ['14 × 2 = 28.', '28 × 11: 2+8=10 → 308.'], targetSeconds: 10 },
          { id: 'ty-4', question: '12 × 44', answer: '528', hint: '12 × 4 = 48; 48 × 11 = 528.', solutionSteps: ['12 × 4 = 48.', '48 × 11: 4+8=12 → 528.'], targetSeconds: 10 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch09',
    chapterNumber: 9,
    chapterTitle: 'Multiplying Decimals',
    worldId: 'super-shortcuts',
    color: 'from-sky-400 to-indigo-600',
    emoji: '🐸',
    summary: 'Hop the decimal point like a frog — and use the secret ".0" trick to beat the system!',
    methods: [
      {
        id: 'ch09-m1',
        slug: 'm1-multiplying-decimals',
        methodNumber: '9.1',
        methodName: 'IGNORING & PLACING THE DECIMAL POINT',
        subtitle: 'Ignore the dots, multiply normally, then hop the dot back in!',
        bookPage: 'pp. 77–82',
        difficulty: 1,
        badge: { icon: '🐸', name: 'Decimal Hopper' },
        visualEngine: 'decimal-shift',
        kidIntro: 'Decimals are NOT scary! Hide the decimal points, multiply with your Speed Math circles, then count the total hops and drop the dot back in!',
        steps: [
          { stepNumber: 1, title: 'Hide the Decimal Points', description: 'Pretend the decimal points aren’t there and multiply the whole numbers.', tip: '1.2 × 1.4 becomes 12 × 14 = 168!' },
          { stepNumber: 2, title: 'Count Digits After the Dots', description: 'Count EVERY digit to the right of the decimal point in BOTH numbers.', tip: '1.2 has 1 digit; 1.4 has 1 digit → Total = 2 hops!' },
          { stepNumber: 3, title: 'Frog-Hop Left!', description: 'Start at the right end of your answer and hop left that many places!', tip: '168 → hop 2 left → 1.68! Add leading zeros if you run out of digits (0.0182)!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '1.2 × 1.4',
            answer: '1.68',
            visual: { factorA: '1.2', factorB: '1.4', wholeA: 12, wholeB: 14, wholeResult: '168', decimalsA: 1, decimalsB: 1, totalHops: 2, finalAnswer: '1.68', paddedDigits: '168', dotIndex: 1 },
            walkthrough: [
              'Hide the dots: 1.2 × 1.4 becomes 12 × 14.',
              'Use Teen Circles on 12 × 14: 160 + 8 = 168.',
              'Count decimal places: 1 in 1.2 + 1 in 1.4 = 2 total hops!',
              'Hop the dot 2 places left in 168 → 1.68!'
            ],
            dragChallenge: {
              instruction: 'Hop the decimal point into the exact right spot for 1.2 × 1.4 (12 × 14 = 168)!',
              slots: [
                { id: 'hops', label: 'Total decimal hops', expected: '2', zoneHint: '1 + 1' },
                { id: 'placed', label: 'Final decimal answer', expected: '1.68', zoneHint: 'Hop 2 left in 168' }
              ],
              tiles: ['2', '1.68', '16.8', '0.168', '1', '3'],
              celebration: 'Ribbit! Right on the lily pad: 1.68!'
            }
          },
          {
            id: 'ex-2',
            problem: '0.13 × 0.14',
            answer: '0.0182',
            visual: { factorA: '0.13', factorB: '0.14', wholeA: 13, wholeB: 14, wholeResult: '182', decimalsA: 2, decimalsB: 2, totalHops: 4, finalAnswer: '0.0182', paddedDigits: '00182', dotIndex: 1 },
            walkthrough: [
              'Hide the dots: 13 × 14 = 182.',
              'Count decimal digits: 2 in 0.13 + 2 in 0.14 = 4 total hops!',
              '182 only has 3 digits, so add a helper zero in front: 0182.',
              'Hop 4 places left → 0.0182!'
            ],
            dragChallenge: {
              instruction: 'Careful — 4 decimal hops! Place the decimal for 0.13 × 0.14 (13 × 14 = 182).',
              slots: [
                { id: 'hops', label: 'Total decimal hops', expected: '4', zoneHint: '2 + 2' },
                { id: 'placed', label: 'Final decimal answer', expected: '0.0182', zoneHint: '4 digits after dot!' }
              ],
              tiles: ['4', '0.0182', '0.182', '1.82', '3', '2'],
              celebration: 'Super precision! 0.0182!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '1.2 × 1.2', answer: '1.44', hint: '12 × 12 = 144; 2 hops left → 1.44.', solutionSteps: ['12 × 12 = 144.', '1 + 1 = 2 decimal places.', 'Answer: 1.44.'], targetSeconds: 7 },
          { id: 'ty-2', question: '1.4 × 1.4', answer: '1.96', hint: '14 × 14 = 196; 2 hops left → 1.96.', solutionSteps: ['14 × 14 = 196.', '2 decimal places.', 'Answer: 1.96.'], targetSeconds: 8 },
          { id: 'ty-3', question: '12 × 0.14', answer: '1.68', hint: '12 × 14 = 168; 0 + 2 = 2 hops left.', solutionSteps: ['12 × 14 = 168.', '0 + 2 = 2 decimal places.', 'Answer: 1.68.'], targetSeconds: 8 },
          { id: 'ty-4', question: '96 × 0.97', answer: '93.12', hint: '96 × 97 = 9,312; 2 hops left.', solutionSteps: ['96 × 97 = 9,312.', '2 decimal places.', 'Answer: 93.12.'], targetSeconds: 10 },
          { id: 'ty-5', question: '0.96 × 9.6', answer: '9.216', hint: '96 × 96 = 9,216; 2 + 1 = 3 hops left.', solutionSteps: ['96 × 96 = 9,216.', '2 + 1 = 3 decimal places.', 'Answer: 9.216.'], targetSeconds: 10 },
          { id: 'ty-6', question: '5 × 1.5', answer: '7.5', hint: '5 × 15 = 75; 1 hop left.', solutionSteps: ['5 × 15 = 75.', '1 decimal place.', 'Answer: 7.5.'], targetSeconds: 7 },
          { id: 'ty-7', question: '22 × 2.4', answer: '52.8', hint: '22 × 24 = 528 (Ref 20); 1 hop left.', solutionSteps: ['22 × 24 = 528.', '1 decimal place.', 'Answer: 52.8.'], targetSeconds: 10 },
          { id: 'ty-8', question: '0.48 × 4.8', answer: '2.304', hint: '48 × 48 = 2,304 (Ref 50); 2 + 1 = 3 hops.', solutionSteps: ['48 × 48 = 2,304.', '3 decimal places.', 'Answer: 2.304.'], targetSeconds: 12 },
          { id: 'ty-9', question: '0.048 × 0.48', answer: '0.02304', hint: '48 × 48 = 2,304; 3 + 2 = 5 hops left.', solutionSteps: ['48 × 48 = 2,304.', '3 + 2 = 5 decimal places.', 'Answer: 0.02304.'], targetSeconds: 13 },
          { id: 'ty-10', question: '0.0023 × 0.23', answer: '0.000529', hint: '23 × 23 = 529 (Ref 20); 4 + 2 = 6 hops left.', solutionSteps: ['23 × 23 = 529.', '4 + 2 = 6 decimal places.', 'Answer: 0.000529.'], targetSeconds: 14 }
        ]
      },
      {
        id: 'ch09-m2',
        slug: 'm2-beating-the-system-decimals',
        methodNumber: '9.2',
        methodName: 'BEATING THE SYSTEM (THE .0 TRICK)',
        subtitle: 'Turn 8 × 79 into 8.0 × 79 so both numbers are close to 100!',
        bookPage: 'pp. 83–86',
        difficulty: 2,
        badge: { icon: '🧠', name: 'System Hacker' },
        visualEngine: 'decimal-shift',
        kidIntro: 'Sneaky genius trick! 8 and 79 are far apart — so turn 8 into 8.0 (think 80), multiply 80 × 79 with Ref (100), then hop the decimal 1 place left!',
        steps: [
          { stepNumber: 1, title: 'Add ".0" to the Smaller Number', description: 'Writing 8 as 8.0 does not change its value — it just lets you treat it as 80!', tip: '8 × 79 → 8.0 × 79 (1 decimal place!).' },
          { stepNumber: 2, title: 'Use Reference (100)', description: 'Now 80 and 79 are BOTH near 100! Circles: -20 and -21.', tip: '79 - 20 = 59 → 5,900. Circles: 20 × 21 = 420 → 6,320!' },
          { stepNumber: 3, title: 'Hop Back 1 Decimal Place', description: 'Because we added ".0", drop the trailing zero (1 hop left)!', tip: '6,320 → 632.0 = 632!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '8 × 79',
            answer: '632',
            visual: { factorA: '8.0', factorB: '79', wholeA: 80, wholeB: 79, wholeResult: '6320', decimalsA: 1, decimalsB: 0, totalHops: 1, finalAnswer: '632', paddedDigits: '6320', dotIndex: 3, trickNote: 'Ref 100: 80(-20) × 79(-21) = 5,900 + 420 = 6,320' },
            walkthrough: [
              '8 and 79 don’t share a reference — beat the system by writing 8.0 × 79!',
              'Multiply 80 × 79 with Ref (100): circles -20 and -21.',
              '79 - 20 = 59 → 5,900. Circles: 20 × 21 = 420 → 6,320.',
              'Hop 1 place left for the .0 → 632!'
            ],
            dragChallenge: {
              instruction: 'Beat the system on 8 × 79 using 8.0 × 79 (80 × 79 = 6,320)!',
              slots: [
                { id: 'hops', label: 'Hops for ".0"', expected: '1', zoneHint: '8.0 has 1 decimal place' },
                { id: 'placed', label: 'Final answer', expected: '632', zoneHint: '6,320 hopped 1 left' }
              ],
              tiles: ['1', '632', '63.2', '6320', '2', '642'],
              celebration: 'System officially beaten! 8 × 79 = 632!'
            }
          },
          {
            id: 'ex-2',
            problem: '98 × 968',
            answer: '94864',
            visual: { factorA: '98.0', factorB: '968', wholeA: 980, wholeB: 968, wholeResult: '948640', decimalsA: 1, decimalsB: 0, totalHops: 1, finalAnswer: '94864', paddedDigits: '948640', dotIndex: 5, trickNote: 'Ref 1000: 980(-20) × 968(-32) = 948,000 + 640 = 948,640' },
            walkthrough: [
              'Write 98 as 98.0 so we can use Reference (1,000)!',
              '980 is -20 below 1,000; 968 is -32 below 1,000.',
              '968 - 20 = 948 → 948,000. Circles: 20 × 32 = 640 → 948,640.',
              'Hop 1 left → 94,864!'
            ],
            dragChallenge: {
              instruction: 'Beat the system on 98 × 968 (980 × 968 = 948,640)!',
              slots: [
                { id: 'hops', label: 'Hops for ".0"', expected: '1', zoneHint: '98.0 has 1 decimal' },
                { id: 'placed', label: 'Final answer', expected: '94864', zoneHint: 'Drop the last 0!' }
              ],
              tiles: ['1', '94864', '9486.4', '948640', '2', '95864'],
              celebration: 'Super hacker! 98 × 968 = 94,864!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '9 × 82', answer: '738', hint: '9.0 × 82 → Ref 100: 90(-10) × 82(-18) = 7,200 + 180 = 7,380 → 738.', solutionSteps: ['Write 9.0 × 82 (think 90 × 82).', 'Ref 100: -10 and -18.', '82 - 10 = 72 → 7,200; 10 × 18 = 180 → 7,380.', 'Hop 1 left → 738.'], targetSeconds: 11 },
          { id: 'ty-2', question: '9 × 79', answer: '711', hint: '90(-10) × 79(-21) = 6,900 + 210 = 7,110 → 711.', solutionSteps: ['90 × 79: circles -10, -21.', '79 - 10 = 69 → 6,900; 10 × 21 = 210 → 7,110.', 'Hop 1 left → 711.'], targetSeconds: 11 },
          { id: 'ty-3', question: '9 × 77', answer: '693', hint: '90(-10) × 77(-23) = 6,700 + 230 = 6,930 → 693.', solutionSteps: ['90 × 77: circles -10, -23.', '77 - 10 = 67 → 6,700; 10 × 23 = 230 → 6,930.', 'Hop 1 left → 693.'], targetSeconds: 11 },
          { id: 'ty-4', question: '8 × 75', answer: '600', hint: '80(-20) × 75(-25) = 5,500 + 500 = 6,000 → 600.', solutionSteps: ['80 × 75: circles -20, -25.', '75 - 20 = 55 → 5,500; 20 × 25 = 500 → 6,000.', 'Hop 1 left → 600.'], targetSeconds: 11 },
          { id: 'ty-5', question: '7 × 89', answer: '623', hint: '70(-30) × 89(-11) = 5,900 + 330 = 6,230 → 623.', solutionSteps: ['70 × 89: circles -30, -11.', '89 - 30 = 59 → 5,900; 30 × 11 = 330 → 6,230.', 'Hop 1 left → 623.'], targetSeconds: 12 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch10',
    chapterNumber: 10,
    chapterTitle: 'Multiplication Using Two Reference Numbers',
    worldId: 'reference-master',
    color: 'from-indigo-500 to-violet-600',
    emoji: '🔗',
    summary: 'Multiply ANY two numbers — no matter how far apart — by pairing two linked reference numbers!',
    methods: [
      {
        id: 'ch10-m1',
        slug: 'm1-two-references-whole-multiples',
        methodNumber: '10.1',
        methodName: 'TWO REFERENCE NUMBERS (R × k)',
        subtitle: 'Multiply numbers far apart like 8 × 37 or 96 × 289!',
        bookPage: 'pp. 87–94',
        difficulty: 3,
        badge: { icon: '🔗', name: 'Twin-Ref Master' },
        visualEngine: 'two-references',
        kidIntro: 'What if one number is near 10 (like 8) and the other is near 40 (like 37)? Link them together as (10 × 4)!',
        steps: [
          { stepNumber: 1, title: 'Link Two References (R × k)', description: 'Pick main reference R for the first number and a multiple (R × k) near the second number.', tip: 'For 8 × 37, use (10 × 4) because 10 is near 8 and 40 is near 37!' },
          { stepNumber: 2, title: 'Draw Circles for Each Number', description: 'Compare 8 to 10 (-2) and compare 37 to 40 (-3).', tip: 'Each number compares to ITS OWN reference!' },
          { stepNumber: 3, title: 'Multiply First Circle by k', description: 'Multiply the first circle (-2) by the factor 4 to get a second circle (-8), then combine with 37!', tip: '-2 × 4 = -8, then 37 - 8 = 29 → ×10 = 290!' },
          { stepNumber: 4, title: 'Add Original Circles’ Product', description: 'Multiply the ORIGINAL two circles (-2 × -3 = +6) and add to 290!', tip: '290 + 6 = 296!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '8 × 37',
            answer: '296',
            visual: { a: 8, b: 37, baseRef: 10, factorLabel: '× 4', secondRef: 40, diffA: -2, diffB: -3, scaledDiffA: -8, crossResult: 29, subtotal: 290, circleProduct: 6, finalAnswer: 296 },
            walkthrough: [
              'Use linked references (10 × 4) for 8 × 37 (refs 10 and 40).',
              '8 is -2 from 10; 37 is -3 from 40.',
              'Multiply first circle by 4: -2 × 4 = -8. Now 37 - 8 = 29 → ×10 = 290!',
              'Multiply ORIGINAL circles: 2 × 3 = 6 → 290 + 6 = 296!'
            ],
            dragChallenge: {
              instruction: 'Connect (10 × 4) to solve 8 × 37!',
              slots: [
                { id: 'diffA', label: 'Circle for 8 (ref 10)', expected: '-2', zoneHint: '8 - 10' },
                { id: 'scaledDiffA', label: 'Scaled (-2 × 4)', expected: '-8', zoneHint: '-2 × 4' },
                { id: 'subtotal', label: '(37 - 8) × 10', expected: '290', zoneHint: '29 × 10' },
                { id: 'prod', label: 'Original circles (-2×-3)', expected: '6', zoneHint: '2 × 3' }
              ],
              tiles: ['-2', '-8', '290', '6', '300', '24'],
              celebration: 'Twin-reference triumph! 8 × 37 = 296!'
            }
          },
          {
            id: 'ex-2',
            problem: '96 × 289',
            answer: '27744',
            visual: { a: 96, b: 289, baseRef: 100, factorLabel: '× 3', secondRef: 300, diffA: -4, diffB: -11, scaledDiffA: -12, crossResult: 277, subtotal: 27700, circleProduct: 44, finalAnswer: 27744 },
            walkthrough: [
              'Use (100 × 3) for 96 × 289 (refs 100 and 300).',
              '96 is -4 below 100; 289 is -11 below 300.',
              'Scale first circle: -4 × 3 = -12. Crossways: 289 - 12 = 277 → ×100 = 27,700!',
              'Original circles: 4 × 11 = 44 → 27,700 + 44 = 27,744!'
            ],
            dragChallenge: {
              instruction: 'Solve giant 96 × 289 with (100 × 3)!',
              slots: [
                { id: 'diffA', label: 'Circle for 96 (ref 100)', expected: '-4', zoneHint: '96 - 100' },
                { id: 'scaledDiffA', label: 'Scaled (-4 × 3)', expected: '-12', zoneHint: '-4 × 3' },
                { id: 'subtotal', label: '(289 - 12) × 100', expected: '27700', zoneHint: '277 × 100' },
                { id: 'prod', label: 'Original circles (-4×-11)', expected: '44', zoneHint: '4 × 11' }
              ],
              tiles: ['-4', '-12', '27700', '44', '28500', '33'],
              celebration: 'Mind-blowing! 96 × 289 = 27,744!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '9 × 68', answer: '612', hint: '(10 × 7): 9(-1), 68(-2). Scale -1×7=-7 → (68-7)×10 = 610 + 2.', solutionSteps: ['Ref (10 × 7): 9(-1), 68(-2).', '-1 × 7 = -7; 68 - 7 = 61 → 610.', '1 × 2 = 2 → 612.'], targetSeconds: 12 },
          { id: 'ty-2', question: '8 × 79', answer: '632', hint: '(10 × 8): 8(-2), 79(-1). Scale -2×8=-16 → (79-16)×10 = 630 + 2.', solutionSteps: ['Ref (10 × 8): 8(-2), 79(-1).', '-2 × 8 = -16; 79 - 16 = 63 → 630.', '2 × 1 = 2 → 632.'], targetSeconds: 12 },
          { id: 'ty-3', question: '94 × 192', answer: '18048', hint: '(100 × 2): 94(-6), 192(-8). Scale -6×2=-12 → (192-12)×100 = 18,000 + 48.', solutionSteps: ['Ref (100 × 2): 94(-6), 192(-8).', '-6 × 2 = -12; 192 - 12 = 180 → 18,000.', '6 × 8 = 48 → 18,048.'], targetSeconds: 15 },
          { id: 'ty-4', question: '98 × 168', answer: '16464', hint: '(100 × 2): 98(-2), 168(-32). Scale -2×2=-4 → (168-4)×100 = 16,400 + 64.', solutionSteps: ['Ref (100 × 2): 98(-2), 168(-32).', '-2 × 2 = -4; 168 - 4 = 164 → 16,400.', '2 × 32 = 64 → 16,464.'], targetSeconds: 15 }
        ]
      },
      {
        id: 'ch10-m2',
        slug: 'm2-easy-multiplication-by-9',
        methodNumber: '10.2',
        methodName: 'EASY MULTIPLICATION BY 9',
        subtitle: 'Multiply ANY number by 9 effortlessly using (10 × nearest ten)!',
        bookPage: 'pp. 94–96',
        difficulty: 2,
        badge: { icon: '9️⃣', name: 'Nine-Time Wizard' },
        visualEngine: 'two-references',
        kidIntro: 'Because 9 is just -1 below 10, multiplying ANY number by 9 using two references is super fast!',
        steps: [
          { stepNumber: 1, title: 'Pick (10 × next ten)', description: 'For 9 × 76, pick (10 × 8) so the second reference is 80.', tip: '9 is -1 from 10; 76 is -4 from 80.' },
          { stepNumber: 2, title: 'Subtract the Factor (8) from 76', description: 'Because 9’s circle is -1, scaling by 8 just means -8!', tip: '76 - 8 = 68 → ×10 = 680!' },
          { stepNumber: 3, title: 'Add 1 × Second Circle', description: 'Just add the second circle’s size (4)!', tip: '680 + 4 = 684!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '9 × 76',
            answer: '684',
            visual: { a: 9, b: 76, baseRef: 10, factorLabel: '× 8', secondRef: 80, diffA: -1, diffB: -4, scaledDiffA: -8, crossResult: 68, subtotal: 680, circleProduct: 4, finalAnswer: 684 },
            walkthrough: [
              'Multiply 9 × 76 with (10 × 8) → refs 10 and 80.',
              '9 is -1 from 10; 76 is -4 from 80.',
              'Scale -1 × 8 = -8. Subtract: 76 - 8 = 68 → 680.',
              'Add 1 × 4 = 4 → 684!'
            ],
            dragChallenge: {
              instruction: 'Use the Easy-9 trick on 9 × 76 with (10 × 8)!',
              slots: [
                { id: 'diffA', label: 'Circle for 9', expected: '-1', zoneHint: '9 - 10' },
                { id: 'scaledDiffA', label: 'Scaled (-1 × 8)', expected: '-8', zoneHint: '-1 × 8' },
                { id: 'subtotal', label: '(76 - 8) × 10', expected: '680', zoneHint: '68 × 10' },
                { id: 'prod', label: '1 × 4', expected: '4', zoneHint: 'Original circles' }
              ],
              tiles: ['-1', '-8', '680', '4', '690', '8'],
              celebration: 'Cloud nine! 9 × 76 = 684!'
            }
          },
          {
            id: 'ex-2',
            problem: '9 × 486',
            answer: '4374',
            visual: { a: 9, b: 486, baseRef: 10, factorLabel: '× 49', secondRef: 490, diffA: -1, diffB: -4, scaledDiffA: -49, crossResult: 437, subtotal: 4370, circleProduct: 4, finalAnswer: 4374 },
            walkthrough: [
              'Even 3 digits! Use (10 × 49) for 9 × 486 (ref 490).',
              '9 is -1; 486 is -4 below 490.',
              'Subtract 49 from 486 (subtract 50, add 1): 437 → 4,370!',
              'Add 1 × 4 = 4 → 4,374!'
            ],
            dragChallenge: {
              instruction: 'Solve 9 × 486 using (10 × 49)!',
              slots: [
                { id: 'diffA', label: 'Circle for 9', expected: '-1', zoneHint: '9 - 10' },
                { id: 'scaledDiffA', label: 'Scaled (-1 × 49)', expected: '-49', zoneHint: '-1 × 49' },
                { id: 'subtotal', label: '(486 - 49) × 10', expected: '4370', zoneHint: '437 × 10' },
                { id: 'prod', label: '1 × 4', expected: '4', zoneHint: 'Original circles' }
              ],
              tiles: ['-1', '-49', '4370', '4', '4380', '6'],
              celebration: 'Nine-times genius! 9 × 486 = 4,374!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '9 × 64', answer: '576', hint: '(10 × 7): 64 - 7 = 57 → 570 + 6 = 576.', solutionSteps: ['Ref (10 × 7): 9(-1), 64(-6).', '64 - 7 = 57 → 570.', '570 + 6 = 576.'], targetSeconds: 10 },
          { id: 'ty-2', question: '9 × 83', answer: '747', hint: '(10 × 9): 83 - 9 = 74 → 740 + 7 = 747.', solutionSteps: ['Ref (10 × 9): 9(-1), 83(-7).', '83 - 9 = 74 → 740.', '740 + 7 = 747.'], targetSeconds: 10 },
          { id: 'ty-3', question: '9 × 57', answer: '513', hint: '(10 × 6): 57 - 6 = 51 → 510 + 3 = 513.', solutionSteps: ['Ref (10 × 6): 9(-1), 57(-3).', '57 - 6 = 51 → 510.', '510 + 3 = 513.'], targetSeconds: 10 },
          { id: 'ty-4', question: '9 × 245', answer: '2205', hint: '(10 × 25): 245 - 25 = 220 → 2,200 + 5 = 2,205.', solutionSteps: ['Ref (10 × 25): 9(-1), 245(-5).', '245 - 25 = 220 → 2,200.', '2,200 + 5 = 2,205.'], targetSeconds: 12 }
        ]
      },
      {
        id: 'ch10-m3',
        slug: 'm3-two-references-fractions-decimals',
        methodNumber: '10.3',
        methodName: 'FRACTIONS, DIVISION & DECIMALS AS FACTORS',
        subtitle: 'Use (100 ÷ 2), (100 × 3½), or (100 × 0.6) to unlock ANY pair of numbers!',
        bookPage: 'pp. 96–105',
        difficulty: 3,
        badge: { icon: '👑', name: 'Reference Grandmaster' },
        visualEngine: 'two-references',
        kidIntro: 'Your second reference doesn’t even have to be bigger — you can DIVIDE by 2 (100 ÷ 2 = 50), or multiply by 0.6 (60) or 3½ (350)!',
        steps: [
          { stepNumber: 1, title: 'Choose a Smart Factor', description: 'For 96 × 48, pick (100 ÷ 2) → refs 100 and 50! For 98 × 58, pick (100 × 0.6) → refs 100 and 60!', tip: 'Pick a factor that divides evenly into your first circle!' },
          { stepNumber: 2, title: 'Apply Factor to First Circle', description: 'Divide (or multiply) the first circle by your factor!', tip: 'For 96 × 48: -4 ÷ 2 = -2!' },
          { stepNumber: 3, title: 'Combine Crossways & × Main Ref', description: 'Combine with the second number, then multiply by 100!', tip: '48 - 2 = 46 → ×100 = 4,600!' },
          { stepNumber: 4, title: 'Add Original Circle Product', description: 'Multiply the original two circles (-4 × -2 = 8) and add!', tip: '4,600 + 8 = 4,608!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '96 × 48',
            answer: '4608',
            visual: { a: 96, b: 48, baseRef: 100, factorLabel: '÷ 2', secondRef: 50, diffA: -4, diffB: -2, scaledDiffA: -2, crossResult: 46, subtotal: 4600, circleProduct: 8, finalAnswer: 4608 },
            walkthrough: [
              'Use (100 ÷ 2) for 96 × 48 (refs 100 and 50).',
              '96 is -4 below 100; 48 is -2 below 50.',
              'Divide first circle by 2: -4 ÷ 2 = -2. Crossways: 48 - 2 = 46 → 4,600!',
              'Original circles: 4 × 2 = 8 → 4,608!'
            ],
            dragChallenge: {
              instruction: 'Use (100 ÷ 2) to solve 96 × 48!',
              slots: [
                { id: 'diffA', label: 'Circle for 96 (ref 100)', expected: '-4', zoneHint: '96 - 100' },
                { id: 'scaledDiffA', label: 'Scaled (-4 ÷ 2)', expected: '-2', zoneHint: '-4 ÷ 2' },
                { id: 'subtotal', label: '(48 - 2) × 100', expected: '4600', zoneHint: '46 × 100' },
                { id: 'prod', label: 'Original circles (-4×-2)', expected: '8', zoneHint: '4 × 2' }
              ],
              tiles: ['-4', '-2', '4600', '8', '4400', '4'],
              celebration: 'Division-factor wizard! 96 × 48 = 4,608!'
            }
          },
          {
            id: 'ex-2',
            problem: '94 × 345',
            answer: '32430',
            visual: { a: 94, b: 345, baseRef: 100, factorLabel: '× 3½', secondRef: 350, diffA: -6, diffB: -5, scaledDiffA: -21, crossResult: 324, subtotal: 32400, circleProduct: 30, finalAnswer: 32430 },
            walkthrough: [
              'Use (100 × 3½) for 94 × 345 (refs 100 and 350).',
              '94 is -6 below 100; 345 is -5 below 350.',
              'Scale -6 × 3½ = -21. Crossways: 345 - 21 = 324 → 32,400!',
              'Original circles: 6 × 5 = 30 → 32,430!'
            ],
            dragChallenge: {
              instruction: 'Tackle 94 × 345 using (100 × 3½)!',
              slots: [
                { id: 'diffA', label: 'Circle for 94', expected: '-6', zoneHint: '94 - 100' },
                { id: 'scaledDiffA', label: 'Scaled (-6 × 3½)', expected: '-21', zoneHint: '-18 + -3' },
                { id: 'subtotal', label: '(345 - 21) × 100', expected: '32400', zoneHint: '324 × 100' },
                { id: 'prod', label: 'Original circles (-6×-5)', expected: '30', zoneHint: '6 × 5' }
              ],
              tiles: ['-6', '-21', '32400', '30', '32700', '18'],
              celebration: 'Grandmaster unlocked! 94 × 345 = 32,430!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '92 × 147', answer: '13524', hint: '(100 × 1½): 92(-8), 147(-3). Scale -8×1.5=-12 → (147-12)×100 = 13,500 + 24.', solutionSteps: ['Ref (100 × 1½): 92(-8), 147(-3).', '-8 × 1½ = -12; 147 - 12 = 135 → 13,500.', '8 × 3 = 24 → 13,524.'], targetSeconds: 16 },
          { id: 'ty-2', question: '88 × 172', answer: '15136', hint: '(100 × 1¾) or (100 × 2): with (100×2), 88(-12), 172(-28) → scale -24 → 14,800 + 336 = 15,136.', solutionSteps: ['Ref (100 × 1¾): 88(-12), 172(-3).', '-12 × 1¾ = -21; 172 - 21 = 151 → 15,100.', '12 × 3 = 36 → 15,136.'], targetSeconds: 18 },
          { id: 'ty-3', question: '94 × 68', answer: '6392', hint: '(100 × 0.7): 94(-6), 68(-2). Scale -6×0.7=-4.2 → (68-4.2)×100 = 6,380 + 12.', solutionSteps: ['Ref (100 × 0.7): 94(-6), 68(-2).', '-6 × 0.7 = -4.2; 68 - 4.2 = 63.8 → 6,380.', '6 × 2 = 12 → 6,392.'], targetSeconds: 18 },
          { id: 'ty-4', question: '96 × 372', answer: '35712', hint: '(100 × 3¾): 96(-4), 372(-3). Scale -4×3.75=-15 → (372-15)×100 = 35,700 + 12.', solutionSteps: ['Ref (100 × 3¾): 96(-4), 372(-3).', '-4 × 3¾ = -15; 372 - 15 = 357 → 35,700.', '4 × 3 = 12 → 35,712.'], targetSeconds: 18 }
        ]
      }
    ]
  }
];
