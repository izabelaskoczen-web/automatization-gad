import { TicTacToeHotSeatPage } from '../pages/tic-tac-toe.page';
import { expect, test } from '@playwright/test';

test.describe(
  'Tic-Tac-Toe Hot Seat Game',
  { tag: ['@ui', '@games', '@tic-tac-toe'] },
  () => {
    let tttPage: TicTacToeHotSeatPage;

    test.beforeEach(async ({ page }) => {
      tttPage = new TicTacToeHotSeatPage(page);
      await tttPage.goto();
    });

    test(
      'Initial Render and Idle State',
      { tag: ['@smoke', '@initial-state'] },
      async () => {
        // Arrange (setup is handled in beforeEach)
        // Act
        await tttPage.dismissConsentIfPresent();

        // Assert
        await expect(tttPage.startButton).toBeEnabled();
        await expect(tttPage.statusMessage).toHaveText('...');

        // Assert board is empty
        const cellCount = await tttPage.cells.count();
        expect(cellCount).toBe(9);
        for (let i = 0; i < cellCount; i++) {
          await expect(tttPage.cells.nth(i)).toBeEmpty();
        }

        // Assert scoreboard initialized
        await expect(tttPage.playerXScore).toHaveText('0');
        await expect(tttPage.playerOScore).toHaveText('0');
      },
    );
  },
);
