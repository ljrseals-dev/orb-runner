# Orb Runner

Lightweight web 3D physics platformer. Three.js (rendering) + Rapier (physics), no build step, all assets generated in code.

- Controls: WASD / arrows + Space, or touch joystick + jump button
- Goal: collect 7 orbs as fast as you can
- Run: `npm run serve` then open http://localhost:8080
- Test: `npm i && npx playwright install chromium && npm test`
- Deploy: static hosting (Vercel, GitHub Pages) - serve `index.html`

See [docs/UNREALISTIC_ENGINE.md](docs/UNREALISTIC_ENGINE.md) for how this connects to Unrealistic Engine and game-engine-files.
