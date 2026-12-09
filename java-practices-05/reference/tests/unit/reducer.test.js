import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, gameReducer } from '../../src/game/reducer.js';
import { evaluateBoard, getTurn } from '../../src/game/rules.js';
import { fromSequence, reachablePositions } from '../helpers/oracle.js';

const action = (state, index, type = 'HUMAN_MOVE') => ({
  type, index, roundId: state.roundId, ply: state.board.filter((cell) => cell !== null).length,
});
const frozen = (state) => Object.freeze({ ...state, board: Object.freeze([...state.board]) });

for (const mode of ['pvp', 'computer']) {
  test(`new ${mode} round is empty with X to move`, () => {
    const state = createInitialState(mode);
    assert.deepEqual(state, { mode, roundId: 0, board: Array(9).fill(null) });
    assert.equal(getTurn(state.board), 'X');
    assert.equal(evaluateBoard(state.board).status, 'playing');
  });
  test(`new game resets a ${mode} round and preserves its mode`, () => {
    let state = createInitialState(mode);
    state = gameReducer(state, action(state, 0));
    const reset = gameReducer(frozen(state), { type: 'NEW_GAME' });
    assert.deepEqual(reset, { mode, roundId: 1, board: Array(9).fill(null) });
    assert.equal(state.board[0], 'X');
  });
}

test('defaults to PvP and rejects unsupported initial modes', () => {
  assert.equal(createInitialState().mode, 'pvp');
  assert.throws(() => createInitialState('network'), TypeError);
});

test('legal move changes one cell immutably and alternates turn', () => {
  const initial = frozen(createInitialState());
  const first = gameReducer(initial, action(initial, 2));
  assert.deepEqual(first.board, [null,null,'X',null,null,null,null,null,null]);
  assert.equal(getTurn(first.board), 'O');
  assert.notEqual(first, initial);
  assert.notEqual(first.board, initial.board);
  assert.deepEqual(initial.board, Array(9).fill(null));
  const second = gameReducer(frozen(first), action(first, 4));
  assert.equal(second.board[4], 'O');
  assert.equal(getTurn(second.board), 'X');
});

test('occupied/out-of-range/malformed moves keep identical state', () => {
  const initial = createInitialState();
  const state = frozen(gameReducer(initial, action(initial, 0)));
  for (const index of [0, -1, 9, 1.5, NaN, Infinity, '2', null, undefined]) {
    assert.equal(gameReducer(state, action(state, index)), state);
  }
  for (const invalid of [null, undefined, {}, { type: 'unknown' }, { type: 'SET_MODE', mode: 'network' }]) {
    assert.equal(gameReducer(state, invalid), state);
  }
});

test('only the appropriate actor may play in each mode', () => {
  const pvp = frozen(createInitialState());
  assert.equal(gameReducer(pvp, action(pvp, 0, 'COMPUTER_MOVE')), pvp);
  const initial = frozen(createInitialState('computer'));
  assert.equal(gameReducer(initial, action(initial, 0, 'COMPUTER_MOVE')), initial);
  const afterX = frozen(gameReducer(initial, action(initial, 0)));
  assert.equal(gameReducer(afterX, action(afterX, 1)), afterX);
  const afterO = gameReducer(afterX, action(afterX, 4, 'COMPUTER_MOVE'));
  assert.deepEqual(afterO.board, ['X',null,null,null,'O',null,null,null,null]);
});

for (const [name, sequence, result] of [
  ['X win', [1,4,2,5,3], 'X'], ['O win', [1,4,2,5,9,6], 'O'],
  ['draw', [1,2,3,5,4,6,8,7,9], null],
]) {
  test(`worked ${name} round locks the terminal board, then restarts`, () => {
    let state = createInitialState();
    for (const cell of sequence) state = gameReducer(frozen(state), action(state, cell - 1));
    assert.deepEqual(state.board, fromSequence(sequence));
    assert.equal(evaluateBoard(state.board).winner, result);
    assert.equal(evaluateBoard(state.board).status, result ? 'won' : 'draw');
    state = frozen(state);
    for (let index = 0; index < 9; index += 1) {
      for (const type of ['HUMAN_MOVE', 'COMPUTER_MOVE']) {
        assert.equal(gameReducer(state, action(state, index, type)), state);
      }
    }
    const reset = gameReducer(state, { type: 'NEW_GAME' });
    assert.deepEqual(reset.board, Array(9).fill(null));
    assert.equal(reset.roundId, 1);
  });
}

test('same mode is a no-op; changing either direction starts an identified fresh round', () => {
  for (const mode of ['pvp', 'computer']) {
    let state = createInitialState(mode);
    state = frozen(gameReducer(state, action(state, 0)));
    assert.equal(gameReducer(state, { type: 'SET_MODE', mode }), state);
    const other = mode === 'pvp' ? 'computer' : 'pvp';
    assert.deepEqual(gameReducer(state, { type: 'SET_MODE', mode: other }), {
      board: Array(9).fill(null), mode: other, roundId: 1,
    });
  }
});

test('stale round response cannot affect reset or switched game even at the same ply', () => {
  let state = createInitialState('computer');
  state = gameReducer(state, action(state, 0));
  const oldReply = action(state, 4, 'COMPUTER_MOVE');
  const reset = gameReducer(state, { type: 'NEW_GAME' });
  const resetAfterX = frozen(gameReducer(reset, action(reset, 2)));
  assert.equal(gameReducer(resetAfterX, oldReply), resetAfterX);
  const switched = gameReducer(state, { type: 'SET_MODE', mode: 'pvp' });
  const back = gameReducer(switched, { type: 'SET_MODE', mode: 'computer' });
  const afterX = frozen(gameReducer(back, action(back, 2)));
  assert.equal(gameReducer(afterX, oldReply), afterX);
});

test('stale ply and duplicate responses cannot act later in the same round', () => {
  let state = createInitialState('computer');
  const staleHuman = action(state, 8);
  state = gameReducer(state, action(state, 0));
  const reply = action(state, 4, 'COMPUTER_MOVE');
  state = gameReducer(state, reply);
  assert.equal(gameReducer(state, reply), state);
  assert.equal(gameReducer(state, staleHuman), state);
  state = gameReducer(state, action(state, 1));
  assert.equal(gameReducer(state, { ...reply, index: 2 }), state);
  for (const token of [{ roundId: -1 }, { ply: 20 }, { roundId: undefined }, { ply: undefined }]) {
    assert.equal(gameReducer(state, { ...action(state, 2, 'COMPUTER_MOVE'), ...token }), state);
  }
});

test('every reachable position permits exactly legal next moves and locks terminals', () => {
  let checked = 0;
  for (const { board, turn, result } of reachablePositions()) {
    for (const mode of ['pvp', 'computer']) {
      const state = frozen({ board, mode, roundId: 7 });
      const actor = mode === 'computer' && turn === 'O' ? 'COMPUTER_MOVE' : 'HUMAN_MOVE';
      for (let i = 0; i < 9; i += 1) {
        const next = gameReducer(state, action(state, i, actor));
        if (result || board[i] !== null) assert.equal(next, state);
        else {
          const expected = [...board]; expected[i] = turn;
          assert.deepEqual(next.board, expected);
          assert.equal(next.roundId, 7);
          assert.equal(next.mode, mode);
          assert.notEqual(next.board, board);
        }
      }
      checked += 1;
    }
  }
  assert.equal(checked, 10956);
});
