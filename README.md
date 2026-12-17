# Speed Math Adventure 🦉⚡

A kid-friendly interactive web application with animations, hands-on drag-and-drop workshops, and timed **Test Yourself** practice exercises covering every chapter and method from *Speed Math for Kids: The Fast, Fun Way to Do Basic Calculations* by Bill Handley.

## Highlights
- **20 Chapters + 5 Bonus Appendix Sections** (Divisibility Rules, Easy Percentages, Quick Estimating, Squaring Numbers Ending in 5, and Practice Sheets 1–7).
- **58 Standalone Method JSON Files** under `public/data/ch01/` through `public/data/ch20/` and `public/data/bonus/`, indexed by `public/data/curriculum.json`.
- **11 Animated Visual Trick Engines**: Reference Circles & Double Multiplication, Two Reference Numbers, Casting Out Nines Detective, Multiply by 11, Decimal Frog-Hop, Round & Adjust / Bridge 100, All from 9 Last from 10, Short/Circle/Factor/Direct Division, Butterfly Fractions, Criss-Cross One-Line Multiplication, and Bonus Tricks.
- **Drag & Drop Workshops** for every worked example (with tap-to-place support, hints, confetti, and synthesized sound effects).
- **Test Yourself & Beat the Calculator Mode** racing against Calc-Bot 3000 with stars and trick badges saved locally.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Scripts
- `npm run dev` — Start local Vite dev server
- `npm run build` — Build production bundle
- `npm run verify-data` — Verify all 58 JSON method files and 366 arithmetic calculations
