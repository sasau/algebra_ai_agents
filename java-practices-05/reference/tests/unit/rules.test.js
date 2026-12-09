import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateBoard, getTurn } from '../../src/game/rules.js';
import { fromSequence, reachablePositions } from '../helpers/oracle.js';

// Deliberately isolated line-detection fixtures, not whole-game turn fixtures.
const lines = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
for (const mark of ['X', 'O']) {
  for (const [number, line] of lines.entries()) {
    test(`isolated line detection: ${mark} on winning line ${number + 1}`, () => {
      const board = Object.freeze(Array.from({ length: 9 }, (_, i) => line.includes(i) ? mark : null));
      assert.deepEqual(evaluateBoard(board), { status: 'won', winner: mark, winningCells: line });
    });
  }
}

test('empty and unfinished boards have no outcome; turn follows legal mark count', () => {
  for (const [sequence, turn] of [[[], 'X'], [[1], 'O'], [[1,5], 'X']]) {
    const board = Object.freeze(fromSequence(sequence));
    assert.deepEqual(evaluateBoard(board), { status: 'playing', winner: null, winningCells: [] });
    assert.equal(getTurn(board), turn);
  }
});

test('ninth move win is a win before it can be called a draw', () => {
  const board = Object.freeze(fromSequence([1,2,5,3,4,6,8,7,9]));
  assert.equal(evaluateBoard(board).status, 'won');
  assert.equal(evaluateBoard(board).winner, 'X');
  assert.deepEqual(evaluateBoard(board).winningCells, [0,4,8]);
});

test('worked full board without a winning line is a draw', () => {
  assert.deepEqual(evaluateBoard(fromSequence([1,2,3,5,4,6,8,7,9])), {
    status: 'draw', winner: null, winningCells: [],
  });
});

test('malformed board shapes and symbols are rejected clearly', () => {
  for (const board of [null, [], Array(8).fill(null), Array(10).fill(null), Array(9).fill('Z')]) {
    assert.throws(() => evaluateBoard(board), TypeError);
    assert.throws(() => getTurn(board), TypeError);
  }
});

test('all 5,478 reachable positions agree with an independent bit-mask outcome oracle', () => {
  const positions = reachablePositions();
  assert.equal(positions.length, 5478);
  for (const { board, turn, result } of positions) {
    const frozen = Object.freeze(board);
    const actual = evaluateBoard(frozen);
    assert.equal(actual.status, result === null ? 'playing' : result === 'draw' ? 'draw' : 'won');
    assert.equal(actual.winner, ['X', 'O'].includes(result) ? result : null);
    if (actual.status === 'won') {
      assert.equal(actual.winningCells.length, 3);
      assert.ok(lines.some((line) => line.every((cell, i) => cell === actual.winningCells[i])));
      assert.ok(actual.winningCells.every((i) => board[i] === result));
    } else {
      assert.deepEqual(actual.winningCells, []);
      if (!result) assert.equal(getTurn(frozen), turn);
    }
  }
});
