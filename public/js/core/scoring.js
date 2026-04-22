/*
 * scoring.js
 * Encapsulates score, level, and drop speed formulas.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var config = Tetris.config;

  function scoreForLineClear(clearedLines, level) {
    if (!clearedLines) {
      return 0;
    }
    var base = config.SCORE_BY_LINES[clearedLines] || 0;
    return base * level;
  }

  function levelFromLines(totalLines) {
    return Math.floor(totalLines / config.LINES_PER_LEVEL) + config.START_LEVEL;
  }

  function dropIntervalFromLevel(level) {
    var raw = config.START_DROP_MS - (level - 1) * config.SPEED_STEP_MS;
    return Math.max(config.MIN_DROP_MS, raw);
  }

  Tetris.scoring = {
    scoreForLineClear: scoreForLineClear,
    levelFromLines: levelFromLines,
    dropIntervalFromLevel: dropIntervalFromLevel
  };
})(window);
