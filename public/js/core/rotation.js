/*
 * rotation.js
 * Handles matrix rotation and a small readable wall-kick strategy.
 * This is simplified compared to official SRS and is documented intentionally.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var collision = Tetris.collision;

  function rotateClockwise(matrix) {
    var size = matrix.length;
    var rotated = [];

    for (var y = 0; y < size; y += 1) {
      rotated.push(new Array(size).fill(0));
    }

    for (var y2 = 0; y2 < size; y2 += 1) {
      for (var x2 = 0; x2 < size; x2 += 1) {
        rotated[x2][size - 1 - y2] = matrix[y2][x2] || 0;
      }
    }

    return rotated;
  }

  function rotateCounterClockwise(matrix) {
    return rotateClockwise(rotateClockwise(rotateClockwise(matrix)));
  }

  /**
   * Try a few horizontal offsets after rotation to keep controls forgiving.
   */
  function tryRotate(board, piece, direction) {
    var rotated = direction === "ccw"
      ? rotateCounterClockwise(piece.matrix)
      : rotateClockwise(piece.matrix);

    var kicks = [0, -1, 1, -2, 2];
    for (var i = 0; i < kicks.length; i += 1) {
      var testX = piece.x + kicks[i];
      if (!collision.hasCollision(board, piece, testX, piece.y, rotated)) {
        return {
          applied: true,
          matrix: rotated,
          x: testX,
          y: piece.y
        };
      }
    }

    return {
      applied: false,
      matrix: piece.matrix,
      x: piece.x,
      y: piece.y
    };
  }

  Tetris.rotation = {
    rotateClockwise: rotateClockwise,
    rotateCounterClockwise: rotateCounterClockwise,
    tryRotate: tryRotate
  };
})(window);
