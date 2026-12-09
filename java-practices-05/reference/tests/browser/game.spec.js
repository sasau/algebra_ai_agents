import { test, expect } from '@playwright/test';

// These are one-based, hand-checkable legal rounds from acceptance.md or the
// specified deterministic policy. Browser checks never seed application state.
const pvpRounds = [
  { name: 'X wins', moves: [1,4,2,5,3], winner: 'X', winning: [1,2,3] },
  { name: 'O wins', moves: [1,4,2,5,9,6], winner: 'O', winning: [4,5,6] },
  { name: 'draw', moves: [1,2,3,5,4,6,8,7,9], winner: null, winning: [] },
];
const computerRounds = [
  { name: 'human X wins', moves: [1,5,8,3,7,4,9], winner: 'X', winning: [7,8,9] },
  { name: 'computer O wins', moves: [1,5,2,3,4,7], winner: 'O', winning: [3,5,7] },
  { name: 'draw', moves: [1,5,2,3,7,4,6,9,8], winner: null, winning: [] },
];
const cell = (page, number) => page.getByTestId(`cell-${number - 1}`);
const boardMarks = (page) => page.locator('[data-testid^="cell-"]').evaluateAll(
  (buttons) => buttons.map((button) => button.getAttribute('data-mark')),
);

async function expectBoard(page, marks) {
  await expect.poll(() => boardMarks(page)).toEqual(marks);
  for (let i = 0; i < 9; i += 1) {
    await expect(cell(page, i + 1)).toHaveAccessibleName(new RegExp(
      `^Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}, ${marks[i] ?? 'empty'}(?:, winning cell)?$`,
    ));
  }
}
async function expectEmpty(page, mode = 'Player vs player') {
  await expectBoard(page, Array(9).fill(null));
  await expect(page.getByRole('button', { name: mode, exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('status')).toContainText('X’s turn');
}
async function finishRound(page, round, computer = false) {
  const expected = Array(9).fill(null);
  for (const [ply, number] of round.moves.entries()) {
    const mark = ply % 2 === 0 ? 'X' : 'O';
    if (computer && mark === 'O') {
      await expect(page.getByRole('status')).toContainText('Computer’s turn');
      await page.clock.runFor(350);
    } else {
      await cell(page, number).click();
    }
    expected[number - 1] = mark;
    await expectBoard(page, expected);
  }
  await expect(page.getByRole('status')).toContainText(round.winner ? `${round.winner} wins!` : 'It’s a draw!');
  const winning = await page.locator('[data-winning="true"]').evaluateAll(
    (buttons) => buttons.map((button) => Number(button.dataset.testid.split('-')[1]) + 1),
  );
  expect(winning).toEqual(round.winning);
  // Winning cells also have a shape/underline, not only a different color.
  for (const number of round.winning) await expect(cell(page, number).locator('.cell__winning-line')).toBeVisible();
  for (let number = 1; number <= 9; number += 1) await expect(cell(page, number)).toHaveAttribute('aria-disabled', 'true');
  await cell(page, expected.findIndex((mark) => mark === null) + 1 || 1).click({ force: true });
  await page.clock.runFor(1_000);
  await expectBoard(page, expected);
  return expected;
}

// Exercise the real UI and fail on application exceptions, missing assets, or
// unexpected remote services. A local Vite websocket is expected in dev mode.
test.beforeEach(async ({ page, baseURL }) => {
  const failures = [];
  page.on('pageerror', (error) => failures.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') failures.push(`console: ${message.text()}`);
  });
  page.on('requestfailed', (request) => failures.push(`request failed: ${request.url()}`));
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(`HTTP ${response.status()}: ${response.url()}`);
  });
  page.on('request', (request) => {
    if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== new URL(baseURL).origin) {
      failures.push(`unexpected remote service: ${request.url()}`);
    }
  });
  page.__applicationFailures = failures;
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test.afterEach(async ({ page }) => {
  expect(page.__applicationFailures).toEqual([]);
});

test('first load exposes both modes, nine labelled cells and live X status', async ({ page }) => {
  await expectEmpty(page);
  await expect(page.getByRole('button', { name: 'Player vs computer', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('group', { name: 'Tic-tac-toe board' }).getByRole('button')).toHaveCount(9);
  await expect(page.getByRole('status')).toHaveAttribute('aria-live', 'polite');
  await expect(page.getByRole('button', { name: 'New game', exact: true })).toBeVisible();
});

for (const round of pvpRounds) {
  test(`PvP complete round: ${round.name}, terminal lock and new game`, async ({ page }) => {
    await finishRound(page, round);
    await page.getByRole('button', { name: 'New game', exact: true }).click();
    await expectEmpty(page);
  });
}

test('occupied cell ignores repeat clicks without skipping the other player', async ({ page }) => {
  await cell(page, 1).click();
  await cell(page, 1).click({ force: true });
  await expectBoard(page, ['X',null,null,null,null,null,null,null,null]);
  await expect(page.getByRole('status')).toContainText('O’s turn');
  await cell(page, 2).click();
  await expectBoard(page, ['X','O',null,null,null,null,null,null,null]);
  await expect(page.getByRole('status')).toContainText('X’s turn');
});

for (const round of computerRounds) {
  test(`computer mode complete natural round: ${round.name}, terminal lock and restart`, async ({ page }) => {
    await page.getByRole('button', { name: 'Player vs computer', exact: true }).click();
    await finishRound(page, round, true);
    await page.getByRole('button', { name: 'New game', exact: true }).click();
    await expectEmpty(page, 'Player vs computer');
    await page.clock.runFor(1_000);
    await expectEmpty(page, 'Player vs computer');
  });
}

test('computer takes center exactly once; rapid human input cannot play O or add X', async ({ page }) => {
  await page.getByRole('button', { name: 'Player vs computer', exact: true }).click();
  await cell(page, 1).click();
  await expect(page.getByRole('status')).toContainText('Computer’s turn');
  await cell(page, 2).click({ force: true });
  await cell(page, 3).click({ force: true });
  await cell(page, 1).click({ force: true });
  await expectBoard(page, ['X',null,null,null,null,null,null,null,null]);
  await page.clock.runFor(349);
  await expectBoard(page, ['X',null,null,null,null,null,null,null,null]);
  await page.clock.runFor(1);
  await expectBoard(page, ['X',null,null,null,'O',null,null,null,null]);
  await page.clock.runFor(1_000);
  await expectBoard(page, ['X',null,null,null,'O',null,null,null,null]);
  await expect(page.getByRole('status')).toContainText('X’s turn');
});

test('reset before computer timeout cancels the old response', async ({ page }) => {
  await page.getByRole('button', { name: 'Player vs computer', exact: true }).click();
  await cell(page, 1).click();
  await page.clock.runFor(349);
  await expect(page.getByRole('status')).toContainText('Computer’s turn');
  await page.getByRole('button', { name: 'New game', exact: true }).click();
  await expectEmpty(page, 'Player vs computer');
  await page.clock.runFor(1_000);
  await expectEmpty(page, 'Player vs computer');
});

test('old pending O cannot leak into a new round already at the same move count', async ({ page }) => {
  await page.getByRole('button', { name: 'Player vs computer', exact: true }).click();
  await cell(page, 1).click();
  await page.clock.runFor(200);
  await page.getByRole('button', { name: 'New game', exact: true }).click();
  await cell(page, 5).click();
  await page.clock.runFor(150);
  await expectBoard(page, [null,null,null,null,'X',null,null,null,null]);
  await page.clock.runFor(200);
  await expectBoard(page, ['O',null,null,null,'X',null,null,null,null]);
  await page.clock.runFor(1_000);
  await expectBoard(page, ['O',null,null,null,'X',null,null,null,null]);
});

test('switching either direction clears the round and cancels pending computer work', async ({ page }) => {
  await cell(page, 1).click();
  await cell(page, 2).click();
  await page.getByRole('button', { name: 'Player vs computer', exact: true }).click();
  await expectEmpty(page, 'Player vs computer');
  await cell(page, 1).click();
  await page.clock.runFor(349);
  await page.getByRole('button', { name: 'Player vs player', exact: true }).click();
  await expectEmpty(page);
  await page.clock.runFor(1_000);
  await expectEmpty(page);
  await cell(page, 9).click();
  await cell(page, 8).click();
  await expectBoard(page, [null,null,null,null,null,null,null,'O','X']);
});

test('selecting active mode preserves the round and pending computer response', async ({ page }) => {
  await cell(page, 1).click();
  await page.getByRole('button', { name: 'Player vs player', exact: true }).click();
  await expectBoard(page, ['X',null,null,null,null,null,null,null,null]);
  await page.getByRole('button', { name: 'Player vs computer', exact: true }).click();
  await cell(page, 1).click();
  await page.getByRole('button', { name: 'Player vs computer', exact: true }).click();
  await page.clock.runFor(350);
  await expectBoard(page, ['X',null,null,null,'O',null,null,null,null]);
});

test('keyboard selects mode, places a mark, preserves focus and restarts', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Tic-tac-toe home' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Player vs player', exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Player vs computer', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expectEmpty(page, 'Player vs computer');
  await page.keyboard.press('Tab');
  await expect(cell(page, 1)).toBeFocused();
  const focus = await cell(page, 1).evaluate((button) => ({
    style: getComputedStyle(button).outlineStyle,
    width: Number.parseFloat(getComputedStyle(button).outlineWidth),
  }));
  expect(focus.style).not.toBe('none');
  expect(focus.width).toBeGreaterThanOrEqual(2);
  await page.keyboard.press('Enter');
  await expect(cell(page, 1)).toBeFocused();
  await expect(cell(page, 1)).toHaveAccessibleName('Row 1, column 1, X');
  await page.clock.runFor(350);
  await expect(cell(page, 1)).toBeFocused();
  await expect(page.getByRole('status')).toContainText('X’s turn');
  for (let i = 0; i < 9; i += 1) await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'New game', exact: true })).toBeFocused();
  await page.keyboard.press('Space');
  await expectEmpty(page, 'Player vs computer');
  await expect(page.getByRole('button', { name: 'New game', exact: true })).toBeFocused();
});

test('all controls fit the configured mobile or desktop width without horizontal scrolling', async ({ page }) => {
  const metrics = await page.evaluate(() => ({
    width: innerWidth,
    scroll: document.documentElement.scrollWidth,
    controls: [...document.querySelectorAll('button')].map((button) => {
      const rect = button.getBoundingClientRect();
      return { left: rect.left, right: rect.right, width: rect.width, height: rect.height };
    }),
  }));
  expect(metrics.scroll).toBeLessThanOrEqual(metrics.width);
  for (const control of metrics.controls) {
    expect(control.left).toBeGreaterThanOrEqual(0);
    expect(control.right).toBeLessThanOrEqual(metrics.width);
    expect(control.width).toBeGreaterThanOrEqual(43);
    expect(control.height).toBeGreaterThanOrEqual(43);
  }
});

test('reduced motion disables the thinking animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Player vs computer', exact: true }).click();
  await cell(page, 1).click();
  const animation = await page.locator('.game-status__icon').evaluate((element) => getComputedStyle(element).animationName);
  expect(animation).toBe('none');
});
