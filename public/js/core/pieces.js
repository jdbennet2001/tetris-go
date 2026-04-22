/*
 * pieces.js
 * Defines tetromino shapes and creates piece objects with spawn positions.
 * It does not handle collisions, scoring, or board writes.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var config = Tetris.config;

  var SHAPES = {
    I: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ],
    O: [
      [1, 1],
      [1, 1]
    ],
    T: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0]
    ],
    S: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0]
    ],
    Z: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0]
    ],
    J: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0]
    ],
    L: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0]
    ]
  };

  var PIECE_TYPES = Object.keys(SHAPES);

  function cloneShape(shape) {
    return shape.map(function (row) {
      return row.slice();
    });
  }

  function createPiece(type) {
    var matrix = cloneShape(SHAPES[type]);
    var spawnX = Math.floor((config.BOARD_WIDTH - matrix[0].length) / 2);

    return {
      type: type,
      x: spawnX,
      y: -1,
      matrix: matrix
    };
  }

  Tetris.pieces = {
    SHAPES: SHAPES,
    PIECE_TYPES: PIECE_TYPES,
    createPiece: createPiece
  };
})(window);
