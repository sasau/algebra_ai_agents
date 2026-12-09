export const WINNING_LINES = Object.freeze([
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
].map((line) => Object.freeze(line)));

function assertBoard(board) {
  if (!Array.isArray(board) || board.length !== 9) {
    throw new TypeError('A board must be an array of nine cells.');
  }
  for (const cell of board) {
    if (cell !== null && cell !== 'X' && cell !== 'O') {
      throw new TypeError('Each board cell must be null, X, or O.');
    }
  }
}

export function evaluateBoard(board) {
  assertBoard(board);

  // A ninth move can win. Check lines before checking for a full board.
  for (const line of WINNING_LINES) {
    const [first, second, third] = line;
    if (board[first] !== null && board[first] === board[second] && board[first] === board[third]) {
      return { status: 'won', winner: board[first], winningCells: [...line] };
    }
  }

  return {
    status: board.every((cell) => cell !== null) ? 'draw' : 'playing',
    winner: null,
    winningCells: [],
  };
}

export function getTurn(board) {
  assertBoard(board);
  const crosses = board.filter((cell) => cell === 'X').length;
  const circles = board.filter((cell) => cell === 'O').length;
  return crosses === circles ? 'X' : 'O';
}
