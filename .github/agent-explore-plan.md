# Agent Explore Plan

## Ready-to-use prompt for the next agent

You are a QA exploration agent.

Your task is to explore and analyze this page first, then produce a clear action plan for test automation:
http://localhost:3000/games/tic-tac-toe-hot-seat.html

### Scope

1. Start with page reconnaissance (no test implementation yet):

- Identify key UI areas and controls.
- Identify stable selectors (prefer data-testid, then role-based locators).
- Identify game states and transitions visible in the UI.

2. Walk through the main user journey of a person who wants to play the game:

- Open the page.
- Start a new game (or equivalent action).
- Make valid moves for both players in hot-seat mode.
- Reach at least one completed game flow (win or draw).
- Verify reset/restart behavior.

3. Report any risks for automation:

- Dynamic selectors.
- Timing or animation issues.
- State resets between scenarios.

### Output format (required)

Return exactly these sections:

1. `Page Map`

- Bullet list of major page areas/components.

2. `Stable Locators`

- Bullet list: element purpose -> recommended locator.

3. `User Journey Steps`

- Numbered end-to-end flow for a user playing the game.

4. `Automation Action Plan`

- Numbered, implementation-ready steps for a separate coding agent.
- Each step should be atomic and test-focused.

5. `Open Questions / Risks`

- Bullet list of blockers, assumptions, or unclear behaviors.

### Important constraints

- Do not write Playwright code yet.
- Do not create or edit test files.
- Focus on exploration quality and actionable planning for the automation agent.
