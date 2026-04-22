/*
 * app.js
 * Application entry point: wires state, loop, renderer, controls, and storage.
 * This is the only module that coordinates all layers together.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};

  function bootstrap() {
    var stateApi = Tetris.gameState;
    var state = stateApi.createGameState();
    state.bestScore = Tetris.storage.getBestScore();

    var renderer = Tetris.renderer.createRenderer(
      document.getElementById("game-board"),
      [
        document.getElementById("next-preview-1"),
        document.getElementById("next-preview-2"),
        document.getElementById("next-preview-3"),
        document.getElementById("next-preview-4"),
        document.getElementById("next-preview-5")
      ],
      document.getElementById("hold-preview")
    );

    var hud = Tetris.hud.createHud({
      score: document.getElementById("score-value"),
      level: document.getElementById("level-value"),
      lines: document.getElementById("lines-value"),
      best: document.getElementById("best-score-value"),
      status: document.getElementById("status-value")
    });

    var overlay = Tetris.modal.createModal(document.getElementById("game-overlay"));

    function syncBestScore() {
      if (state.score > state.bestScore) {
        state.bestScore = state.score;
        Tetris.storage.setBestScore(state.bestScore);
      }
    }

    function renderAll() {
      renderer.render(state);
      hud.render(state);

      if (state.isGameOver) {
        overlay.show("Game Over. Press Restart (R) to play again.");
      } else if (state.isPaused) {
        overlay.show("Paused. Press P to resume.");
      } else {
        overlay.hide();
      }
    }

    var loop = Tetris.gameLoop.createGameLoop(
      state,
      function onDropTick() {
        stateApi.moveCurrent(state, 0, 1);
        syncBestScore();
      },
      renderAll
    );

    var commands = {
      "start": function () {
        stateApi.startGame(state);
      },
      "pause": function () {
        stateApi.togglePause(state);
      },
      "restart": function () {
        stateApi.restartGame(state);
        loop.resetTimer();
      },
      "move-left": function () {
        stateApi.moveCurrent(state, -1, 0);
      },
      "move-right": function () {
        stateApi.moveCurrent(state, 1, 0);
      },
      "soft-drop": function () {
        stateApi.softDrop(state);
        syncBestScore();
      },
      "rotate-cw": function () {
        stateApi.rotateCurrent(state, "cw");
      },
      "rotate-ccw": function () {
        stateApi.rotateCurrent(state, "ccw");
      },
      "hard-drop": function () {
        stateApi.hardDrop(state);
        syncBestScore();
      },
      "hold": function () {
        stateApi.holdCurrent(state);
      },
      "left": function () {
        stateApi.moveCurrent(state, -1, 0);
      },
      "right": function () {
        stateApi.moveCurrent(state, 1, 0);
      },
      "down": function () {
        stateApi.softDrop(state);
        syncBestScore();
      }
    };

    var controls = Tetris.controls.createControls(commands, {
      startBtn: document.getElementById("start-btn"),
      pauseBtn: document.getElementById("pause-btn"),
      restartBtn: document.getElementById("restart-btn")
    });

    var touchControls = Tetris.touchControls.createTouchControls(commands);

    controls.bind();
    touchControls.bind();
    loop.start();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})(window);
