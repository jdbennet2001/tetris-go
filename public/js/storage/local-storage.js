/*
 * local-storage.js
 * Persists tiny local data (best score) with safe fallbacks.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var KEY_BEST_SCORE = "tetris.bestScore";

  function canUseLocalStorage() {
    try {
      var key = "__tetris_probe__";
      global.localStorage.setItem(key, "ok");
      global.localStorage.removeItem(key);
      return true;
    } catch (error) {
      return false;
    }
  }

  function getBestScore() {
    if (!canUseLocalStorage()) {
      return 0;
    }
    var value = global.localStorage.getItem(KEY_BEST_SCORE);
    return value ? Number(value) || 0 : 0;
  }

  function setBestScore(score) {
    if (!canUseLocalStorage()) {
      return;
    }
    global.localStorage.setItem(KEY_BEST_SCORE, String(score));
  }

  Tetris.storage = {
    getBestScore: getBestScore,
    setBestScore: setBestScore
  };
})(window);
