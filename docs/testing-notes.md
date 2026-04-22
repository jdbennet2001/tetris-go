# Testing Notes

## Manual Checklist
1. Start button begins falling pieces.
2. Left/right movement respects walls.
3. Down key/touch button performs soft drop and adds score.
4. Up/X and Z rotate pieces near open space and walls.
5. Space/touch Drop performs hard drop.
6. Full rows clear and score updates correctly.
7. Level increases every 10 lines and speed feels faster.
8. Pause (P/button) stops falling, resume restores it.
9. Restart (R/button) resets board while preserving best score.
10. Hold (C/touch Hold) swaps piece and enforces one-hold-per-turn.
11. Game over appears when spawn area is blocked.
12. Best score persists after refresh (when localStorage is available).
13. Touch controls work on iPhone/iPad widths.
14. Layout remains usable on desktop, tablet portrait/landscape, and phone portrait.

## Easiest Modules to Unit Test Later
- `core/collision.js`: deterministic true/false outcomes
- `core/rotation.js`: matrix transforms and kick behavior
- `core/scoring.js`: formula verification
- `core/board.js`: line-clear and merge behavior

## Notes
No formal framework is included yet to keep the project beginner-friendly and build-step-free.
