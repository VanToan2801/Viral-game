# BOSS FIGHT 3D - MONETIZATION EDITION

A realtime boss fight mini-game built with React, React Three Fiber, Zustand, and Tailwind CSS. Designed to simulate a high-engagement TikTok Live interactive game stream where viewers use chat and virtual gifts to defeat a 3D boss.

## Features
- **Realtime 3D Boss System**: Built with React Three Fiber. Watch the Boss float, shake when hit, and enrage when health is low.
- **Combat & Question System**: Answering correctly deals damage and boosts combo. Timer forces quick decisions.
- **Monetization Simulator**: Fake TikTok gifts (Rose, Gem, Lion, Universe) trigger massive damage, heals, and screen-wide visual effects.
- **Host Control Panel**: Hidden panel for streamers to control game flow, fake chat, and simulate gift events for testing.
- **Dynamic UI**: Cyberpunk-inspired dark gaming UI with neon accents, full animations (Framer Motion), and responsive layout.

## Tech Stack
- Frontend: React 18, Vite, TypeScript
- Styling: Tailwind CSS
- 3D Engine: Three.js, React Three Fiber (@react-three/fiber, @react-three/drei)
- State Management: Zustand
- Animations: Framer Motion

## Installation
1. `npm install`
2. `npm run dev`
3. Open `http://localhost:5173`

## How To Play / Test
- Click the gear icon `⚙️` on the left to open the **Host Control Panel**.
- Click **Start Match** to begin the timer and wave.
- Use **Simulate Chat** to inject fake viewer answers (A/B/C/D).
- Use **Simulate Gifts** to test massive damage abilities and stun/enrage mechanics.
- Watch the team HP and Boss HP react instantly.
