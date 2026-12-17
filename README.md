# Speed Math Adventure 🦉⚡

A kid-friendly **3D interactive web application** with voice narration, step-by-step guided practice, drag-and-drop workshops, and timed **Test Yourself** drills organized by **Grades (Grades 1–6+)** and **Operations (Multiply, Add, Subtract, Divide)**.

## Highlights
- **Grouped by Grades & Operations**: 58 interactive math tricks organized across **Grades 1–2, Grade 3, Grade 4, Grade 5, and Grade 6+** and the 4 core operations (**Multiply, Add, Subtract, Divide**).
- **Standalone JSON Method Files**: 58 JSON files organized under `public/data/multiply/`, `public/data/add/`, `public/data/subtract/`, and `public/data/divide/`, indexed by `public/data/curriculum.json`.
- **3D Interactive Animations**: Interactive 3D spinning Math Cube, mouse-reactive 3D Tilt Cards, 3D perspective animated math stages with card-flip & holographic answer reveals, animated SVG arrows, fluttering butterfly wings, and hopping decimal frogs.
- **Voice Narration & 3 Voice Personas**: Choose between **🦉 Pip the Owl**, **🤖 Robo-Calc**, and **🧚 Professor Sparkle** in the Settings page, with event-only musical jingles after steps and victories.
- **4 Learning Modes per Trick**: Watch & Animate, Drag & Drop Play, Step-by-Step Guided Practice, and Test Yourself / Beat the Calculator.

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
