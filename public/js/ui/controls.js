/*
 * controls.js
 * Handles desktop keyboard + button input and maps actions to commands.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var config = Tetris.config;

  function createControls(commands, elements) {
    function executeAction(action) {
      if (action && typeof commands[action] === "function") {
        commands[action]();
      }
    }

    function onKeyDown(event) {
      var action = config.KEY_ACTIONS[event.key];
      if (!action) {
        return;
      }

      event.preventDefault();
      executeAction(action);
    }

    function bind() {
      document.addEventListener("keydown", onKeyDown);
      elements.startBtn.addEventListener("click", function () {
        executeAction("start");
      });
      elements.pauseBtn.addEventListener("click", function () {
        executeAction("pause");
      });
      elements.restartBtn.addEventListener("click", function () {
        executeAction("restart");
      });
    }

    function unbind() {
      document.removeEventListener("keydown", onKeyDown);
    }

    return {
      bind: bind,
      unbind: unbind
    };
  }

  Tetris.controls = {
    createControls: createControls
  };
})(window);
