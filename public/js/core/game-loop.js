/*
 * game-loop.js
 * Owns requestAnimationFrame timing and periodic drop ticks.
 * It does not read keyboard events or manipulate the DOM.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var scoring = Tetris.scoring;

  function createGameLoop(state, onDropTick, onRender) {
    var lastTime = 0;
    var elapsed = 0;
    var frameId = null;

    function frame(timestamp) {
      if (!lastTime) {
        lastTime = timestamp;
      }

      var delta = timestamp - lastTime;
      lastTime = timestamp;

      if (state.isRunning && !state.isPaused && !state.isGameOver) {
        elapsed += delta;
        var dropInterval = scoring.dropIntervalFromLevel(state.level);

        while (elapsed >= dropInterval) {
          onDropTick();
          elapsed -= dropInterval;
        }
      }

      onRender();
      frameId = global.requestAnimationFrame(frame);
    }

    return {
      start: function () {
        if (frameId !== null) {
          return;
        }
        frameId = global.requestAnimationFrame(frame);
      },
      stop: function () {
        if (frameId !== null) {
          global.cancelAnimationFrame(frameId);
          frameId = null;
        }
      },
      resetTimer: function () {
        elapsed = 0;
      }
    };
  }

  Tetris.gameLoop = {
    createGameLoop: createGameLoop
  };
})(window);
