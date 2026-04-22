/*
 * hud.js
 * Updates scoreboard and status text.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};

  function createHud(elements) {
    function statusFromState(state) {
      if (state.isGameOver) {
        return "Game Over";
      }
      if (!state.isRunning) {
        return "Ready";
      }
      if (state.isPaused) {
        return "Paused";
      }
      return "Running";
    }

    function render(state) {
      elements.score.textContent = String(state.score);
      elements.level.textContent = String(state.level);
      elements.lines.textContent = String(state.linesCleared);
      elements.best.textContent = String(state.bestScore);
      elements.status.textContent = statusFromState(state);
    }

    return {
      render: render
    };
  }

  Tetris.hud = {
    createHud: createHud
  };
})(window);
