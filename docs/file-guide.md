# File Guide for Junior Engineers

## Root
- `go.mod`: declares module and Fiber dependency.
- `main.go`: tiny local server. Start here if you want to understand local hosting.
- `README.md`: top-level usage and deployment notes.

## public/
- `index.html`: page structure, accessible regions, and explicit script order.

### public/css/
- `reset.css`: tiny baseline reset.
- `variables.css`: design tokens (colors, spacing, board sizes).
- `layout.css`: page-level layout and structure.
- `components.css`: board, cells, panels, buttons, overlay styles.
- `responsive.css`: breakpoints for desktop, iPad, and iPhone.

### public/js/
- `config.js`: game constants and key mapping.
- `utils.js`: pure helper functions.
- `app.js`: app entry point that wires state + UI + loop.

### public/js/state/
- `game-state.js`: source of truth for game state and transitions.

### public/js/core/
- `board.js`: board creation, piece merge, and line clear.
- `pieces.js`: tetromino definitions and spawn logic.
- `randomizer.js`: 7-bag piece randomization.
- `collision.js`: overlap and boundary checks.
- `rotation.js`: matrix rotation and simple wall-kick attempts.
- `scoring.js`: score, level, and speed formulas.
- `game-loop.js`: requestAnimationFrame timing for falling behavior.

### public/js/ui/
- `renderer.js`: paints board and previews to DOM.
- `hud.js`: updates score/level/lines/status labels.
- `controls.js`: keyboard + desktop button handlers.
- `touch-controls.js`: mobile/tablet tap controls.
- `modal.js`: lightweight overlay messaging.

### public/js/storage/
- `local-storage.js`: safe read/write of best score.

### public/vendor/
- `jquery.min.js`: placeholder local file.
- `lodash.min.js`: placeholder local file.

## docs/
- `architecture.md`: why this architecture exists.
- `file-guide.md`: this walkthrough file.
- `gameplay-rules.md`: gameplay behavior and simplifications.
- `testing-notes.md`: manual checks and future test guidance.
