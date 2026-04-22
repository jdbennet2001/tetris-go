/*
 * collision.js
 * Contains collision checks only: walls, floor, and board overlap.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var config = Tetris.config;

  function hasCollision(board, piece, nextX, nextY, matrixOverride) {
    var matrix = matrixOverride || piece.matrix;

    for (var y = 0; y < matrix.length; y += 1) {
      for (var x = 0; x < matrix[y].length; x += 1) {
        if (!matrix[y][x]) {
          continue;
        }

        var boardX = nextX + x;
        var boardY = nextY + y;

        if (boardX < 0 || boardX >= config.BOARD_WIDTH || boardY >= config.BOARD_HEIGHT) {
          return true;
        }

        if (boardY >= 0 && board[boardY][boardX] !== null) {
          return true;
        }
      }
    }

    return false;
  }

  Tetris.collision = {
    hasCollision: hasCollision
  };
})(window);
