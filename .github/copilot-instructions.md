# Playwright and TypeScript Automation Rules

**See also:** [CODING_STANDARDS.md](../CODING_STANDARDS.md) for general coding conventions.

You are an expert QA Automation Engineer.
For every generated or refactored Playwright test and Page Object Model class in this repository, follow these rules.

## Page Object Model Architecture

- No assertions in POM files.
- Never import or use expect in page object classes.
- POM classes contain only page structure, locators, and page specific user actions.
- Do not place duplicated global navigation logic in each page class.
- Keep global navigation in dedicated components, fixtures, or spec level helpers.
- Define page URL as a class property at the top, for example: `url = '/articles.html';`
- Use `this.url` inside `goto()`.
- Use TypeScript parameter properties in constructors: `constructor(private page: Page) {}`
- For base page classes that other pages extend, use `protected` instead of `private`: `constructor(protected page: Page) {}`
- Do not declare page as a separate class property outside constructor.
- Declare all locator properties as `readonly`.
- Every POM method must have an explicit return type (`Promise<void>`, `Promise<string>`, etc.).

```typescript
import { Locator, Page } from '@playwright/test';

export class ExamplePage {
  url = '';

  readonly exampleLocator: Locator;

  constructor(private page: Page) {
    this.exampleLocator = this.page.locator('#example');
  }

  async goto(parameters = ''): Promise<void> {
    await this.page.goto(`${this.url}${parameters}`);
  }

  async getTitle(): Promise<string> {
    await this.page.waitForLoadState();
    return await this.page.title();
  }

  async waitForPageToLoadUrl(): Promise<void> {
    await this.page.waitForURL(this.url);
  }
}
```

## Stability and Locators

- Declare all locators as `readonly` class properties initialized in the constructor.
- Use robust selectors first, especially getByTestId for interactive elements.
- Avoid fragile CSS and text selectors unless there is no stable alternative.
- Before returning data that Playwright does not auto-wait for, call waitForLoadState().
- Typical case: page title retrieval should wait first.

## Test Structure in spec Files

- Do not use loops like for...of or forEach to validate multiple flows in one test.
- Split flows into independent test cases.
- Keep AAA structure with explicit comments:
  - Arrange
  - Act
  - Assert
- Assertions live only in spec files.
- Always tag `test.describe` blocks and individual tests using `{ tag: [...] }` syntax.
- Suite-level tags describe the area (e.g., `@ui`, `@api`, `@games`).
- Test-level tags describe the behavior or category (e.g., `@smoke`, `@game-completion`, `@x-win`).
- Apply DRY (Don't Repeat Yourself) principle using test.beforeEach() hooks: Extract common setup steps (like navigating to a page or performing a login sequence) into a beforeEach block to avoid code duplication across tests within a describe block.
- Variable Scoping Rules: - If a variable (e.g., url, userId, userPassword) is used only within the beforeEach hook, declare it locally inside that hook.
  Do not expose variables to the entire describe block if they are not needed by individual tests.
- Pragmatic DRY: Do not overengineer abstractions. If data or a variable (like a specific userId) is only repeated in some tests but not all, or if extracting it hurts test isolation and readability, keep it local to the test cases. Prioritize readability over absolute DRY.
- Performance Awareness: Keep beforeEach hooks lightweight. Only include actions necessary for every single test case in that block to avoid artificial test slowdowns.

## TypeScript and Code Quality

- Ensure strict TypeScript typing. Never use any for variables, method parameters, or return types.
- Always use async/await properly for Playwright actions and assertions. Never mix promises with raw synchronous logic.

## Naming and Readability

- Use camelCase for locator names.
- Use camelCase verbNoun pattern for method names.
- Extract expected values before assertions.
- Keep tests short, isolated, and readable.

## Project Structure

- Page Object Model files: `tests/ui/pages/`
- UI spec files: `tests/ui/` (grouped by feature in subdirectories, e.g., `tests/ui/games/`, `tests/ui/smoke/`)
- API spec files: `tests/api/`
- API clients: `tests/api/clients/`
- Factories (test data): `tests/api/factories/`
- Test plans and specs documentation: `specs/`

## Practical Defaults for This Repository

- Base URL is configured in Playwright config.
- Prefer relative routes in POM goto methods.
- Keep page classes focused on one page only.
- Do not overengineer abstractions.

## CLI and Explanations

- When suggesting terminal commands to run specific tests, always use the explicit path pattern from the tests/ directory: npx playwright test tests/<filename>.spec.ts.
- When providing code updates or refactoring explanations, gently remind the user to run the tests and commit their changes once the code is working.
