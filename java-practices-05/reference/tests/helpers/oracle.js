// Independent bit-mask oracle. Do not import application game functions here.
const masks = [0b000000111, 0b000111000, 0b111000000, 0b001001001,
  0b010010010, 0b100100100, 0b100010001, 0b001010100];

export function outcome(board) {
  for (const mark of ['X', 'O']) {
    const bits = board.reduce((mask, cell, i) => cell === mark ? mask | (1 << i) : mask, 0);
    if (masks.some((mask) => (bits & mask) === mask)) return mark;
  }
  return board.includes(null) ? null : 'draw';
}

export function fromSequence(cells) {
  const board = Array(9).fill(null);
  cells.forEach((cell, i) => {
    if (outcome(board) || board[cell - 1] !== null || cell < 1 || cell > 9) {
      throw new Error(`Illegal fixture at move ${i + 1}: ${cells}`);
    }
    board[cell - 1] = i % 2 === 0 ? 'X' : 'O';
  });
  return board;
}

export function reachablePositions() {
  const positions = new Map();
  function visit(board, turn) {
    const key = board.map((cell) => cell ?? '-').join('');
    if (positions.has(key)) return;
    positions.set(key, { board, turn, result: outcome(board) });
    if (outcome(board)) return;
    board.forEach((cell, index) => {
      if (cell !== null) return;
      const next = [...board];
      next[index] = turn;
      visit(next, turn === 'X' ? 'O' : 'X');
    });
  }
  visit(Array(9).fill(null), 'X');
  return [...positions.values()];
}
