/*
 * randomizer.js
 * Implements a readable 7-bag randomizer.
 * A bag contains one of each tetromino type, shuffled, then consumed.
 */
(function (global) {
  var Tetris = global.Tetris = global.Tetris || {};
  var pieceTypes = Tetris.pieces.PIECE_TYPES;

  function shuffle(array) {
    var arr = array.slice();
    for (var i = arr.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

  function createBag() {
    return shuffle(pieceTypes);
  }

  function nextType(queueState) {
    if (!queueState.bag.length) {
      queueState.bag = createBag();
    }
    return queueState.bag.pop();
  }

  function bootstrapQueue() {
    var queueState = { bag: createBag() };
    return {
      queueState: queueState,
      next: nextType(queueState),
      current: nextType(queueState)
    };
  }

  Tetris.randomizer = {
    createBag: createBag,
    nextType: nextType,
    bootstrapQueue: bootstrapQueue
  };
})(window);
