// Chapters 11 to 15 — Addition, Subtraction, Simple Division, Long Division by Factors, Standard Long Division
export const part3Chapters = [
  {
    chapterId: 'ch11',
    chapterNumber: 11,
    chapterTitle: 'Addition',
    worldId: 'add-sub-wiz',
    color: 'from-amber-400 to-yellow-500',
    emoji: '➕',
    summary: 'Add huge numbers in your head by rounding up, going left-to-right, making tens, and checking with 9s!',
    methods: [
      {
        id: 'ch11-m1',
        slug: 'm1-round-up-and-adjust-addition',
        methodNumber: '11.1',
        methodName: 'ROUND UP & ADJUST (AND SPLIT & ADD)',
        subtitle: 'Turn 297 into 300, add it fast, then take away the extra 3!',
        bookPage: 'pp. 106–111',
        difficulty: 1,
        badge: { icon: '🎈', name: 'Round-Up Adder' },
        visualEngine: 'round-adjust',
        kidIntro: 'Adding 9, 8, 48, or 297 is SO easy when you round up to a friendly zero number (10, 50, 300), add it, and hop back the tiny extra!',
        steps: [
          { stepNumber: 1, title: 'Spot the Friendly Neighbor', description: 'Round the near-round number up to the nearest 10, 100, or 1,000!', tip: '9 → 10 (-1); 48 → 50 (-2); 297 → 300 (-3)!' },
          { stepNumber: 2, title: 'Add the Friendly Number', description: 'Adding a round number only changes one digit — super easy!', tip: '531 + 300 = 831!' },
          { stepNumber: 3, title: 'Hop Back the Tiny Extra', description: 'Subtract the tiny amount you added when rounding up!', tip: '831 - 3 = 828!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '531 + 297',
            answer: '828',
            visual: { mode: 'add-round', original: 531, addend: 297, rounded: 300, adjust: -3, stepA: '531 + 300 = 831', stepB: '831 - 3 = 828', expression: '531 + 300 - 3', finalAnswer: 828 },
            walkthrough: [
              'Add 531 + 297! Notice 297 is only 3 away from 300!',
              'Step 1: Add the friendly 300 → 531 + 300 = 831.',
              'Step 2: We added 3 too much, so hop back 3: 831 - 3 = 828!',
              'Instant mental addition: 828!'
            ],
            dragChallenge: {
              instruction: 'Round 297 up to 300 and adjust to solve 531 + 297!',
              slots: [
                { id: 'rounded', label: 'Round 297 up to', expected: '300', zoneHint: 'Nearest hundred' },
                { id: 'partA', label: '531 + 300', expected: '831', zoneHint: 'Easy add!' },
                { id: 'partB', label: 'Hop back (subtract)', expected: '3', zoneHint: '300 - 297' },
                { id: 'final', label: '831 - 3', expected: '828', zoneHint: 'Final answer' }
              ],
              tiles: ['300', '831', '3', '828', '834', '200'],
              celebration: 'Smooth operator! 531 + 297 = 828!'
            }
          },
          {
            id: 'ex-2',
            problem: '2,351 + 489',
            answer: '2840',
            visual: { mode: 'add-round', original: 2351, addend: 489, rounded: 500, adjust: -11, stepA: '2,351 + 500 = 2,851', stepB: '2,851 - 11 = 2,840', expression: '2,351 + 500 - 11', finalAnswer: 2840 },
            walkthrough: [
              'Add 2,351 + 489! 489 is just 11 below 500.',
              'Add 500 first: 2,351 + 500 = 2,851.',
              'Take away 11 (take away 10 → 2,841, then 1 → 2,840)!',
              'Answer: 2,840!'
            ],
            dragChallenge: {
              instruction: 'Solve 2,351 + 489 by jumping +500 and hopping back -11!',
              slots: [
                { id: 'rounded', label: 'Round 489 up to', expected: '500', zoneHint: 'Nearest hundred' },
                { id: 'partA', label: '2,351 + 500', expected: '2851', zoneHint: 'Easy add!' },
                { id: 'partB', label: 'Hop back', expected: '11', zoneHint: '500 - 489' },
                { id: 'final', label: '2,851 - 11', expected: '2840', zoneHint: 'Final answer' }
              ],
              tiles: ['500', '2851', '11', '2840', '2862', '9'],
              celebration: 'Speed addition champ! 2,840!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '24 + 10', answer: '34', hint: 'Just bump the tens digit by 1!', solutionSteps: ['24 + 10 = 34.'], targetSeconds: 4 },
          { id: 'ty-2', question: '38 + 10', answer: '48', hint: 'Bump the tens digit by 1!', solutionSteps: ['38 + 10 = 48.'], targetSeconds: 4 },
          { id: 'ty-3', question: '83 + 10', answer: '93', hint: '8 tens + 1 ten = 9 tens → 93.', solutionSteps: ['83 + 10 = 93.'], targetSeconds: 4 },
          { id: 'ty-4', question: '67 + 10', answer: '77', hint: '6 tens + 1 ten = 7 tens → 77.', solutionSteps: ['67 + 10 = 77.'], targetSeconds: 4 },
          { id: 'ty-5', question: '25 + 9', answer: '34', hint: '25 + 10 - 1 = 34.', solutionSteps: ['25 + 10 = 35.', '35 - 1 = 34.'], targetSeconds: 5 },
          { id: 'ty-6', question: '46 + 9', answer: '55', hint: '46 + 10 - 1 = 55.', solutionSteps: ['46 + 10 = 56.', '56 - 1 = 55.'], targetSeconds: 5 },
          { id: 'ty-7', question: '72 + 9', answer: '81', hint: '72 + 10 - 1 = 81.', solutionSteps: ['72 + 10 = 82.', '82 - 1 = 81.'], targetSeconds: 5 },
          { id: 'ty-8', question: '56 + 8', answer: '64', hint: '56 + 10 - 2 = 64.', solutionSteps: ['56 + 10 = 66.', '66 - 2 = 64.'], targetSeconds: 5 },
          { id: 'ty-9', question: '37 + 8', answer: '45', hint: '37 + 10 - 2 = 45.', solutionSteps: ['37 + 10 = 47.', '47 - 2 = 45.'], targetSeconds: 5 },
          { id: 'ty-10', question: '65 + 7', answer: '72', hint: '65 + 10 - 3 = 72.', solutionSteps: ['65 + 10 = 75.', '75 - 3 = 72.'], targetSeconds: 5 },
          { id: 'ty-11', question: '26 + 21', answer: '47', hint: 'Split: 26 + 20 = 46, then + 1 = 47.', solutionSteps: ['26 + 20 = 46.', '46 + 1 = 47.'], targetSeconds: 5 },
          { id: 'ty-12', question: '43 + 32', answer: '75', hint: '43 + 30 = 73, + 2 = 75.', solutionSteps: ['43 + 30 = 73.', '73 + 2 = 75.'], targetSeconds: 5 },
          { id: 'ty-13', question: '64 + 12', answer: '76', hint: '64 + 10 = 74, + 2 = 76.', solutionSteps: ['64 + 10 = 74.', '74 + 2 = 76.'], targetSeconds: 5 },
          { id: 'ty-14', question: '56 + 41', answer: '97', hint: '56 + 40 = 96, + 1 = 97.', solutionSteps: ['56 + 40 = 96.', '96 + 1 = 97.'], targetSeconds: 5 },
          { id: 'ty-15', question: '531 + 297', answer: '828', hint: '531 + 300 - 3 = 828.', solutionSteps: ['531 + 300 = 831.', '831 - 3 = 828.'], targetSeconds: 8 },
          { id: 'ty-16', question: '333 + 249', answer: '582', hint: '333 + 250 - 1 = 582.', solutionSteps: ['333 + 250 = 583.', '583 - 1 = 582.'], targetSeconds: 8 },
          { id: 'ty-17', question: '4,537 + 388', answer: '4925', hint: '4,537 + 400 - 12 = 4,925.', solutionSteps: ['4,537 + 400 = 4,937.', '4,937 - 12 = 4,925.'], targetSeconds: 10 }
        ]
      },
      {
        id: 'ch11-m2',
        slug: 'm2-left-to-right-and-making-tens',
        methodNumber: '11.2',
        methodName: 'LEFT-TO-RIGHT ADDITION & MAKING TENS',
        subtitle: 'Add big place values first, and pair up best-friend numbers that make 10!',
        bookPage: 'pp. 111–113',
        difficulty: 1,
        badge: { icon: '🤝', name: 'Ten-Maker' },
        visualEngine: 'round-adjust',
        kidIntro: 'Your brain reads numbers from LEFT to RIGHT — so add from LEFT to RIGHT! And when adding a list of numbers, hunt for pairs that make 10!',
        steps: [
          { stepNumber: 1, title: 'Add Left to Right', description: 'Start with thousands, then hundreds, then tens, then ones — keeping a running total!', tip: '5,164 + 2,938: 5,164 + 2,000 = 7,164 → +900 = 8,064 → +30 = 8,094 → +8 = 8,102!' },
          { stepNumber: 2, title: 'Hunt for Ten-Friends!', description: 'Pair up 1+9, 2+8, 3+7, 4+6, 5+5 first!', tip: 'In 6 + 8 + 4, pair 6 + 4 = 10 first, then + 8 = 18!' },
          { stepNumber: 3, title: 'Bridge Through 10', description: 'For 8 + 5, borrow 2 from the 5 to make 10, leaving 3 → 13!', tip: '26 + 32 + 14 → pair 26 + 14 = 40, then + 32 = 72!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '5,164 + 2,938',
            answer: '8102',
            visual: { mode: 'left-to-right', original: 5164, addend: 2938, rounded: 2000, adjust: 938, stepA: '5,164 + 2,000 + 900 = 8,064', stepB: '8,064 + 30 + 8 = 8,102', expression: '+2000 → +900 → +30 → +8', finalAnswer: 8102 },
            walkthrough: [
              'Add 5,164 + 2,938 from LEFT to RIGHT!',
              'Thousands: 5,164 + 2,000 = 7,164.',
              'Hundreds: 7,164 + 900 = 8,064.',
              'Tens & Ones: 8,064 + 30 = 8,094, then + 8 = 8,102!'
            ],
            dragChallenge: {
              instruction: 'Walk left-to-right to add 5,164 + 2,938!',
              slots: [
                { id: 'rounded', label: '+ 2,000', expected: '7164', zoneHint: '5,164 + 2,000' },
                { id: 'partA', label: '+ 900', expected: '8064', zoneHint: '7,164 + 900' },
                { id: 'partB', label: '+ 30', expected: '8094', zoneHint: '8,064 + 30' },
                { id: 'final', label: '+ 8 (Final)', expected: '8102', zoneHint: '8,094 + 8' }
              ],
              tiles: ['7164', '8064', '8094', '8102', '8002', '7964'],
              celebration: 'Left-to-right pro! 8,102!'
            }
          },
          {
            id: 'ex-2',
            problem: '26 + 32 + 14',
            answer: '72',
            visual: { mode: 'make-tens', original: 26, addend: 14, rounded: 40, adjust: 32, stepA: 'Pair Ten-Friends: 26 + 14 = 40', stepB: '40 + 32 = 72', expression: '(26 + 14) + 32', finalAnswer: 72 },
            walkthrough: [
              'Spot the Ten-Friends in 26 + 32 + 14!',
              '6 and 4 make 10! So pair 26 + 14 first.',
              '26 + 14 = 40 (a neat round number!).',
              'Now add 40 + 32 = 72!'
            ],
            dragChallenge: {
              instruction: 'Pair the Ten-Friends in 26 + 32 + 14!',
              slots: [
                { id: 'rounded', label: 'Friend of 26', expected: '14', zoneHint: '6 + 4 = 10!' },
                { id: 'partA', label: '26 + 14', expected: '40', zoneHint: 'Neat round ten' },
                { id: 'partB', label: 'Remaining number', expected: '32', zoneHint: 'Left to add' },
                { id: 'final', label: '40 + 32', expected: '72', zoneHint: 'Final sum' }
              ],
              tiles: ['14', '40', '32', '72', '58', '62'],
              celebration: 'Best friends forever! 40 + 32 = 72!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '6 + 8 + 4', answer: '18', hint: 'Pair 6 + 4 = 10, then + 8 = 18.', solutionSteps: ['6 + 4 = 10.', '10 + 8 = 18.'], targetSeconds: 4 },
          { id: 'ty-2', question: '26 + 32 + 14', answer: '72', hint: 'Pair 26 + 14 = 40, then + 32 = 72.', solutionSteps: ['26 + 14 = 40.', '40 + 32 = 72.'], targetSeconds: 6 },
          { id: 'ty-3', question: '8 + 5', answer: '13', hint: 'Bridge 10: 8 + 2 = 10, + 3 = 13.', solutionSteps: ['8 + 2 = 10.', '10 + 3 = 13.'], targetSeconds: 4 },
          { id: 'ty-4', question: '7 + 6', answer: '13', hint: 'Bridge 10: 7 + 3 = 10, + 3 = 13.', solutionSteps: ['7 + 3 = 10.', '10 + 3 = 13.'], targetSeconds: 4 },
          { id: 'ty-5', question: '3,420 + 2,580', answer: '6000', hint: '3,420 + 2,000 = 5,420; + 500 = 5,920; + 80 = 6,000!', solutionSteps: ['3,420 + 2,000 = 5,420.', '5,420 + 500 = 5,920.', '5,920 + 80 = 6,000.'], targetSeconds: 8 }
        ]
      },
      {
        id: 'ch11-m3',
        slug: 'm3-checking-addition-casting-nines',
        methodNumber: '11.3',
        methodName: 'CHECKING ADDITION BY CASTING OUT NINES',
        subtitle: 'Zap 9s across ALL the numbers in your addition column to verify instantly!',
        bookPage: 'pp. 113–115',
        difficulty: 2,
        badge: { icon: '✅', name: 'Sum Detective' },
        visualEngine: 'casting-nines',
        kidIntro: 'Guess what? Casting out nines works for ADDITION too — and you can even zap pairs of digits from DIFFERENT rows that add up to 9!',
        steps: [
          { stepNumber: 1, title: 'Zap 9s Across Every Addend', description: 'Cross out 9s and any digits summing to 9 — even across different numbers being added!', tip: 'In 234 + 671 + 855: 2+3+4=9 (all zapped!).' },
          { stepNumber: 2, title: 'Sum the Surviving Digits', description: 'Add whatever digits are left and reduce to a single digit.', tip: '6+7+1=14→5; 8+5+5=18→0. Total = 5 + 0 = 5!' },
          { stepNumber: 3, title: 'Check the Answer’s Substitute', description: 'Cast out 9s from your total sum and check if it matches!', tip: '1,760 → 1 + 7 + 6 + 0 = 14 → 5! 5 = 5, verified!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Check: 234 + 671 + 855 = 1,760',
            answer: '5 = 5 (Correct)',
            visual: {
              operation: '+',
              leftNum: '234 + 671',
              rightNum: '855',
              claimedAnswer: '1760',
              leftSub: 5,
              rightSub: 0,
              combinedSub: 5,
              answerSub: 5,
              isCorrect: true,
              castPairs: ['2+3+4', '8+5+5']
            },
            walkthrough: [
              'Check 234 + 671 + 855 = 1,760 by zapping 9s!',
              '234 → 2+3+4=9 (zapped = 0!). 671 → 6+7+1=14 → 5.',
              '855 → 8+5+5=18 (zapped = 0!). Left side total: 0 + 5 + 0 = 5.',
              'Answer 1,760 → 1+7+6+0=14 → 5. Match!'
            ],
            dragChallenge: {
              instruction: 'Cast out 9s to verify 234 + 671 + 855 = 1,760!',
              slots: [
                { id: 'leftSub', label: 'Sub for 234 + 671', expected: '5', zoneHint: '0 + 5' },
                { id: 'rightSub', label: 'Sub for 855', expected: '0', zoneHint: '8 + 5 + 5 = 18 → ?' },
                { id: 'combinedSub', label: 'Left sum', expected: '5', zoneHint: '5 + 0' },
                { id: 'answerSub', label: 'Sub for 1,760', expected: '5', zoneHint: '1 + 7 + 6 + 0 → ?' }
              ],
              tiles: ['5', '0', '5', '5', '9', '3'],
              celebration: 'Verified! 5 matches 5!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Find the substitute digit of 12,345 + 67,890 + 41,735 + 21,865 (= 143,835)', answer: '6', hint: 'Check the answer 143,835: zap 1+8=9, zap 3+3+4? Wait: 1+4+3+8+3+5 = 24 → 6!', solutionSteps: ['12,345 → 6; 67,890 → 3; 41,735 → 2; 21,865 → 4.', '6 + 3 + 2 + 4 = 15 → 6.', '143,835 → 1+4+3+8+3+5 = 24 → 6!'], targetSeconds: 15 },
          { id: 'ty-2', question: 'Is 531 + 297 = 838 right or wrong?', answer: 'wrong', acceptedAnswers: ['wrong', 'no', 'false', 'incorrect'], hint: '531→0, 297→0, so answer must give 0! 8+3+8=19→1 ≠ 0! (True: 828.)', solutionSteps: ['531 → 0; 297 → 0 → sum sub = 0.', '838 → 8+3+8 = 19 → 1 (≠ 0!).', 'Wrong! Real answer is 828.'], targetSeconds: 10 },
          { id: 'ty-3', question: 'Is 4,537 + 388 = 4,925 right or wrong?', answer: 'right', acceptedAnswers: ['right', 'yes', 'true', 'correct'], hint: '4537→1, 388→1 → 2. Answer 4925: zap 4+5 & 9 → leaves 2!', solutionSteps: ['4,537 → 1; 388 → 1; 1+1 = 2.', '4,925 → zap 4+5 and 9 → 2.', '2 = 2 — Right!'], targetSeconds: 10 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch12',
    chapterNumber: 12,
    chapterTitle: 'Subtraction',
    worldId: 'add-sub-wiz',
    color: 'from-orange-400 to-red-500',
    emoji: '➖',
    summary: 'Never borrow awkwardly again! Learn Round-Off, Around-100, Easy Written, and "All from 9, Last from 10"!',
    methods: [
      {
        id: 'ch12-m1',
        slug: 'm1-round-off-and-adjust-subtraction',
        methodNumber: '12.1',
        methodName: 'ROUND OFF AND ADJUST (SUBTRACTION)',
        subtitle: 'Subtract a friendly round number, then ADD BACK the extra you took away!',
        bookPage: 'pp. 116–119',
        difficulty: 1,
        badge: { icon: '🦘', name: 'Bounce-Back Subtractor' },
        visualEngine: 'round-adjust',
        kidIntro: 'To subtract 68, subtract 70 instead — then give back the extra 2! Much faster and zero borrowing!',
        steps: [
          { stepNumber: 1, title: 'Round the Number You Subtract', description: 'Round the subtracted number UP to a neat ten or hundred.', tip: '68 → 70 (extra 2); 298 → 300 (extra 2)!' },
          { stepNumber: 2, title: 'Subtract the Friendly Number', description: 'Take away the clean round number.', tip: '284 - 70 = 214!' },
          { stepNumber: 3, title: 'Give Back the Extra!', description: 'Since you subtracted a little too much, ADD BACK that tiny difference!', tip: '214 + 2 = 216!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '284 - 68',
            answer: '216',
            visual: { mode: 'sub-round', original: 284, subtrahend: 68, rounded: 70, adjust: 2, stepA: '284 - 70 = 214', stepB: '214 + 2 = 216', expression: '284 - 70 + 2', finalAnswer: 216 },
            walkthrough: [
              'Subtract 284 - 68! Round 68 up to friendly 70.',
              'Step 1: 284 - 70 = 214.',
              'Step 2: We took away 2 too many, so give 2 back: 214 + 2 = 216!',
              'Answer: 216!'
            ],
            dragChallenge: {
              instruction: 'Round 68 to 70 and bounce back to solve 284 - 68!',
              slots: [
                { id: 'rounded', label: 'Round 68 up to', expected: '70', zoneHint: 'Nearest ten' },
                { id: 'partA', label: '284 - 70', expected: '214', zoneHint: 'Easy subtract' },
                { id: 'partB', label: 'Give back (+)', expected: '2', zoneHint: '70 - 68' },
                { id: 'final', label: '214 + 2', expected: '216', zoneHint: 'Final answer' }
              ],
              tiles: ['70', '214', '2', '216', '212', '8'],
              celebration: 'Boing! 284 - 68 = 216!'
            }
          },
          {
            id: 'ex-2',
            problem: '537 - 298',
            answer: '239',
            visual: { mode: 'sub-round', original: 537, subtrahend: 298, rounded: 300, adjust: 2, stepA: '537 - 300 = 237', stepB: '237 + 2 = 239', expression: '537 - 300 + 2', finalAnswer: 239 },
            walkthrough: [
              'Subtract 537 - 298! 298 is just 2 below 300.',
              'Subtract 300: 537 - 300 = 237.',
              'Give back 2: 237 + 2 = 239!',
              'Zero borrowing needed!'
            ],
            dragChallenge: {
              instruction: 'Subtract 300 and add back 2 for 537 - 298!',
              slots: [
                { id: 'rounded', label: 'Round 298 up to', expected: '300', zoneHint: 'Nearest hundred' },
                { id: 'partA', label: '537 - 300', expected: '237', zoneHint: 'Easy subtract' },
                { id: 'partB', label: 'Give back (+)', expected: '2', zoneHint: '300 - 298' },
                { id: 'final', label: '237 + 2', expected: '239', zoneHint: 'Final answer' }
              ],
              tiles: ['300', '237', '2', '239', '235', '8'],
              celebration: 'No borrowing, all speed! 239!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '86 - 38', answer: '48', hint: '86 - 40 + 2 = 48.', solutionSteps: ['86 - 40 = 46.', '46 + 2 = 48.'], targetSeconds: 6 },
          { id: 'ty-2', question: '42 - 9', answer: '33', hint: '42 - 10 + 1 = 33.', solutionSteps: ['42 - 10 = 32.', '32 + 1 = 33.'], targetSeconds: 5 },
          { id: 'ty-3', question: '184 - 57', answer: '127', hint: '184 - 60 + 3 = 127.', solutionSteps: ['184 - 60 = 124.', '124 + 3 = 127.'], targetSeconds: 7 },
          { id: 'ty-4', question: '423 - 70', answer: '353', hint: '423 - 100 + 30 = 353.', solutionSteps: ['423 - 100 = 323.', '323 + 30 = 353.'], targetSeconds: 7 },
          { id: 'ty-5', question: '651 - 185', answer: '466', hint: '651 - 200 + 15 = 466.', solutionSteps: ['651 - 200 = 451.', '451 + 15 = 466.'], targetSeconds: 9 },
          { id: 'ty-6', question: '3,424 - 1,895', answer: '1529', hint: '3,424 - 2,000 + 105 = 1,529.', solutionSteps: ['3,424 - 2,000 = 1,424.', '1,424 + 105 = 1,529.'], targetSeconds: 11 }
        ]
      },
      {
        id: 'ch12-m2',
        slug: 'm2-numbers-around-100',
        methodNumber: '12.2',
        methodName: 'SUBTRACTING NUMBERS AROUND 100 (AND 10)',
        subtitle: 'Cross the 100 bridge! Turn 123 - 75 into easy addition: 23 + 25 = 48!',
        bookPage: 'pp. 119–121',
        difficulty: 1,
        badge: { icon: '🌉', name: 'Bridge Builder' },
        visualEngine: 'round-adjust',
        kidIntro: 'Want to turn subtraction into ADDITION? When one number is above 100 (like 123) and the other is below 100 (like 75), just add how far each is from 100!',
        steps: [
          { stepNumber: 1, title: 'Spot the Bridge (10 or 100)', description: 'Find the neat 10 or 100 sitting between your two numbers.', tip: '100 sits right between 75 and 123!' },
          { stepNumber: 2, title: 'Distance Below the Bridge', description: 'How far is the smaller number below the bridge?', tip: '75 is 25 below 100.' },
          { stepNumber: 3, title: 'Distance Above the Bridge', description: 'How far is the bigger number above the bridge?', tip: '123 is 23 above 100.' },
          { stepNumber: 4, title: 'ADD the Two Distances!', description: 'Add them together — subtraction just became super easy addition!', tip: '25 + 23 = 48!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '123 - 75',
            answer: '48',
            visual: { mode: 'bridge-100', original: 123, subtrahend: 75, rounded: 100, adjust: 25, stepA: '75 → 100 is +25', stepB: '100 → 123 is +23', expression: '25 + 23 = 48', finalAnswer: 48 },
            walkthrough: [
              'Use the 100-Bridge to solve 123 - 75!',
              'From 75 up to 100 is 25.',
              'From 100 up to 123 is 23.',
              'Add both hops: 25 + 23 = 48!'
            ],
            dragChallenge: {
              instruction: 'Cross the 100-Bridge to solve 123 - 75!',
              slots: [
                { id: 'rounded', label: 'Bridge number', expected: '100', zoneHint: 'Sits between 75 and 123' },
                { id: 'partA', label: '75 up to 100', expected: '25', zoneHint: '100 - 75' },
                { id: 'partB', label: '100 up to 123', expected: '23', zoneHint: '123 - 100' },
                { id: 'final', label: '25 + 23', expected: '48', zoneHint: 'Total distance!' }
              ],
              tiles: ['100', '25', '23', '48', '52', '15'],
              celebration: 'Bridge crossed! 123 - 75 = 48!'
            }
          },
          {
            id: 'ex-2',
            problem: '13 - 6',
            answer: '7',
            visual: { mode: 'bridge-100', original: 13, subtrahend: 6, rounded: 10, adjust: 4, stepA: '6 → 10 is +4', stepB: '10 → 13 is +3', expression: '4 + 3 = 7', finalAnswer: 7 },
            walkthrough: [
              'The same bridge works around 10 for 13 - 6!',
              'From 6 up to 10 is 4.',
              'From 10 up to 13 is 3.',
              'Add them: 4 + 3 = 7!'
            ],
            dragChallenge: {
              instruction: 'Cross the 10-Bridge to solve 13 - 6!',
              slots: [
                { id: 'rounded', label: 'Bridge number', expected: '10', zoneHint: 'Between 6 and 13' },
                { id: 'partA', label: '6 up to 10', expected: '4', zoneHint: '10 - 6' },
                { id: 'partB', label: '10 up to 13', expected: '3', zoneHint: '13 - 10' },
                { id: 'final', label: '4 + 3', expected: '7', zoneHint: 'Final answer' }
              ],
              tiles: ['10', '4', '3', '7', '6', '8'],
              celebration: 'Fast as lightning! 4 + 3 = 7!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '13 - 8', answer: '5', hint: 'Bridge 10: 2 + 3 = 5.', solutionSteps: ['10 - 8 = 2; 13 - 10 = 3.', '2 + 3 = 5.'], targetSeconds: 4 },
          { id: 'ty-2', question: '17 - 8', answer: '9', hint: 'Bridge 10: 2 + 7 = 9.', solutionSteps: ['10 - 8 = 2; 17 - 10 = 7.', '2 + 7 = 9.'], targetSeconds: 4 },
          { id: 'ty-3', question: '12 - 9', answer: '3', hint: 'Bridge 10: 1 + 2 = 3.', solutionSteps: ['10 - 9 = 1; 12 - 10 = 2.', '1 + 2 = 3.'], targetSeconds: 4 },
          { id: 'ty-4', question: '12 - 8', answer: '4', hint: 'Bridge 10: 2 + 2 = 4.', solutionSteps: ['10 - 8 = 2; 12 - 10 = 2.', '2 + 2 = 4.'], targetSeconds: 4 },
          { id: 'ty-5', question: '124 - 88', answer: '36', hint: 'Bridge 100: 12 + 24 = 36.', solutionSteps: ['100 - 88 = 12; 124 - 100 = 24.', '12 + 24 = 36.'], targetSeconds: 7 },
          { id: 'ty-6', question: '161 - 75', answer: '86', hint: 'Bridge 100: 25 + 61 = 86.', solutionSteps: ['100 - 75 = 25; 161 - 100 = 61.', '25 + 61 = 86.'], targetSeconds: 7 },
          { id: 'ty-7', question: '222 - 170', answer: '52', hint: 'Bridge 200: 30 + 22 = 52.', solutionSteps: ['200 - 170 = 30; 222 - 200 = 22.', '30 + 22 = 52.'], targetSeconds: 7 },
          { id: 'ty-8', question: '111 - 80', answer: '31', hint: 'Bridge 100: 20 + 11 = 31.', solutionSteps: ['100 - 80 = 20; 111 - 100 = 11.', '20 + 11 = 31.'], targetSeconds: 6 },
          { id: 'ty-9', question: '132 - 85', answer: '47', hint: 'Bridge 100: 15 + 32 = 47.', solutionSteps: ['100 - 85 = 15; 132 - 100 = 32.', '15 + 32 = 47.'], targetSeconds: 7 },
          { id: 'ty-10', question: '145 - 58', answer: '87', hint: 'Bridge 100: 42 + 45 = 87.', solutionSteps: ['100 - 58 = 42; 145 - 100 = 45.', '42 + 45 = 87.'], targetSeconds: 8 }
        ]
      },
      {
        id: 'ch12-m3',
        slug: 'm3-easy-written-subtraction',
        methodNumber: '12.3',
        methodName: 'EASY WRITTEN SUBTRACTION (SUBTRACT FROM 10)',
        subtitle: 'When the bottom digit is bigger, subtract it from 10 and ADD the top digit!',
        bookPage: 'pp. 122–123',
        difficulty: 2,
        badge: { icon: '✍️', name: 'Column Master' },
        visualEngine: 'round-adjust',
        kidIntro: 'Hate subtracting 15 - 7 or 16 - 9? Never do it again! Just subtract the bottom digit from 10, then ADD the top digit, and carry 1 to the next bottom digit!',
        steps: [
          { stepNumber: 1, title: 'Compare Column Digits', description: 'Work right to left. If the top digit is bigger, subtract normally!', tip: 'If top < bottom, use the 10-complement trick!' },
          { stepNumber: 2, title: 'Subtract Bottom from 10, Add Top', description: 'For 5 - 7: 10 - 7 = 3, then 3 + 5 = 8! Write 8 and carry 1 to the next bottom digit.', tip: 'Only ever subtract from 10 — super easy!' },
          { stepNumber: 3, title: 'Carry 1 to Next Bottom Digit', description: 'Bump the next bottom digit up by 1 and repeat across the columns!', tip: 'In 8,265 - 3,897: ones 8 (c1), tens 6 (c1), hundreds 3 (c1), thousands 8-4=4 → 4,368!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '8,265 - 3,897',
            answer: '4368',
            visual: { mode: 'written-sub', original: 8265, subtrahend: 3897, rounded: 10, adjust: 1, stepA: 'Ones: (10-7)+5=8 (c1) | Tens: (10-10)+6=6 (c1)', stepB: 'Hundreds: (10-9)+2=3 (c1) | Thousands: 8-4=4', expression: '4,368', finalAnswer: 4368 },
            walkthrough: [
              'Subtract 8,265 - 3,897 right-to-left using Subtract-from-10!',
              'Ones (5-7): (10-7)+5 = 8, carry 1 to bottom 9 → 10.',
              'Tens (6-10): (10-10)+6 = 6, carry 1 to bottom 8 → 9.',
              'Hundreds (2-9): (10-9)+2 = 3, carry 1 to 3 → 4. Thousands: 8-4 = 4 → 4,368!'
            ],
            dragChallenge: {
              instruction: 'Build the digits of 8,265 - 3,897 using the Subtract-from-10 trick!',
              slots: [
                { id: 'rounded', label: 'Thousands (8 - 4)', expected: '4', zoneHint: '3 + carry 1 = 4' },
                { id: 'partA', label: 'Hundreds (10-9+2)', expected: '3', zoneHint: '1 + 2' },
                { id: 'partB', label: 'Tens (10-10+6)', expected: '6', zoneHint: '0 + 6' },
                { id: 'final', label: 'Ones (10-7+5)', expected: '8', zoneHint: '3 + 5' }
              ],
              tiles: ['4', '3', '6', '8', '5', '2'],
              celebration: 'Clean columns! 8,265 - 3,897 = 4,368!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '7,325 - 4,568', answer: '2757', hint: 'Ones: 10-8+5=7(c1); Tens: 10-7+2=5(c1); Hund: 10-6+3=7(c1); Thou: 7-5=2.', solutionSteps: ['Ones: (10-8)+5 = 7, carry 1.', 'Tens: (10-7)+2 = 5, carry 1.', 'Hundreds: (10-6)+3 = 7, carry 1.', 'Thousands: 7 - 5 = 2 → 2,757.'], targetSeconds: 15 },
          { id: 'ty-2', question: '5,417 - 3,179', answer: '2238', hint: 'Ones: 10-9+7=8(c1); Tens: 10-8+1=3(c1); Hund: 4-2=2; Thou: 5-3=2.', solutionSteps: ['Ones: (10-9)+7 = 8, carry 1.', 'Tens: (10-8)+1 = 3, carry 1.', 'Hundreds: 4 - 2 = 2.', 'Thousands: 5 - 3 = 2 → 2,238.'], targetSeconds: 14 }
        ]
      },
      {
        id: 'ch12-m4',
        slug: 'm4-all-from-9-last-from-10',
        methodNumber: '12.4',
        methodName: 'ALL FROM 9, LAST FROM 10',
        subtitle: 'Subtract from 1,000 or 10,000 or 60,000 in ONE glance — left to right!',
        bookPage: 'pp. 124–126',
        difficulty: 1,
        badge: { icon: '🌈', name: 'Nine-Ten Rainbow' },
        visualEngine: 'power-of-10',
        kidIntro: 'This famous Vedic/Speed Math mantra turns ugly zero-borrowing (like 10,000 - 2,345) into instant magic: subtract every digit from 9, and the LAST digit from 10!',
        steps: [
          { stepNumber: 1, title: 'Lower the Front Digit by 1', description: 'If starting from 1,000, the 1 drops to 0. If starting from 60,000, the 6 drops to 5!', tip: 'Pad the subtracted number with leading zeros to match the zeros!' },
          { stepNumber: 2, title: 'Subtract Every Digit from 9', description: 'Going left-to-right, subtract each digit (except the last) from 9!', tip: 'For 368: 9-3 = 6, 9-6 = 3...' },
          { stepNumber: 3, title: 'Subtract the LAST Digit from 10!', description: 'Subtract the very last nonzero digit from 10 — and read your answer straight across!', tip: '10 - 8 = 2 → 632! So 1,000 - 368 = 632!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '1,000 - 368',
            answer: '632',
            visual: { top: '1000', bottom: '368', leadingDigit: 0, digits: [3, 6, 8], targets: [9, 9, 10], outputs: [6, 3, 2], finalAnswer: '632' },
            walkthrough: [
              'Subtract 1,000 - 368 using "All from 9, Last from 10"!',
              'First digit: 9 - 3 = 6.',
              'Middle digit: 9 - 6 = 3.',
              'Last digit: 10 - 8 = 2! Read left-to-right: 632!'
            ],
            dragChallenge: {
              instruction: 'Apply "All from 9, Last from 10" to 1,000 - 368!',
              slots: [
                { id: 'd0', label: '9 - 3', expected: '6', zoneHint: 'From 9' },
                { id: 'd1', label: '9 - 6', expected: '3', zoneHint: 'From 9' },
                { id: 'd2', label: '10 - 8', expected: '2', zoneHint: 'LAST from 10!' }
              ],
              tiles: ['6', '3', '2', '1', '7'],
              celebration: 'Rainbow perfection! 1,000 - 368 = 632!'
            }
          },
          {
            id: 'ex-2',
            problem: '40,000 - 3,594',
            answer: '36406',
            visual: { top: '40000', bottom: '03594', leadingDigit: 3, digits: [3, 5, 9, 4], targets: [9, 9, 9, 10], outputs: [6, 4, 0, 6], finalAnswer: '36406' },
            walkthrough: [
              'Subtract 40,000 - 3,594! Drop the front 4 by 1 → 3.',
              'All from 9: 9-3 = 6, 9-5 = 4, 9-9 = 0.',
              'Last from 10: 10-4 = 6.',
              'Read straight across: 36,406!'
            ],
            dragChallenge: {
              instruction: 'Drop 4 to 3, then use "All from 9, Last from 10" on 3,594!',
              slots: [
                { id: 'd0', label: '9 - 3', expected: '6', zoneHint: 'From 9' },
                { id: 'd1', label: '9 - 5', expected: '4', zoneHint: 'From 9' },
                { id: 'd2', label: '9 - 9', expected: '0', zoneHint: 'From 9' },
                { id: 'd3', label: '10 - 4', expected: '6', zoneHint: 'LAST from 10!' }
              ],
              tiles: ['6', '4', '0', '6', '5', '1'],
              celebration: 'Zero-borrowing crushed! 36,406!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '10,000 - 2,345', answer: '7655', hint: '9-2=7, 9-3=6, 9-4=5, 10-5=5.', solutionSteps: ['9 - 2 = 7.', '9 - 3 = 6.', '9 - 4 = 5.', '10 - 5 = 5 → 7,655.'], targetSeconds: 7 },
          { id: 'ty-2', question: '60,000 - 41,726', answer: '18274', hint: 'First 6-1-4=1, then 9-1=8, 9-7=2, 9-2=7, 10-6=4.', solutionSteps: ['60,000 - 40,000 = 20,000 → drop 2 to 1.', '9-1=8, 9-7=2, 9-2=7, 10-6=4.', 'Answer: 18,274.'], targetSeconds: 10 },
          { id: 'ty-3', question: '1,000 - 472', answer: '528', hint: '9-4=5, 9-7=2, 10-2=8.', solutionSteps: ['9-4=5, 9-7=2, 10-2=8 → 528.'], targetSeconds: 6 },
          { id: 'ty-4', question: '45,000 - 23', answer: '44977', hint: '45→44, pad 023 → 9-0=9, 9-2=7, 10-3=7 → 44,977!', solutionSteps: ['Drop 45 to 44.', 'Apply to 023: 9-0=9, 9-2=7, 10-3=7.', 'Answer: 44,977.'], targetSeconds: 9 }
        ]
      },
      {
        id: 'ch12-m5',
        slug: 'm5-checking-subtraction-casting-nines',
        methodNumber: '12.5',
        methodName: 'CHECKING SUBTRACTION BY CASTING OUT NINES',
        subtitle: 'Add the bottom two substitutes upward to check any subtraction!',
        bookPage: 'pp. 127–129',
        difficulty: 2,
        badge: { icon: '🕵️‍♂️', name: 'Error Buster' },
        visualEngine: 'casting-nines',
        kidIntro: 'To check a subtraction like 8,465 - 3,896 = 4,569, just ADD upward! The substitute of the answer plus the subtracted number must equal the top number’s substitute!',
        steps: [
          { stepNumber: 1, title: 'Find Substitutes for All Three Numbers', description: 'Cast out 9s in the top number, the subtracted number, and your answer.', tip: '8,465 → 5; 3,896 → 8; 4,569 → 6.' },
          { stepNumber: 2, title: 'Add Upward!', description: 'Add the answer’s substitute + the subtracted number’s substitute (reduce to 1 digit).', tip: '6 + 8 = 14 → 1 + 4 = 5!' },
          { stepNumber: 3, title: 'Compare with the Top Number', description: 'If it matches the top number’s substitute, your subtraction checks out!', tip: '5 matches 5 — Confirmed!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: 'Check: 8,465 - 3,896 = 4,569',
            answer: '6 + 8 → 5 = 5 (Correct)',
            visual: {
              operation: '-',
              leftNum: '4569 (ans)',
              rightNum: '3896 (sub)',
              claimedAnswer: '8465',
              leftSub: 6,
              rightSub: 8,
              combinedSub: 5,
              answerSub: 5,
              isCorrect: true,
              castPairs: ['4+5', '9', '3+6']
            },
            walkthrough: [
              'Check 8,465 - 3,896 = 4,569 by adding upward!',
              '4,569: zap 4+5 and 9 → 6. 3,896: zap 3+6 and 9 → 8.',
              'Add upward: 6 + 8 = 14 → 1 + 4 = 5.',
              'Top number 8,465: zap 4+5 → 8+6=14 → 5! 5 = 5, correct!'
            ],
            dragChallenge: {
              instruction: 'Add upward with substitutes to check 8,465 - 3,896 = 4,569!',
              slots: [
                { id: 'leftSub', label: 'Sub for 4,569', expected: '6', zoneHint: 'Zap 4+5 and 9' },
                { id: 'rightSub', label: 'Sub for 3,896', expected: '8', zoneHint: 'Zap 3+6 and 9' },
                { id: 'combinedSub', label: '6 + 8 reduced', expected: '5', zoneHint: '14 → 1 + 4' },
                { id: 'answerSub', label: 'Sub for top 8,465', expected: '5', zoneHint: 'Zap 4+5, then 8+6 → ?' }
              ],
              tiles: ['6', '8', '5', '5', '7', '2'],
              celebration: 'Upward check passed! 5 = 5!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: 'Check: 5,672 - 2,596 = 3,076 (right or wrong?)', answer: 'right', acceptedAnswers: ['right', 'yes', 'correct', 'true'], hint: '3,076→7; 2,596→4; 7+4=11→2. Top 5,672→2. Match!', solutionSteps: ['3,076 → 7; 2,596 → 4.', '7 + 4 = 11 → 2.', 'Top 5,672 → 2. Right!'], targetSeconds: 12 },
          { id: 'ty-2', question: 'Check: 8,542 - 1,495 = 7,147 (right or wrong?)', answer: 'wrong', acceptedAnswers: ['wrong', 'no', 'incorrect', 'false'], hint: '7,147→1; 1,495→1; 1+1=2. Top 8,542→1! 2 ≠ 1 — Wrong! (Real: 7,047.)', solutionSteps: ['7,147 → 1; 1,495 → 1 → 1+1=2.', 'Top 8,542 → 1 (≠ 2!).', 'Wrong! Correct answer is 7,047.'], targetSeconds: 12 },
          { id: 'ty-3', question: 'Check: 5,967 - 3,758 = 2,209 (right or wrong?)', answer: 'right', acceptedAnswers: ['right', 'yes', 'correct', 'true'], hint: '2,209→4; 3,758→5; 4+5=9→0. Top 5,967→0. Match!', solutionSteps: ['2,209 → 4; 3,758 → 5.', '4 + 5 = 9 → 0.', 'Top 5,967 → 0. Right!'], targetSeconds: 12 },
          { id: 'ty-4', question: 'Check: 3,694 - 1,236 = 2,458 (right or wrong?)', answer: 'right', acceptedAnswers: ['right', 'yes', 'correct', 'true'], hint: '2,458→1; 1,236→3; 1+3=4. Top 3,694→4. Match!', solutionSteps: ['2,458 → 1; 1,236 → 3.', '1 + 3 = 4.', 'Top 3,694 → 4. Right!'], targetSeconds: 12 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch13',
    chapterNumber: 13,
    chapterTitle: 'Simple Division',
    worldId: 'division-hero',
    color: 'from-teal-400 to-cyan-600',
    emoji: '🍕',
    summary: 'Master One-Line Short Division, Circle Division (by 7, 8, 9), and the awesome ÷9 Shortcut!',
    methods: [
      {
        id: 'ch13-m1',
        slug: 'm1-one-line-short-division',
        methodNumber: '13.1',
        methodName: 'ONE-LINE SHORT DIVISION',
        subtitle: 'Divide huge numbers on ONE tidy line by carrying tiny remainders forward!',
        bookPage: 'pp. 130–135',
        difficulty: 1,
        badge: { icon: '🍕', name: 'Pizza Slicer' },
        visualEngine: 'division-stage',
        kidIntro: 'No messy tall towers needed! Divide one digit at a time from left to right and tuck any tiny remainder right in front of the next digit!',
        steps: [
          { stepNumber: 1, title: 'Divide Digit by Digit (Left to Right)', description: 'See how many times the divisor fits into the first digit (or first two digits).', tip: 'In 3,721 ÷ 4: 4 fits into 37 nine times (36) with remainder 1!' },
          { stepNumber: 2, title: 'Carry the Remainder Forward', description: 'Tuck that remainder 1 in front of the next digit (2) so it becomes 12!', tip: '4 goes into 12 exactly 3 times (remainder 0)!' },
          { stepNumber: 3, title: 'Don’t Forget Zeroes & Remainders!', description: '4 goes into 1 zero times with remainder 1 → 930 r1 (or add .00 for 930.25)!', tip: 'Always write a 0 when the divisor doesn’t fit!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '3,721 ÷ 4',
            answer: '930 r1',
            visual: {
              mode: 'short-div',
              dividend: '3721',
              divisor: 4,
              steps: [
                { chunk: '37', q: '9', r: '1', note: '4 × 9 = 36, carry 1' },
                { chunk: '12', q: '3', r: '0', note: '4 × 3 = 12, carry 0' },
                { chunk: '1', q: '0', r: '1', note: '4 × 0 = 0, remainder 1' }
              ],
              quotient: '930',
              remainder: '1',
              decimalAnswer: '930.25'
            },
            walkthrough: [
              'Divide 3,721 by 4 on ONE line!',
              '4 into 37 = 9 times (36), carry 1 to the 2 → makes 12.',
              '4 into 12 = 3 times exactly, carry 0 to the 1.',
              '4 into 1 = 0 times with remainder 1 → 930 r1 (or 930.25)!'
            ],
            dragChallenge: {
              instruction: 'Slide the quotient digits and remainder into place for 3,721 ÷ 4!',
              slots: [
                { id: 's0', label: '37 ÷ 4', expected: '9', zoneHint: '4 × 9 = 36 (r1)' },
                { id: 's1', label: '12 ÷ 4', expected: '3', zoneHint: '4 × 3 = 12' },
                { id: 's2', label: '1 ÷ 4', expected: '0', zoneHint: 'Doesn’t fit!' },
                { id: 'rem', label: 'Final Remainder', expected: '1', zoneHint: 'Left over' }
              ],
              tiles: ['9', '3', '0', '1', '2', '4'],
              celebration: 'One-line champion! 3,721 ÷ 4 = 930 r1!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '33 ÷ 4 (give quotient and remainder like "8 r1")', answer: '8 r1', acceptedAnswers: ['8 r1', '8r1', '8.25'], hint: '4 × 8 = 32, 1 left over → 8 r1.', solutionSteps: ['4 × 8 = 32.', '33 - 32 = 1 → 8 r1.'], targetSeconds: 6 },
          { id: 'ty-2', question: '3,721 ÷ 4 (as a decimal)', answer: '930.25', acceptedAnswers: ['930.25', '930 r1'], hint: '930 r1 → 1/4 = .25 → 930.25.', solutionSteps: ['37÷4=9 r1; 12÷4=3; 1÷4=0 r1.', '1/4 = 0.25 → 930.25.'], targetSeconds: 12 },
          { id: 'ty-3', question: '567.8 ÷ 3 (round to 2 decimal places)', answer: '189.27', hint: '5÷3=1 r2; 26÷3=8 r2; 27÷3=9; .8÷3=.266... → 189.27.', solutionSteps: ['5÷3 = 1 r2; 26÷3 = 8 r2; 27÷3 = 9.', '0.8 ÷ 3 = 0.2666... → rounds to 189.27.'], targetSeconds: 15 },
          { id: 'ty-4', question: '456 ÷ 3', answer: '152', hint: '4÷3=1 r1; 15÷3=5; 6÷3=2.', solutionSteps: ['4÷3 = 1 r1.', '15÷3 = 5.', '6÷3 = 2 → 152.'], targetSeconds: 8 }
        ]
      },
      {
        id: 'ch13-m2',
        slug: 'm2-simple-division-using-circles',
        methodNumber: '13.2',
        methodName: 'SIMPLE DIVISION USING CIRCLES (BY 7, 8, 9)',
        subtitle: 'Use the reverse circle trick to divide by 7, 8, and 9 with remainders!',
        bookPage: 'pp. 135–138',
        difficulty: 2,
        badge: { icon: '⭕', name: 'Circle Divider' },
        visualEngine: 'division-stage',
        kidIntro: 'To divide a two-digit number by 7, 8, or 9, draw a circle below the divisor (how far below 10), multiply by the tens digit, and add the ones digit for your remainder!',
        steps: [
          { stepNumber: 1, title: 'Draw Circle Below Divisor', description: 'Write how far below 10 the divisor is (9→1, 8→2, 7→3).', tip: 'For 75 ÷ 9, draw circle (1) under 9.' },
          { stepNumber: 2, title: 'Try the Tens Digit as Quotient', description: 'Start with the tens digit of the dividend as your trial answer!', tip: 'In 75, tens digit is 7 → try 7! Wait: 7 × 1 + 5 = 12 (bigger than 9!).' },
          { stepNumber: 3, title: 'Adjust if Remainder ≥ Divisor', description: 'If the remainder is bigger than the divisor (12 ≥ 9), bump quotient up by 1 and subtract divisor!', tip: 'Quotient 7→8; Remainder 12 - 9 = 3 → 8 r3!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '75 ÷ 9',
            answer: '8 r3',
            visual: {
              mode: 'circle-div',
              dividend: '75',
              divisor: 9,
              circleVal: 1,
              tensDigit: 7,
              onesDigit: 5,
              rawRem: 12,
              quotient: '8',
              remainder: '3',
              steps: [
                { chunk: 'Circle', q: '1', r: '', note: '9 is 1 below 10' },
                { chunk: 'Trial Q', q: '7', r: '12', note: '7×1 + 5 = 12 (≥ 9!)' },
                { chunk: 'Adjust', q: '8', r: '3', note: 'Q+1=8, 12-9=3 → 8 r3!' }
              ]
            },
            walkthrough: [
              'Divide 75 ÷ 9 using circles!',
              '9 is 1 below 10 (circle = 1). Tens digit of 75 is 7.',
              'Multiply tens × circle + ones: (7 × 1) + 5 = 12.',
              '12 has one more 9 in it! Bump 7 → 8, and 12 - 9 = 3 → 8 r3!'
            ],
            dragChallenge: {
              instruction: 'Use Circle Division to solve 75 ÷ 9!',
              slots: [
                { id: 's0', label: 'Circle under 9', expected: '1', zoneHint: '10 - 9' },
                { id: 's1', label: '7×1 + 5', expected: '12', zoneHint: 'Trial remainder' },
                { id: 's2', label: 'Final Quotient', expected: '8', zoneHint: '7 + 1' },
                { id: 'rem', label: 'Final Remainder', expected: '3', zoneHint: '12 - 9' }
              ],
              tiles: ['1', '12', '8', '3', '7', '4'],
              celebration: 'Circle division unlocked! 75 ÷ 9 = 8 r3!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '76 ÷ 9', answer: '8 r4', acceptedAnswers: ['8 r4', '8r4'], hint: '7+6=13 → +1 to 7 gives 8, 13-9=4 → 8 r4.', solutionSteps: ['Circle under 9 is 1.', '7×1 + 6 = 13 (one more 9).', 'Quotient 8, remainder 13 - 9 = 4 → 8 r4.'], targetSeconds: 8 },
          { id: 'ty-2', question: '76 ÷ 8', answer: '9 r4', acceptedAnswers: ['9 r4', '9r4'], hint: 'Circle 2: 7×2+6 = 20 = 2×8 + 4 → 7+2=9 r4.', solutionSteps: ['Circle under 8 is 2.', '7×2 + 6 = 20 = two 8s + 4.', '7 + 2 = 9 → 9 r4.'], targetSeconds: 10 },
          { id: 'ty-3', question: '71 ÷ 8', answer: '8 r7', acceptedAnswers: ['8 r7', '8r7'], hint: 'Circle 2: 7×2+1 = 15 = 1×8 + 7 → 7+1=8 r7.', solutionSteps: ['Circle under 8 is 2.', '7×2 + 1 = 15 = one 8 + 7.', '7 + 1 = 8 → 8 r7.'], targetSeconds: 10 },
          { id: 'ty-4', question: '62 ÷ 8', answer: '7 r6', acceptedAnswers: ['7 r6', '7r6'], hint: 'Circle 2: 6×2+2 = 14 = 1×8 + 6 → 6+1=7 r6.', solutionSteps: ['Circle under 8 is 2.', '6×2 + 2 = 14 = one 8 + 6.', '6 + 1 = 7 → 7 r6.'], targetSeconds: 10 },
          { id: 'ty-5', question: '45 ÷ 7', answer: '6 r3', acceptedAnswers: ['6 r3', '6r3'], hint: 'Circle 3: 4×3+5 = 17 = 2×7 + 3 → 4+2=6 r3.', solutionSteps: ['Circle under 7 is 3.', '4×3 + 5 = 17 = two 7s + 3.', '4 + 2 = 6 → 6 r3.'], targetSeconds: 10 },
          { id: 'ty-6', question: '57 ÷ 9', answer: '6 r3', acceptedAnswers: ['6 r3', '6r3'], hint: '5+7=12 = 1×9 + 3 → 5+1=6 r3.', solutionSteps: ['Circle under 9 is 1.', '5 + 7 = 12 = one 9 + 3.', '5 + 1 = 6 → 6 r3.'], targetSeconds: 8 }
        ]
      },
      {
        id: 'ch13-m3',
        slug: 'm3-shortcut-division-by-9',
        methodNumber: '13.3',
        methodName: 'BONUS: SHORTCUT FOR DIVISION BY 9',
        subtitle: 'First digit = answer, sum of digits = remainder! Instant magic!',
        bookPage: 'pp. 139–140',
        difficulty: 1,
        badge: { icon: '⚡', name: 'Divide-by-9 Flash' },
        visualEngine: 'division-stage',
        kidIntro: 'Check out the coolest division trick in the book: for 42 ÷ 9, the FIRST digit (4) is the answer, and the SUM of the digits (4+2 = 6) is the remainder: 4 r6!',
        steps: [
          { stepNumber: 1, title: 'Grab the First Digit', description: 'The tens digit is your starting quotient!', tip: 'In 42 ÷ 9, quotient starts at 4!' },
          { stepNumber: 2, title: 'Add the Two Digits for Remainder', description: 'Add both digits together — that is your remainder!', tip: '4 + 2 = 6 → 4 r6! Done in HALF a second!' },
          { stepNumber: 3, title: 'If Sum ≥ 9, Bump Up by 1!', description: 'If the digit sum is 9 or more (like 65: 6+5=11), add 1 to the quotient and subtract 9 from the remainder!', tip: '65 ÷ 9 → 6 r11 → 7 r2!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '42 ÷ 9',
            answer: '4 r6',
            visual: {
              mode: 'div-by-9',
              dividend: '42',
              divisor: 9,
              tensDigit: 4,
              onesDigit: 2,
              quotient: '4',
              remainder: '6',
              steps: [
                { chunk: 'Tens', q: '4', r: '', note: 'First digit = Quotient (4)' },
                { chunk: 'Sum', q: '4', r: '6', note: '4 + 2 = 6 = Remainder!' }
              ]
            },
            walkthrough: [
              'Instant ÷9 trick on 42 ÷ 9!',
              'First digit is 4 → Quotient = 4.',
              'Add both digits: 4 + 2 = 6 → Remainder = 6.',
              'Answer: 4 r6! (Check: 4×9 + 6 = 42!)'
            ],
            dragChallenge: {
              instruction: 'Use the instant ÷9 trick on 42 ÷ 9!',
              slots: [
                { id: 's0', label: 'Quotient (1st digit)', expected: '4', zoneHint: 'Tens digit of 42' },
                { id: 'rem', label: 'Remainder (4 + 2)', expected: '6', zoneHint: 'Sum of digits' }
              ],
              tiles: ['4', '6', '2', '5', '3'],
              celebration: 'Flash speed! 42 ÷ 9 = 4 r6!'
            }
          },
          {
            id: 'ex-2',
            problem: '65 ÷ 9',
            answer: '7 r2',
            visual: {
              mode: 'div-by-9',
              dividend: '65',
              divisor: 9,
              tensDigit: 6,
              onesDigit: 5,
              quotient: '7',
              remainder: '2',
              steps: [
                { chunk: 'Start', q: '6', r: '11', note: 'First digit 6, sum 6+5=11' },
                { chunk: 'Carry 9', q: '7', r: '2', note: '11 ≥ 9 → Q+1=7, 11-9=2!' }
              ]
            },
            walkthrough: [
              'Try 65 ÷ 9 with the ÷9 shortcut!',
              'First digit = 6; sum = 6 + 5 = 11.',
              'Since 11 ≥ 9, bump quotient 6 → 7 and subtract 9 from 11 → 2!',
              'Answer: 7 r2!'
            ],
            dragChallenge: {
              instruction: '6 + 5 = 11 (≥ 9) — adjust to finish 65 ÷ 9!',
              slots: [
                { id: 's0', label: 'Adjusted Quotient', expected: '7', zoneHint: '6 + 1' },
                { id: 'rem', label: 'Adjusted Remainder', expected: '2', zoneHint: '11 - 9' }
              ],
              tiles: ['7', '2', '6', '5', '11'],
              celebration: 'Lightning fast! 65 ÷ 9 = 7 r2!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '25 ÷ 9', answer: '2 r7', acceptedAnswers: ['2 r7', '2r7'], hint: 'First digit 2, sum 2+5=7 → 2 r7.', solutionSteps: ['Quotient = 2.', 'Remainder = 2 + 5 = 7 → 2 r7.'], targetSeconds: 5 },
          { id: 'ty-2', question: '61 ÷ 9', answer: '6 r7', acceptedAnswers: ['6 r7', '6r7'], hint: 'First digit 6, sum 6+1=7 → 6 r7.', solutionSteps: ['Quotient = 6.', 'Remainder = 6 + 1 = 7 → 6 r7.'], targetSeconds: 5 },
          { id: 'ty-3', question: '34 ÷ 9', answer: '3 r7', acceptedAnswers: ['3 r7', '3r7'], hint: 'First digit 3, sum 3+4=7 → 3 r7.', solutionSteps: ['Quotient = 3.', 'Remainder = 3 + 4 = 7 → 3 r7.'], targetSeconds: 5 },
          { id: 'ty-4', question: '75 ÷ 9', answer: '8 r3', acceptedAnswers: ['8 r3', '8r3'], hint: '7+5=12 → bump 7 to 8, 12-9=3 → 8 r3.', solutionSteps: ['7 r12 → 8 r3.'], targetSeconds: 7 },
          { id: 'ty-5', question: '82 ÷ 9', answer: '9 r1', acceptedAnswers: ['9 r1', '9r1'], hint: '8+2=10 → bump 8 to 9, 10-9=1 → 9 r1.', solutionSteps: ['8 r10 → 9 r1.'], targetSeconds: 7 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch14',
    chapterNumber: 14,
    chapterTitle: 'Long Division by Factors',
    worldId: 'division-hero',
    color: 'from-blue-500 to-indigo-600',
    emoji: '🪜',
    summary: 'Turn scary long division (÷36, ÷28, ÷35) into TWO super-easy short divisions!',
    methods: [
      {
        id: 'ch14-m1',
        slug: 'm1-dividing-by-factors',
        methodNumber: '14.1',
        methodName: 'DIVIDING BY FACTORS (& NUMBERS ENDING IN 5)',
        subtitle: 'Instead of ÷36, just do ÷6 and then ÷6 again! And double both for ÷35!',
        bookPage: 'pp. 141–145',
        difficulty: 2,
        badge: { icon: '🪜', name: 'Factor Climber' },
        visualEngine: 'division-stage',
        kidIntro: 'Who wants to divide by 36 all at once?! Split 36 into 6 × 6, and do two super-easy short divisions instead!',
        steps: [
          { stepNumber: 1, title: 'Split the Divisor into Easy Factors', description: 'Break big divisors into single-digit factors: 36 = 6×6, 16 = 2×8, 21 = 3×7.', tip: 'Ending in 5 (like ÷35)? Double BOTH numbers! 1,120 ÷ 35 becomes 2,240 ÷ 70!' },
          { stepNumber: 2, title: 'Divide by the First Factor', description: 'Do quick one-line short division by the first factor.', tip: '2,340 ÷ 6 = 390!' },
          { stepNumber: 3, title: 'Divide Again by the Second Factor', description: 'Now divide that answer by the second factor!', tip: '390 ÷ 6 = 65! Done!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '2,340 ÷ 36',
            answer: '65',
            visual: {
              mode: 'factor-div',
              dividend: '2340',
              divisor: 36,
              factor1: 6,
              factor2: 6,
              midQuotient: '390',
              r1: 0,
              quotient: '65',
              remainder: '0',
              steps: [
                { chunk: 'Split 36', q: '6 × 6', r: '', note: '36 = 6 × 6' },
                { chunk: '÷ 6', q: '390', r: '0', note: '2,340 ÷ 6 = 390' },
                { chunk: '÷ 6', q: '65', r: '0', note: '390 ÷ 6 = 65!' }
              ]
            },
            walkthrough: [
              'Split 36 into easy factors: 6 × 6!',
              'Step 1: 2,340 ÷ 6 = 390.',
              'Step 2: 390 ÷ 6 = 65.',
              'Long division done without a single sweat: 65!'
            ],
            dragChallenge: {
              instruction: 'Climb the factor ladder for 2,340 ÷ 36 (36 = 6 × 6)!',
              slots: [
                { id: 's0', label: 'Factor 1', expected: '6', zoneHint: '36 = 6 × ?' },
                { id: 's1', label: '2,340 ÷ 6', expected: '390', zoneHint: 'First step answer' },
                { id: 's2', label: '390 ÷ 6 (Final)', expected: '65', zoneHint: 'Final quotient' }
              ],
              tiles: ['6', '390', '65', '380', '75'],
              celebration: 'Factor ladder conquered! 2,340 ÷ 36 = 65!'
            }
          },
          {
            id: 'ex-2',
            problem: '1,120 ÷ 35',
            answer: '32',
            visual: {
              mode: 'factor-div',
              dividend: '1120',
              divisor: 35,
              factor1: 10,
              factor2: 7,
              midQuotient: '224',
              r1: 0,
              quotient: '32',
              remainder: '0',
              steps: [
                { chunk: 'Double both', q: '2240 ÷ 70', r: '', note: '35 × 2 = 70!' },
                { chunk: '÷ 10', q: '224', r: '0', note: 'Cancel zeros!' },
                { chunk: '÷ 7', q: '32', r: '0', note: '224 ÷ 7 = 32!' }
              ]
            },
            walkthrough: [
              'Divisor ends in 5 (35)? Double BOTH numbers!',
              '1,120 × 2 = 2,240 and 35 × 2 = 70.',
              'Drop the trailing zeros (÷10): 224 ÷ 7.',
              '224 ÷ 7 = 32!'
            ],
            dragChallenge: {
              instruction: 'Double both numbers to turn 1,120 ÷ 35 into an easy ÷7!',
              slots: [
                { id: 's0', label: 'Double 35', expected: '70', zoneHint: '35 × 2' },
                { id: 's1', label: '2,240 ÷ 10', expected: '224', zoneHint: 'Drop zeros' },
                { id: 's2', label: '224 ÷ 7', expected: '32', zoneHint: 'Final answer' }
              ],
              tiles: ['70', '224', '32', '35', '28'],
              celebration: 'Double-and-crush! 1,120 ÷ 35 = 32!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '368 ÷ 16', answer: '23', hint: '16 = 2 × 8: 368÷2 = 184; 184÷8 = 23.', solutionSteps: ['368 ÷ 2 = 184.', '184 ÷ 8 = 23.'], targetSeconds: 9 },
          { id: 'ty-2', question: '2,247 ÷ 21', answer: '107', hint: '21 = 3 × 7: 2,247÷3 = 749; 749÷7 = 107.', solutionSteps: ['2,247 ÷ 3 = 749.', '749 ÷ 7 = 107.'], targetSeconds: 10 },
          { id: 'ty-3', question: '1,120 ÷ 35', answer: '32', hint: 'Double both: 2,240 ÷ 70 = 224 ÷ 7 = 32.', solutionSteps: ['Double both → 2,240 ÷ 70.', '224 ÷ 7 = 32.'], targetSeconds: 9 },
          { id: 'ty-4', question: '512 ÷ 35 (as a mixed number or decimal to 2 d.p.)', answer: '14.63', acceptedAnswers: ['14.63', '14 22/35'], hint: 'Double both: 1,024 ÷ 70 = 102.4 ÷ 7 = 14.628... → 14.63.', solutionSteps: ['Double both → 1,024 ÷ 70.', '102.4 ÷ 7 = 14.628... → 14.63.'], targetSeconds: 15 }
        ]
      },
      {
        id: 'ch14-m2',
        slug: 'm2-true-remainder-with-factors',
        methodNumber: '14.2',
        methodName: 'FINDING THE TRUE REMAINDER WITH FACTORS',
        subtitle: 'Combine both step remainders with the magic formula: (first divisor × second remainder) + first remainder!',
        bookPage: 'pp. 145–146',
        difficulty: 3,
        badge: { icon: '🧩', name: 'Remainder Sleuth' },
        visualEngine: 'division-stage',
        kidIntro: 'When factor division leaves remainders at BOTH steps, don’t panic! Combine them into the TRUE remainder with one neat formula!',
        steps: [
          { stepNumber: 1, title: 'Divide by First Factor (Keep r1)', description: 'Divide by the first factor and note remainder r1.', tip: '34,567 ÷ 6 = 5,761 r1.' },
          { stepNumber: 2, title: 'Divide by Second Factor (Keep r2)', description: 'Divide the new quotient by the second factor and note remainder r2.', tip: '5,761 ÷ 6 = 960 r1.' },
          { stepNumber: 3, title: 'Calculate the True Remainder!', description: 'True Remainder = (first divisor × second remainder) + first remainder!', tip: '(6 × 1) + 1 = 7 → 960 r7!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '34,567 ÷ 36',
            answer: '960 r7',
            visual: {
              mode: 'factor-div',
              dividend: '34567',
              divisor: 36,
              factor1: 6,
              factor2: 6,
              midQuotient: '5761',
              r1: 1,
              r2: 1,
              quotient: '960',
              remainder: '7',
              steps: [
                { chunk: '÷ 6 (step 1)', q: '5761', r: '1', note: 'r1 = 1' },
                { chunk: '÷ 6 (step 2)', q: '960', r: '1', note: 'r2 = 1' },
                { chunk: 'True Rem', q: '960', r: '7', note: '(6 × 1) + 1 = 7!' }
              ]
            },
            walkthrough: [
              'Divide 34,567 ÷ 36 using factors 6 and 6.',
              'Step 1: 34,567 ÷ 6 = 5,761 r1.',
              'Step 2: 5,761 ÷ 6 = 960 r1.',
              'True remainder: (first divisor 6 × r2 1) + r1 1 = 7 → 960 r7!'
            ],
            dragChallenge: {
              instruction: 'Find the quotient and TRUE remainder for 34,567 ÷ 36!',
              slots: [
                { id: 's0', label: 'Step 1 (÷6)', expected: '5761', zoneHint: '34,567 ÷ 6 (r1)' },
                { id: 's1', label: 'Step 2 (÷6)', expected: '960', zoneHint: '5,761 ÷ 6 (r1)' },
                { id: 'rem', label: 'True Remainder', expected: '7', zoneHint: '(6 × 1) + 1' }
              ],
              tiles: ['5761', '960', '7', '2', '6'],
              celebration: 'True remainder mastered! 960 r7!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '2,345 ÷ 36 (with true remainder)', answer: '65 r5', acceptedAnswers: ['65 r5', '65r5'], hint: '÷6 → 390 r5; ÷6 → 65 r0. True rem = (6×0) + 5 = 5.', solutionSteps: ['2,345 ÷ 6 = 390 r5.', '390 ÷ 6 = 65 r0.', 'True remainder = (6×0) + 5 = 5 → 65 r5.'], targetSeconds: 15 },
          { id: 'ty-2', question: '2,713 ÷ 25 (with true remainder)', answer: '108 r13', acceptedAnswers: ['108 r13', '108r13'], hint: '÷5 → 542 r3; ÷5 → 108 r2. True rem = (5×2) + 3 = 13.', solutionSteps: ['2,713 ÷ 5 = 542 r3.', '542 ÷ 5 = 108 r2.', 'True remainder = (5×2) + 3 = 13 → 108 r13.'], targetSeconds: 15 }
        ]
      },
      {
        id: 'ch14-m3',
        slug: 'm3-factor-division-decimals',
        methodNumber: '14.3',
        methodName: 'FACTOR DIVISION WITH DECIMALS & ROUNDING',
        subtitle: 'Keep dividing past the decimal point for super accurate decimal answers!',
        bookPage: 'pp. 146–148',
        difficulty: 3,
        badge: { icon: '🎯', name: 'Decimal Precisionist' },
        visualEngine: 'division-stage',
        kidIntro: 'Want a decimal answer instead of a remainder? Just keep carrying zeros past the decimal point on BOTH factor steps — even easier than remainders!',
        steps: [
          { stepNumber: 1, title: 'Pick the Easier Factor First', description: 'For ÷28 (4 × 7), divide by 4 first because dividing by 4 makes neat decimals (.25, .5, .75)!', tip: '1,486 ÷ 4 = 371.5!' },
          { stepNumber: 2, title: 'Divide the Decimal by the Second Factor', description: 'Now do short division by 7 — line up the decimal point!', tip: '371.5 ÷ 7 = 53.071...' },
          { stepNumber: 3, title: 'Round to 2 Decimal Places', description: 'Look at the 3rd decimal digit: 5 or more rounds up, 4 or less stays!', tip: '53.071 → 53.07!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '1,486 ÷ 28 (2 d.p.)',
            answer: '53.07',
            visual: {
              mode: 'factor-div',
              dividend: '1486',
              divisor: 28,
              factor1: 4,
              factor2: 7,
              midQuotient: '371.5',
              quotient: '53.07',
              remainder: '0',
              steps: [
                { chunk: 'Split 28', q: '4 × 7', r: '', note: 'Divide by 4 first!' },
                { chunk: '÷ 4', q: '371.5', r: '', note: '1,486 ÷ 4 = 371.5' },
                { chunk: '÷ 7', q: '53.07', r: '', note: '371.5 ÷ 7 = 53.071 → 53.07!' }
              ]
            },
            walkthrough: [
              'Divide 1,486 ÷ 28 to 2 decimal places using 4 × 7!',
              'Step 1: 1,486 ÷ 4 = 371.5 (exact!).',
              'Step 2: 371.5 ÷ 7 = 53.071...',
              'Round to 2 decimal places: 53.07!'
            ],
            dragChallenge: {
              instruction: 'Solve 1,486 ÷ 28 using factors 4 and 7!',
              slots: [
                { id: 's0', label: 'Easier factor first', expected: '4', zoneHint: '28 = 4 × 7' },
                { id: 's1', label: '1,486 ÷ 4', expected: '371.5', zoneHint: 'Neat .5 decimal!' },
                { id: 's2', label: '371.5 ÷ 7 (2 d.p.)', expected: '53.07', zoneHint: 'Final rounded answer' }
              ],
              tiles: ['4', '371.5', '53.07', '53.7', '372.5'],
              celebration: 'Bullseye precision! 53.07!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '4,166 ÷ 42 (round to 2 d.p.)', answer: '99.19', hint: '42 = 6 × 7: ÷6 = 694.333...; ÷7 = 99.190 → 99.19.', solutionSteps: ['4,166 ÷ 6 = 694.333...', '694.333 ÷ 7 = 99.190 → 99.19.'], targetSeconds: 20 },
          { id: 'ty-2', question: '2,545 ÷ 35 (round to 2 d.p.)', answer: '72.71', hint: 'Double both: 5,090 ÷ 70 = 509 ÷ 7 = 72.714 → 72.71.', solutionSteps: ['Double both → 5,090 ÷ 70 = 509 ÷ 7.', '509 ÷ 7 = 72.714 → 72.71.'], targetSeconds: 18 },
          { id: 'ty-3', question: '4,213 ÷ 27 (round to 2 d.p.)', answer: '156.04', hint: '27 = 3 × 9: ÷3 = 1,404.333...; ÷9 = 156.037 → 156.04.', solutionSteps: ['4,213 ÷ 3 = 1,404.333...', '1,404.333 ÷ 9 = 156.037 → 156.04.'], targetSeconds: 20 },
          { id: 'ty-4', question: '7,817 ÷ 36 (round to 2 d.p.)', answer: '217.14', hint: '36 = 4 × 9: ÷4 = 1,954.25; ÷9 = 217.138 → 217.14.', solutionSteps: ['7,817 ÷ 4 = 1,954.25.', '1,954.25 ÷ 9 = 217.138 → 217.14.'], targetSeconds: 20 }
        ]
      }
    ]
  },
  {
    chapterId: 'ch15',
    chapterNumber: 15,
    chapterTitle: 'Standard Long Division Made Easy',
    worldId: 'division-hero',
    color: 'from-violet-500 to-indigo-600',
    emoji: '🚀',
    summary: 'Divide by prime & ugly divisors like 29, 31, 389, and 252 by rounding to a friendly helper!',
    methods: [
      {
        id: 'ch15-m1',
        slug: 'm1-rounding-divisor-to-factors',
        methodNumber: '15.1',
        methodName: 'ROUNDING THE DIVISOR TO FACTORS (+ DOUBLING)',
        subtitle: 'Estimate every quotient digit accurately by rounding 29 → 30 or doubling 252 → 504!',
        bookPage: 'pp. 149–156',
        difficulty: 3,
        badge: { icon: '🧭', name: 'Long-Div Navigator' },
        visualEngine: 'division-stage',
        kidIntro: 'Prime numbers like 29 or 389 don’t have nice factors — so round 29 to 30 (3 × 10) to guess each digit in a snap, then subtract using the real 29!',
        steps: [
          { stepNumber: 1, title: 'Round the Divisor to an Easy Helper', description: 'Round 29 → 30 (think ÷3 then ÷10), or 389 → 400 (think ÷4 then ÷100)!', tip: 'If divisor starts near 250 (like 252), DOUBLE both numbers → ÷504 (helper 500)!' },
          { stepNumber: 2, title: 'Estimate Each Quotient Digit', description: 'Use the friendly helper to pick the exact quotient digit right away!', tip: 'For 123 ÷ 29, ask 12 ÷ 3 = 4!' },
          { stepNumber: 3, title: 'Multiply Back by the Real Divisor', description: 'Multiply 4 × 29 (= 4×30 - 4 = 116), subtract from 123 → 7, bring down next digit!', tip: 'If you doubled both numbers at the start, remember to HALVE the final remainder!' }
        ],
        examples: [
          {
            id: 'ex-1',
            problem: '12,345 ÷ 29',
            answer: '425 r20',
            visual: {
              mode: 'long-div',
              dividend: '12345',
              divisor: 29,
              helper: '30 (÷3, ÷10)',
              quotient: '425',
              remainder: '20',
              steps: [
                { chunk: '123 ÷ 29', q: '4', r: '7', note: 'Helper 12÷3=4; 4×29=116; 123-116=7' },
                { chunk: '74 ÷ 29', q: '2', r: '16', note: 'Helper 7÷3=2; 2×29=58; 74-58=16' },
                { chunk: '165 ÷ 29', q: '5', r: '20', note: 'Helper 16÷3=5; 5×29=145; 165-145=20!' }
              ]
            },
            walkthrough: [
              'Divide 12,345 ÷ 29 using helper 30!',
              '123 ÷ 29 → helper 12÷3 = 4. 4×29 = 116, remainder 7 → bring down 4 (74).',
              '74 ÷ 29 → helper 7÷3 = 2. 2×29 = 58, remainder 16 → bring down 5 (165).',
              '165 ÷ 29 → helper 16÷3 = 5. 5×29 = 145, remainder 20 → 425 r20!'
            ],
            dragChallenge: {
              instruction: 'Use helper 30 to find each quotient digit and remainder for 12,345 ÷ 29!',
              slots: [
                { id: 's0', label: '123 ÷ 29', expected: '4', zoneHint: 'Helper 12 ÷ 3' },
                { id: 's1', label: '74 ÷ 29', expected: '2', zoneHint: 'Helper 7 ÷ 3' },
                { id: 's2', label: '165 ÷ 29', expected: '5', zoneHint: 'Helper 16 ÷ 3' },
                { id: 'rem', label: 'Final Remainder', expected: '20', zoneHint: '165 - 145' }
              ],
              tiles: ['4', '2', '5', '20', '6', '15'],
              celebration: 'Prime divisor tamed! 12,345 ÷ 29 = 425 r20!'
            }
          }
        ],
        testYourself: [
          { id: 'ty-1', question: '2,456 ÷ 389 (with remainder)', answer: '6 r122', acceptedAnswers: ['6 r122', '6r122'], hint: 'Helper 400: 24÷4 = 6. 6×389 = 6×400 - 6×11 = 2,334. 2,456 - 2,334 = 122.', solutionSteps: ['Helper 400 → 24 ÷ 4 = 6.', '6 × 389 = 2,334.', '2,456 - 2,334 = 122 → 6 r122.'], targetSeconds: 20 },
          { id: 'ty-2', question: '3,456 ÷ 151 (round to 1 d.p.)', answer: '22.9', hint: 'Double both → 6,912 ÷ 302 (helper 300)! 69÷3≈22.9.', solutionSteps: ['Double both: 6,912 ÷ 302 (helper 300).', '22 × 302 = 6,644; rem 268.', '2680 ÷ 302 ≈ 8.87 → rounds to 22.9.'], targetSeconds: 22 },
          { id: 'ty-3', question: '241 ÷ 31 (with remainder)', answer: '7 r24', acceptedAnswers: ['7 r24', '7r24'], hint: 'Helper 30: 8×31=248 (too big), so 7×31=217; 241-217=24.', solutionSteps: ['Try 7: 7 × 31 = 217.', '241 - 217 = 24 → 7 r24.'], targetSeconds: 12 },
          { id: 'ty-4', question: '239 ÷ 29 (with remainder)', answer: '8 r7', acceptedAnswers: ['8 r7', '8r7'], hint: 'Helper 30: 8×29 = 240 - 8 = 232; 239 - 232 = 7.', solutionSteps: ['8 × 29 = 232.', '239 - 232 = 7 → 8 r7.'], targetSeconds: 12 }
        ]
      }
    ]
  }
];
