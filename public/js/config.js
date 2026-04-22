/*
 * config.js
 * Defines central constants for game dimensions, timing, scoring, and input.
 * Does not contain mutable state or gameplay behavior.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};

  Tetris.config = {
    BOARD_WIDTH: 10,
    BOARD_HEIGHT: 20,
    PREVIEW_SIZE: 4,
    START_LEVEL: 1,
    START_DROP_MS: 900,
    MIN_DROP_MS: 120,
    SPEED_STEP_MS: 70,
    LINES_PER_LEVEL: 10,
    SCORE_BY_LINES: {
      1: 100,
      2: 300,
      3: 500,
      4: 800
    },
    SOFT_DROP_POINTS: 1,
    HARD_DROP_POINTS_PER_CELL: 2,
    KEY_ACTIONS: {
      ArrowLeft: "move-left",
      ArrowRight: "move-right",
      ArrowDown: "soft-drop",
      ArrowUp: "rotate-cw",
      x: "rotate-cw",
      X: "rotate-cw",
      z: "rotate-ccw",
      Z: "rotate-ccw",
      " ": "hard-drop",
      p: "pause",
      P: "pause",
      r: "restart",
      R: "restart",
      c: "hold",
      C: "hold"
    }
  };
})(window);
