/*
 * game-state.js
 * Owns the canonical game state and high-level state transitions.
 * It coordinates core modules but does not render UI directly.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var boardApi = Tetris.board;
  var piecesApi = Tetris.pieces;
  var randomizer = Tetris.randomizer;
  var collision = Tetris.collision;
  var rotation = Tetris.rotation;
  var scoring = Tetris.scoring;
  var config = Tetris.config;
  var NEXT_PREVIEW_COUNT = 5;

  function buildUpcomingPieces(randomizerState) {
    var upcoming = [];
    for (var i = 0; i < NEXT_PREVIEW_COUNT; i += 1) {
      upcoming.push(piecesApi.createPiece(randomizer.nextType(randomizerState)));
    }
    return upcoming;
  }

  function createGameState() {
    var randomizerState = { bag: randomizer.createBag() };

    return {
      board: boardApi.createEmptyBoard(),
      currentPiece: piecesApi.createPiece(randomizer.nextType(randomizerState)),
      upcomingPieces: buildUpcomingPieces(randomizerState),
      heldPieceType: null,
      canHold: true,
      randomizerState: randomizerState,
      score: 0,
      level: config.START_LEVEL,
      linesCleared: 0,
      bestScore: 0,
      isRunning: false,
      isPaused: false,
      isGameOver: false
    };
  }

  function getGhostY(state) {
    var y = state.currentPiece.y;
    while (!collision.hasCollision(state.board, state.currentPiece, state.currentPiece.x, y + 1)) {
      y += 1;
    }
    return y;
  }

  function spawnFromNext(state) {
    var nextPiece = state.upcomingPieces.shift();
    state.currentPiece = piecesApi.createPiece(nextPiece.type);
    state.upcomingPieces.push(piecesApi.createPiece(randomizer.nextType(state.randomizerState)));
    state.canHold = true;

    if (collision.hasCollision(state.board, state.currentPiece, state.currentPiece.x, state.currentPiece.y)) {
      state.isGameOver = true;
      state.isRunning = false;
      state.isPaused = false;
    }
  }

  function applyLineClear(state, clearedLines) {
    if (!clearedLines) {
      return;
    }

    state.linesCleared += clearedLines;
    state.score += scoring.scoreForLineClear(clearedLines, state.level);
    state.level = scoring.levelFromLines(state.linesCleared);
  }

  function lockCurrentPiece(state) {
    state.board = boardApi.mergePiece(state.board, state.currentPiece);

    var clearResult = boardApi.clearFullRows(state.board);
    state.board = clearResult.board;
    applyLineClear(state, clearResult.clearedLines);

    spawnFromNext(state);
  }

  function moveCurrent(state, dx, dy) {
    if (state.isGameOver || state.isPaused || !state.isRunning) {
      return false;
    }

    var nextX = state.currentPiece.x + dx;
    var nextY = state.currentPiece.y + dy;

    if (collision.hasCollision(state.board, state.currentPiece, nextX, nextY)) {
      if (dy > 0 && dx === 0) {
        lockCurrentPiece(state);
      }
      return false;
    }

    state.currentPiece.x = nextX;
    state.currentPiece.y = nextY;
    return true;
  }

  function softDrop(state) {
    if (moveCurrent(state, 0, 1)) {
      state.score += config.SOFT_DROP_POINTS;
      return true;
    }
    return false;
  }

  function hardDrop(state) {
    if (state.isGameOver || state.isPaused || !state.isRunning) {
      return;
    }

    var steps = 0;
    while (moveCurrent(state, 0, 1)) {
      steps += 1;
    }
    state.score += steps * config.HARD_DROP_POINTS_PER_CELL;
  }

  function rotateCurrent(state, direction) {
    if (state.isGameOver || state.isPaused || !state.isRunning) {
      return false;
    }

    var result = rotation.tryRotate(state.board, state.currentPiece, direction);
    if (!result.applied) {
      return false;
    }

    state.currentPiece.matrix = result.matrix;
    state.currentPiece.x = result.x;
    return true;
  }

  function holdCurrent(state) {
    if (!state.canHold || state.isGameOver || state.isPaused || !state.isRunning) {
      return false;
    }

    var previousHeld = state.heldPieceType;
    state.heldPieceType = state.currentPiece.type;

    if (previousHeld) {
      state.currentPiece = piecesApi.createPiece(previousHeld);
    } else {
      spawnFromNext(state);
    }

    state.canHold = false;

    if (collision.hasCollision(state.board, state.currentPiece, state.currentPiece.x, state.currentPiece.y)) {
      state.isGameOver = true;
      state.isRunning = false;
      state.isPaused = false;
    }

    return true;
  }

  function startGame(state) {
    if (state.isGameOver) {
      return;
    }
    state.isRunning = true;
    state.isPaused = false;
  }

  function togglePause(state) {
    if (!state.isRunning || state.isGameOver) {
      return;
    }
    state.isPaused = !state.isPaused;
  }

  function restartGame(state) {
    var bestScore = state.bestScore;
    var reset = createGameState();
    Object.keys(reset).forEach(function (key) {
      state[key] = reset[key];
    });
    state.bestScore = bestScore;
    state.isRunning = true;
  }

  Tetris.gameState = {
    createGameState: createGameState,
    moveCurrent: moveCurrent,
    softDrop: softDrop,
    hardDrop: hardDrop,
    rotateCurrent: rotateCurrent,
    holdCurrent: holdCurrent,
    startGame: startGame,
    togglePause: togglePause,
    restartGame: restartGame,
    getGhostY: getGhostY
  };
})(window);
