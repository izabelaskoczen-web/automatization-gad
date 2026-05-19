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

    test(
      'Game Start Transition',
      { tag: ['@smoke', '@game-start'] },
      async () => {
        // Arrange (setup is handled in beforeEach)
        // Act
        await tttPage.dismissConsentIfPresent();
        await tttPage.clickStartNewGame();

        // Assert
        await expect(tttPage.startButton).toBeDisabled();
        await expect(tttPage.statusMessage).toHaveText("X's turn");

        // Assert board remains empty
        const cellCount = await tttPage.cells.count();
        expect(cellCount).toBe(9);
        for (let i = 0; i < cellCount; i++) {
          await expect(tttPage.cells.nth(i)).toBeEmpty();
        }
      },
    );

    test(
      'Deterministic X-Win Scenario',
      { tag: ['@smoke', '@x-win', '@game-completion'] },
      async () => {
        // Arrange
        const initialXScore = await tttPage.playerXScore.textContent();
        const expectedXScore = (parseInt(initialXScore || '0') + 1).toString();

        // Act
        await tttPage.dismissConsentIfPresent();
        await tttPage.clickStartNewGame();

        // Play sequence: X at 0, O at 1, X at 4, O at 3, X at 8 (X wins diagonal)
        await tttPage.clickCell(0); // X
        await tttPage.clickCell(1); // O
        await tttPage.clickCell(4); // X
        await tttPage.clickCell(3); // O
        await tttPage.clickCell(8); // X wins

        // Assert
        await expect(tttPage.statusMessage).toHaveText(
          'Click start to play again',
        );
        await expect(tttPage.playerXScore).toHaveText(expectedXScore);
        await expect(tttPage.startButton).toBeEnabled();

        // Assert completed board matches winning pattern
        await expect(tttPage.cells.nth(0)).toHaveText('X');
        await expect(tttPage.cells.nth(4)).toHaveText('X');
        await expect(tttPage.cells.nth(8)).toHaveText('X');

        // Assert other cells have expected values
        await expect(tttPage.cells.nth(1)).toHaveText('O');
        await expect(tttPage.cells.nth(3)).toHaveText('O');
      },
    );

    test(
      'Deterministic Draw Scenario',
      { tag: ['@smoke', '@draw', '@game-completion'] },
      async () => {
        // Arrange
        const initialXScore = await tttPage.playerXScore.textContent();
        const initialOScore = await tttPage.playerOScore.textContent();
        const expectedXScore = initialXScore || '0';
        const expectedOScore = initialOScore || '0';

        // Act
        await tttPage.dismissConsentIfPresent();
        await tttPage.clickStartNewGame();

        // Play sequence resulting in draw: X at 0, O at 1, X at 3, O at 4, X at 2, O at 5, X at 8, O at 6, X at 7
        await tttPage.clickCell(0); // X
        await tttPage.clickCell(1); // O
        await tttPage.clickCell(3); // X
        await tttPage.clickCell(4); // O
        await tttPage.clickCell(2); // X
        await tttPage.clickCell(5); // O
        await tttPage.clickCell(8); // X
        await tttPage.clickCell(6); // O
        await tttPage.clickCell(7); // X - draw

        // Assert
        await expect(tttPage.statusMessage).toHaveText(
          'Click start to play again',
        );
        await expect(tttPage.playerXScore).toHaveText(expectedXScore);
        await expect(tttPage.playerOScore).toHaveText(expectedOScore);
        await expect(tttPage.startButton).toBeEnabled();

        // Assert final board is completely filled
        await expect(tttPage.cells.nth(0)).toHaveText('X');
        await expect(tttPage.cells.nth(1)).toHaveText('O');
        await expect(tttPage.cells.nth(2)).toHaveText('X');
        await expect(tttPage.cells.nth(3)).toHaveText('X');
        await expect(tttPage.cells.nth(4)).toHaveText('O');
        await expect(tttPage.cells.nth(5)).toHaveText('O');
        await expect(tttPage.cells.nth(6)).toHaveText('O');
        await expect(tttPage.cells.nth(7)).toHaveText('X');
        await expect(tttPage.cells.nth(8)).toHaveText('X');
      },
    );
  },
);
