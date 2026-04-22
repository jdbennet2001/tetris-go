# Static Tetris with Local Go/Fiber Server

## Project Overview
This project is a classic Tetris implementation designed with a static-first architecture.

- In production, it runs entirely as static files from the `public/` folder.
- For local development, a small Go + Fiber server serves those static files.
- There is no backend gameplay logic, no API, no database, and no login.

## Tech Stack
- Frontend: HTML, CSS, JavaScript (ES6+)
- Optional allowed libraries: jQuery, Lodash (local vendor placeholders included)
- Local server: Go + Fiber

## Run Locally
1. Install Go (1.23+ recommended).
2. From the project root, run:

```bash
go run .
```

3. Open `http://localhost:3000`.

You can change the port:

```bash
PORT=4000 go run .
```

## Deploy to GitHub Pages
Because the game is static-first, deployment only needs static asset publishing.

1. Publish the contents of `public/` as your site root.
2. Ensure all paths remain relative (already configured).
3. No server runtime is needed on GitHub Pages.

## File Structure Summary
- `main.go`: local-only Fiber static server
- `public/index.html`: semantic shell and script order
- `public/css/*`: reset, variables, layout, components, responsive rules
- `public/js/core/*`: board, pieces, randomizer, collision, rotation, scoring, loop
- `public/js/state/game-state.js`: canonical game state and transitions
- `public/js/ui/*`: renderer, HUD, controls, touch controls, overlay modal
- `public/js/storage/local-storage.js`: safe localStorage wrappers
- `public/js/app.js`: entry point and module wiring
- `docs/*`: architecture and learning guides

## Controls
- Left Arrow: move left
- Right Arrow: move right
- Down Arrow: soft drop
- Up Arrow or X: rotate clockwise
- Z: rotate counterclockwise
- Space: hard drop
- P: pause/resume
- R: restart
- C: hold piece

Touch controls are available on mobile/tablet through on-screen buttons.

## Future Improvement Ideas
- Replace vendor placeholders with official local jQuery/Lodash builds (if needed)
- Add optional keyboard help modal toggle
- Add simple sound effects with mute toggle
- Add unit tests for core pure modules (`collision`, `rotation`, `scoring`)
- Add GitHub Actions workflow to publish `public/` automatically
