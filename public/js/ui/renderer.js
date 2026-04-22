/*
 * renderer.js
 * Renders board and previews using DOM grids.
 * It reads state but does not mutate gameplay state.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var config = Tetris.config;
  var utils = Tetris.utils;
  var gameStateApi = Tetris.gameState;

  function createCells(container, rows, cols, className) {
    var cells = [];
    container.innerHTML = "";

    for (var y = 0; y < rows; y += 1) {
      for (var x = 0; x < cols; x += 1) {
        var cell = document.createElement("div");
        cell.className = className;
        container.appendChild(cell);
        cells.push(cell);
      }
    }

    return cells;
  }

  function toIndex(x, y, width) {
    return y * width + x;
  }

  function paintPieceOnMatrix(matrix, piece, ghostY) {
    var next = utils.cloneMatrix(matrix);

    if (typeof ghostY === "number") {
      for (var gy = 0; gy < piece.matrix.length; gy += 1) {
        for (var gx = 0; gx < piece.matrix[gy].length; gx += 1) {
          if (!piece.matrix[gy][gx]) {
            continue;
          }
          var boardGX = piece.x + gx;
          var boardGY = ghostY + gy;
          if (boardGY >= 0 && boardGY < config.BOARD_HEIGHT && boardGX >= 0 && boardGX < config.BOARD_WIDTH && !next[boardGY][boardGX]) {
            next[boardGY][boardGX] = "ghost-" + piece.type;
          }
        }
      }
    }

    for (var y = 0; y < piece.matrix.length; y += 1) {
      for (var x = 0; x < piece.matrix[y].length; x += 1) {
        if (!piece.matrix[y][x]) {
          continue;
        }
        var boardX = piece.x + x;
        var boardY = piece.y + y;
        if (boardY >= 0 && boardY < config.BOARD_HEIGHT && boardX >= 0 && boardX < config.BOARD_WIDTH) {
          next[boardY][boardX] = piece.type;
        }
      }
    }

    return next;
  }

  function clearCellClasses(cell) {
    cell.className = cell.className
      .replace(/\sfilled-[A-Z]/g, "")
      .replace(/\sghost/g, "");
  }

  function createRenderer(boardElement, nextElements, holdElement) {
    var boardCells = createCells(boardElement, config.BOARD_HEIGHT, config.BOARD_WIDTH, "cell");
    var nextPreviewCells = nextElements.map(function (element) {
      return createCells(element, config.PREVIEW_SIZE, config.PREVIEW_SIZE, "mini-cell");
    });
    var holdCells = createCells(holdElement, config.PREVIEW_SIZE, config.PREVIEW_SIZE, "mini-cell");

    function drawPreview(cells, pieceType) {
      cells.forEach(function (cell) {
        cell.className = "mini-cell";
      });

      if (!pieceType) {
        return;
      }

      var shape = Tetris.pieces.SHAPES[pieceType];
      for (var y = 0; y < shape.length; y += 1) {
        for (var x = 0; x < shape[y].length; x += 1) {
          if (!shape[y][x]) {
            continue;
          }
          var idx = toIndex(x, y, config.PREVIEW_SIZE);
          cells[idx].className += " filled-" + pieceType;
        }
      }
    }

    function render(state) {
      var boardWithPiece = paintPieceOnMatrix(state.board, state.currentPiece, gameStateApi.getGhostY(state));

      for (var y = 0; y < config.BOARD_HEIGHT; y += 1) {
        for (var x = 0; x < config.BOARD_WIDTH; x += 1) {
          var cell = boardCells[toIndex(x, y, config.BOARD_WIDTH)];
          clearCellClasses(cell);
          var value = boardWithPiece[y][x];

          if (!value) {
            continue;
          }

          if (String(value).indexOf("ghost-") === 0) {
            cell.className += " filled-" + value.replace("ghost-", "") + " ghost";
          } else {
            cell.className += " filled-" + value;
          }
        }
      }

      for (var i = 0; i < nextPreviewCells.length; i += 1) {
        var nextPiece = state.upcomingPieces[i];
        drawPreview(nextPreviewCells[i], nextPiece ? nextPiece.type : null);
      }
      drawPreview(holdCells, state.heldPieceType);
    }

    return {
      render: render
    };
  }

  Tetris.renderer = {
    createRenderer: createRenderer
  };
})(window);
