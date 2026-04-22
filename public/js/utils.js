/*
 * utils.js
 * Pure helper utilities reused by multiple modules.
 * This file should not mutate game state directly.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};

  function createMatrix(rows, cols, fillValue) {
    var matrix = [];
    for (var r = 0; r < rows; r += 1) {
      var row = [];
      for (var c = 0; c < cols; c += 1) {
        row.push(fillValue);
      }
      matrix.push(row);
    }
    return matrix;
  }

  function cloneMatrix(matrix) {
    return matrix.map(function (row) {
      return row.slice();
    });
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function inBounds(x, y, width, height) {
    return x >= 0 && x < width && y >= 0 && y < height;
  }

  Tetris.utils = {
    createMatrix: createMatrix,
    cloneMatrix: cloneMatrix,
    clamp: clamp,
    inBounds: inBounds
  };
})(window);
