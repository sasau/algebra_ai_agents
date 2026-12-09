import { evaluateBoard } from './rules.js';

export const COMPUTER_DELAY_MS = 350;

const POSITION_PREFERENCE = [4, 0, 2, 6, 8, 1, 3, 5, 7];

export function chooseComputerMove(board) {
  if (evaluateBoard(board).status !== 'playing') return null;

  // Scan ascending indices for deterministic ties. Win before blocking.
  for (const mark of ['O', 'X']) {
    for (let index = 0; index < board.length; index += 1) {
      if (board[index] !== null) continue;
      const candidate = [...board];
      candidate[index] = mark;
      if (evaluateBoard(candidate).winner === mark) return index;
    }
  }

  return POSITION_PREFERENCE.find((index) => board[index] === null) ?? null;
}
