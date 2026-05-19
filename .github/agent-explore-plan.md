# Agent Explore Plan

Target page explored:
http://localhost:3000/games/tic-tac-toe-hot-seat.html

## Page Map

- Header game navigation bar with links/buttons to Home, Articles, Comments, Flashposts, and Games list.
- Top-right utility area with user dropdown trigger and external/backoffice links.
- Optional alert/cookie consent popup (role=alert, Accept/Reject controls) that can interfere with clicks if not dismissed.
- Main game area with:
  - Start New Game button.
  - Live status label for turn/game instructions.
  - 3x3 Tic Tac Toe board (role=grid) with 9 interactive cells (role=gridcell).
  - Scoreboard text for Player X and Player O.
  - Return navigation controls to Tic Tac Toe Collection and Games.
- Footer with version and external links.

## Stable Locators

- Start game action -> #start-button (preferred), fallback getByRole('button', { name: 'Start New Game' }).
- Turn/result status -> #messageLbl (preferred), fallback getByRole('status').
- Board container -> getByRole('grid', { name: 'Tic Tac Toe board' }).
- Board cells -> getByRole('gridcell').nth(index) preferred over aria-label text.
- Specific cell targeting when needed -> getByRole('gridcell', { name: 'Empty cell, row R, column C' }) with caution.
- Scoreboard verification -> text match in main area: Player X: N and Player O: N.
- Cookie/consent popup -> [data-testid='alert-popup'] and visible Accept control.
- Global nav controls (if needed in setup/teardown) -> data-testid values:
  - open-articles
  - open-comments
  - open-flashposts
  - open-games

## User Journey Steps

1. Open the hot-seat page URL and wait for main game area to be visible.
2. If consent popup is visible, accept it to avoid click interception.
3. Verify initial ready state before game starts:
   - Start New Game is enabled.
   - Status shows placeholder/idle value (observed: ...).
   - Board is empty.
4. Click Start New Game.
5. Verify active game state:
   - Start New Game becomes disabled.
   - Status becomes X's turn.
6. Play alternating valid moves for X and O by clicking empty cells.
7. Complete one full game (win or draw).
8. Verify completed state:
   - Status changes to Click start to play again.
   - Start New Game becomes enabled again.
   - Further clicks on board do not alter board state.
9. Click Start New Game to restart.
10. Verify restart behavior:
    - Board clears.
    - Status resets to X's turn.
    - Scoreboard persists previous totals.

## Automation Action Plan

1. Build a focused POM for this page exposing methods for goto, start game, click cell by index, read status, read board values, and read scores.
2. Add a guard/helper in tests to close consent popup only when present.
3. Create a test for initial render and idle state (controls visible, board empty, scores initialized).
4. Create a test for game start transition (start button enabled to disabled, status transition to X's turn).
5. Create a deterministic X-win test flow using fixed cell indices and assert Player X score increments by 1.
6. Create a deterministic draw test flow using fixed cell indices and assert scores do not change.
7. Create a completed-game lock test: attempt extra cell click after completion and assert board values unchanged.
8. Create a restart test: after completed game, click Start New Game and assert board reset + status reset + score persistence.
9. Add assertions for turn alternation during in-progress game (X's turn/O's turn sequence).
10. Add lightweight synchronization strategy:
    - Prefer web-first assertions on status text and board cell text.
    - Avoid hard waits; assert state changes after each move.

## Open Questions / Risks

- Cell aria-labels remain Empty cell... even after X/O are placed, so name-based cell locators are semantically stale after moves.
- Win and draw share the same final status text (observed: Click start to play again), so result type is not directly exposed in status.
- Recommended result detection strategy is score delta plus final board pattern, not status text alone.
- Board cells remain focusable/clickable after game end, but clicks are ignored; test should assert state immutability instead of disabled attributes.
- Consent popup may appear depending on prior browser state and can block interactions if not handled.
- No dedicated data-testid found for core game controls (start/status/board/cells), increasing reliance on role/id/text selectors.
