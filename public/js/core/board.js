/*
 * board.js
 * Owns board creation and mutation operations (merge and line clear).
 * Does not decide player input, score rules, or rendering.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var utils = Tetris.utils;
  var config = Tetris.config;

  function createEmptyBoard() {
    return utils.createMatrix(config.BOARD_HEIGHT, config.BOARD_WIDTH, null);
  }

  /**
   * Writes a piece into a board copy and returns that new board.
   */
  function mergePiece(board, piece) {
    var nextBoard = utils.cloneMatrix(board);
    var matrix = piece.matrix;

    for (var y = 0; y < matrix.length; y += 1) {
      for (var x = 0; x < matrix[y].length; x += 1) {
        if (!matrix[y][x]) {
          continue;
        }
        var boardX = piece.x + x;
        var boardY = piece.y + y;

        if (boardY >= 0 && boardY < config.BOARD_HEIGHT && boardX >= 0 && boardX < config.BOARD_WIDTH) {
          nextBoard[boardY][boardX] = piece.type;
        }
      }
    }

    return nextBoard;
  }

  /**
   * Removes full rows and returns both the new board and clear count.
   */
  function clearFullRows(board) {
    var keptRows = [];
    var cleared = 0;

    for (var y = 0; y < board.length; y += 1) {
      var isFull = board[y].every(function (cell) {
        return cell !== null;
      });
      if (isFull) {
        cleared += 1;
      } else {
        keptRows.push(board[y].slice());
      }
    }

    while (keptRows.length < config.BOARD_HEIGHT) {
      keptRows.unshift(new Array(config.BOARD_WIDTH).fill(null));
    }

    return {
      board: keptRows,
      clearedLines: cleared
    };
  }

  Tetris.board = {
    createEmptyBoard: createEmptyBoard,
    mergePiece: mergePiece,
    clearFullRows: clearFullRows
  };
})(window);
