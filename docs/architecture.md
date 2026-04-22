# Architecture

## Why Frontend Is Fully Static
The game is intentionally implemented so all gameplay runs in browser JavaScript.

Benefits:
- Works on static hosts like GitHub Pages
- No backend runtime needed in production
- Easy for junior engineers to inspect all behavior directly

## Why Fiber Exists
`main.go` uses Fiber only for local development convenience.

Fiber responsibilities:
- Serve files from `./public`
- Return `index.html` on `/`
- Respect `PORT` environment variable

Fiber does not:
- Implement game logic
- Render templates
- Store data
- Expose gameplay APIs

## Module Boundaries
- `config.js`: constants only
- `utils.js`: pure helper utilities
- `state/game-state.js`: canonical state object and transitions
- `core/*`: deterministic game rules and mechanics
- `ui/*`: DOM rendering and input handling
- `storage/local-storage.js`: persistence boundary for best score
- `app.js`: composition root that wires every module together

## Data Flow
1. User input (keyboard/touch/buttons) triggers a command in `controls.js` or `touch-controls.js`.
2. Command calls state transition functions in `game-state.js`.
3. Game loop (`game-loop.js`) drives periodic drop ticks.
4. Renderer (`renderer.js`) and HUD (`hud.js`) read state and update DOM.
5. Storage module saves best score when it changes.

This keeps side effects in explicit places and preserves readable module responsibilities.
