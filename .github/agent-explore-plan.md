# Agent Explore Plan

Target explored: http://localhost:3000/games/tic-tac-toe-hot-seat.html

## Page Map

- Global top navigation/header with links to Home, Articles, Comments, Flashposts, Game List.
- Utility/header area with user dropdown and alert popup control.
- Main game area containing:
- Start New Game button.
- Live game status text.
- 3x3 board exposed as a grid with 9 gridcells.
- Scoreboard area with Player X and Player O points.
- Return links/buttons to Tic Tac Toe Collection and Games page.
- Footer with version and external links.

## Stable Locators

- Start game action -> getByRole('button', { name: 'Start New Game' }).
- Board container -> getByRole('grid', { name: 'Tic Tac Toe board' }).
- Individual board cells -> getByRole('gridcell', { name: /row X, column Y/i }).
- Status message -> getByRole('status').
- Home link -> getByRole('link', { name: /GAD/i }).
- Navigation links -> getByRole('link', { name: 'Go to Articles' | 'Go to Comments' | 'Go to Flashposts' | 'Go to Game List' }).
- Return link/button -> getByRole('link', { name: 'Return to Tic Tac Toe Collection' }) and getByRole('link', { name: 'Return to Games' }).
- Available data-testid values on this page (header/navigation scope):
- open-articles
- open-comments
- open-flashposts
- open-games
- user-dropdown
- btn-dropdown
- alert-popup

## User Journey Steps

1. Open the Tic Tac Toe Hot Seat page and verify page title and main game UI are visible.
2. Click Start New Game.
3. Confirm game enters active state:

- Start button becomes disabled.
- Status changes to X's turn.

4. Make alternating valid moves for X and O by clicking empty cells.
5. Complete a winning scenario (verified during exploration):

- X: row1 col1
- O: row2 col1
- X: row1 col2
- O: row2 col2
- X: row1 col3

6. Verify completed-game state:

- Status changes to Click start to play again.
- Start button becomes enabled.
- Score updates (observed: Player X incremented to 1).

7. Click Start New Game again and verify board reset:

- All 9 cells are empty.
- Status returns to X's turn.
- Start button disabled during active game.

8. Complete a draw scenario (verified during exploration):

- X: r1c1, O: r1c2, X: r1c3, O: r2c2, X: r2c1, O: r3c1, X: r3c2, O: r2c3, X: r3c3.

9. Verify completed-game state after draw:

- Status changes to Click start to play again.
- No winner-specific message observed.

10. Click Start New Game once more and verify board reset works after draw as well.

## Automation Action Plan

1. Create a dedicated spec for the Tic Tac Toe Hot Seat smoke/regression flow.
2. Add a page object for this screen only (URL, start button, board/gridcells, status, score labels).
3. Implement test case: start game and verify initial active state (disabled start button + X turn + empty board).
4. Implement test case: complete deterministic X win and verify end state + scoreboard increment.
5. Implement test case: restart after win and verify board and status reset.
6. Implement test case: complete deterministic draw and verify end state.
7. Implement test case: restart after draw and verify board reset again.
8. Add stable helper methods in POM for clicking a cell by coordinates and reading status text.
9. Keep assertions only in spec files; no expect usage inside page object.
10. Ensure each scenario is independent (no loops with multiple flows in one test).

## Open Questions / Risks

- Draw state currently appears to reuse generic status text (Click start to play again) without explicit draw message; assertion strategy should avoid assuming a dedicated draw label.
- Global cookie/consent banner may appear and could intercept clicks depending on environment; test setup should handle/close it when necessary.
- Score persistence between rounds is expected behavior (observed for winner flow); tests should define whether score reset is ever expected on this page.
- Accessibility labels for gridcells are strong and stable now, but if labels change, coordinate-based locator strategy will need adjustment.
