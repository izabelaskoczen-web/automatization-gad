# Test Plan - Tic-Tac-Toe Hot Seat Game

**Target Page:** `http://localhost:3000/games/tic-tac-toe-hot-seat.html`

## Overview

This test plan outlines scenarios for validating the Tic-Tac-Toe hot-seat game interface, state transitions, and game mechanics using Playwright MCP.

## Test Scenarios

### 1. Initial Render and Idle State (Implemented)

**Objective:** Verify page loads correctly with all controls visible and game in initial state.

- [x] Navigate to hot-seat page
- [x] Dismiss consent popup if present
- [x] Assert Start New Game button is enabled
- [x] Assert status displays idle placeholder (...)
- [x] Assert board is empty (all 9 cells are empty)
- [x] Assert scoreboard initialized (Player X: 0, Player O: 0)

### 2. Game Start Transition (Implemented)

**Objective:** Verify state changes when starting a new game.

- [x] Click Start New Game button
- [x] Assert Start New Game button becomes disabled
- [x] Assert status changes to "X's turn"
- [x] Assert board remains empty

### 3. Deterministic X-Win Scenario (Implemented)

**Objective:** Execute predefined winning sequence for Player X and verify score increments.

- [x] Start a new game
- [x] Play fixed sequence of cell moves to achieve X victory
- [x] Assert final status shows "Click start to play again"
- [x] Assert Player X score increments by 1
- [x] Assert completed board matches winning pattern

### 4. Deterministic Draw Scenario (Implemented)

**Objective:** Execute sequence resulting in a draw and verify scores remain unchanged.

- [x] Start a new game
- [x] Play fixed sequence of cell moves to achieve draw state
- [x] Assert final status shows "Click start to play again"
- [x] Assert Player X score unchanged
- [x] Assert Player O score unchanged
- [x] Assert final board is completely filled

### 5. Turn Alternation During Active Game

**Objective:** Validate correct turn sequence while game is in progress.

- Start a new game
- After X move, assert status shows "O's turn"
- After O move, assert status shows "X's turn"
- Repeat for 3+ moves to confirm alternation pattern

### 6. Board State Immutability After Game End

**Objective:** Verify board is locked and rejects moves after game completion.

- Complete a game (X-win or draw)
- Attempt to click on an empty cell
- Assert board state remains unchanged
- Assert status still shows "Click start to play again"

### 7. Game Restart After Completion

**Objective:** Verify game resets correctly after completion without losing score history.

- Complete a game
- Click Start New Game
- Assert board clears (all 9 cells empty)
- Assert status resets to "X's turn"
- Assert Player X and Player O scores persist (reflect game history)

### 8. Scoreboard Persistence

**Objective:** Verify cumulative scoring across multiple games.

- Play and complete Game 1 (X wins)
- Play and complete Game 2 (draw)
- Play and complete Game 3 (X wins)
- Assert Player X score equals 2
- Assert Player O score equals 0

### 9. Navigation and Page Structure

**Objective:** Validate page layout and accessible navigation controls.

- Verify header navigation bar present with links to Home, Articles, Comments, Flashposts, Games
- Verify top-right utility area with user dropdown and external links
- Verify footer present with version and external links
- Verify main game area is central focus

### 10. Consent Popup Handling

**Objective:** Verify popup is handled gracefully and does not interfere with gameplay.

- Load page and detect consent popup (if present)
- Accept consent popup
- Verify popup dismisses
- Verify subsequent game controls are clickable without interception

## Test Data

**Board Grid:** 3x3 Tic-Tac-Toe grid (9 cells indexed 0-8)

**Fixed Winning Sequences:**

- Example X-win: Diagonal top-left to bottom-right (cells 0, 4, 8)
- Example draw: Strategic placement preventing either player from winning

## Locators and Stability

| Element         | Preferred Locator                                  | Fallback                                           |
| --------------- | -------------------------------------------------- | -------------------------------------------------- |
| Start Button    | `#start-button`                                    | `getByRole('button', { name: 'Start New Game' })`  |
| Status Display  | `#messageLbl`                                      | `getByRole('status')`                              |
| Board Container | `getByRole('grid', { name: 'Tic Tac Toe board' })` | —                                                  |
| Board Cells     | `getByRole('gridcell')` by index                   | `getByRole('gridcell', { name: 'Empty cell...' })` |
| Consent Popup   | `.cookies-infobar`                                 | `#cookies-infobar-accept`                          |

## Known Limitations & Assumptions

- Cell `aria-label` values remain "Empty cell..." even after X/O placement; use index-based selection instead
- Win and draw states share identical status text; distinguish results via score delta and board pattern
- Cells remain focusable after game end but clicks are ignored; assert state immutability rather than disabled state
- Consent popup visibility depends on browser cache; handle conditionally in setup
- No dedicated `data-testid` for core game controls; rely on role, id, and text selectors

## Synchronization Strategy

- Prefer web-first assertions on status text and board cell text
- Avoid hard waits; validate state after each action
- Use `page.waitForLoadState()` before reading initial page title/data
