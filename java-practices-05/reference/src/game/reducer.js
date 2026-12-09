import { evaluateBoard, getTurn } from './rules.js';

const isMode = (mode) => mode === 'pvp' || mode === 'computer';

export function createInitialState(mode = 'pvp') {
  if (!isMode(mode)) throw new TypeError('Mode must be pvp or computer.');
  return { board: Array(9).fill(null), mode, roundId: 0 };
}

export function gameReducer(state, action) {
  if (!action || typeof action !== 'object') return state;

  if (action.type === 'NEW_GAME') {
    return { ...createInitialState(state.mode), roundId: state.roundId + 1 };
  }

  if (action.type === 'SET_MODE') {
    if (!isMode(action.mode) || action.mode === state.mode) return state;
    return { ...createInitialState(action.mode), roundId: state.roundId + 1 };
  }

  if (action.type !== 'HUMAN_MOVE' && action.type !== 'COMPUTER_MOVE') return state;

  const { index, roundId, ply } = action;
  const currentPly = state.board.filter((cell) => cell !== null).length;

  // Round identity rejects old timers; ply rejects duplicate or stale events
  // within the same round, even when an actor's turn comes around again.
  if (roundId !== state.roundId || ply !== currentPly) return state;
  if (!Number.isInteger(index) || index < 0 || index > 8) return state;
  if (state.board[index] !== null || evaluateBoard(state.board).status !== 'playing') return state;

  const turn = getTurn(state.board);
  const computerTurn = state.mode === 'computer' && turn === 'O';
  if ((action.type === 'COMPUTER_MOVE') !== computerTurn) return state;

  const board = [...state.board];
  board[index] = turn;
  return { ...state, board };
}
