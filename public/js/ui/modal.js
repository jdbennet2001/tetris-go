/*
 * modal.js
 * Small overlay helper for pause/game-over/help style messaging.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};

  function createModal(element) {
    function show(message) {
      element.textContent = message;
      element.classList.remove("hidden");
    }

    function hide() {
      element.textContent = "";
      element.classList.add("hidden");
    }

    return {
      show: show,
      hide: hide
    };
  }

  Tetris.modal = {
    createModal: createModal
  };
})(window);
