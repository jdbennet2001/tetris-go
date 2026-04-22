/*
 * touch-controls.js
 * Connects large tap targets to gameplay actions.
 * Uses pointer/touch-safe events and avoids swipe complexity.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};

  function createTouchControls(commands) {
    var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-touch-action]"));

    function handleTouchAction(event) {
      event.preventDefault();
      var actionName = event.currentTarget.getAttribute("data-touch-action");
      if (!actionName) {
        return;
      }
      if (typeof commands[actionName] === "function") {
        commands[actionName]();
      }
    }

    function bind() {
      buttons.forEach(function (button) {
        button.addEventListener("touchstart", handleTouchAction, { passive: false });
        button.addEventListener("click", handleTouchAction);
      });
    }

    return {
      bind: bind
    };
  }

  Tetris.touchControls = {
    createTouchControls: createTouchControls
  };
})(window);
