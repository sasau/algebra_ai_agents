import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseComputerMove } from '../../src/game/computer.js';
import { fromSequence, outcome, reachablePositions } from '../helpers/oracle.js';

const fixtures = [
  ['wins before blocking', [1,4,2,5,9], 6],
  ['blocks immediate X win', [1,5,2], 3],
  ['takes center', [1], 5],
  ['takes first corner when center occupied', [5], 1],
  ['breaks immediate-win tie by smallest cell', [1,2,3,4,7,5,9], 6],
  ['breaks blocking tie by smallest cell', [1,2,3,4,5], 7],
  ['takes next available corner', [1,2,3,5,4,7,8], 9],
  ['uses first available edge', [1,2,3,7,5,9,8], 4],
];
for (const [name, sequence, expectedCell] of fixtures) {
  test(`reachable O-turn policy: ${name}`, () => {
    const board = fromSequence(sequence);
    const copy = [...board];
    Object.freeze(board);
    assert.equal(outcome(board), null);
    assert.equal(sequence.length % 2, 1);
    assert.equal(chooseComputerMove(board), expectedCell - 1);
    assert.equal(chooseComputerMove(board), expectedCell - 1);
    assert.deepEqual(board, copy);
  });
}

for (const [name, sequence] of [
  ['X win', [1,4,2,5,3]], ['O win', [1,4,2,5,9,6]],
  ['draw', [1,2,3,5,4,6,8,7,9]],
]) {
  test(`no computer move after ${name}`, () => {
    assert.equal(chooseComputerMove(Object.freeze(fromSequence(sequence))), null);
  });
}

test('every reachable O turn selects an empty cell without mutation and takes available wins/blocks', () => {
  let checked = 0;
  for (const { board, turn, result } of reachablePositions()) {
    if (turn !== 'O' || result) continue;
    const before = [...board];
    const chosen = chooseComputerMove(Object.freeze(board));
    assert.ok(Number.isInteger(chosen) && chosen >= 0 && chosen < 9);
    assert.equal(board[chosen], null);
    assert.deepEqual(board, before);
    // Property check based on independent terminal detection, not a copy of the policy.
    const winning = (mark) => board.flatMap((cell, i) => {
      if (cell !== null) return [];
      const next = [...board]; next[i] = mark;
      return outcome(next) === mark ? [i] : [];
    });
    const ownWins = winning('O');
    const threats = winning('X');
    if (ownWins.length) assert.equal(chosen, Math.min(...ownWins));
    else if (threats.length) assert.equal(chosen, Math.min(...threats));
    checked += 1;
  }
  assert.equal(checked, 2097);
});
