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
- Do not declare page as a separate class property outside constructor.

```typescript
import { Page } from '@playwright/test';

export class ExamplePage {
  url = '';
  constructor(protected page: Page) {}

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
## Stability and Locators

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

Apply DRY (Don't Repeat Yourself) principle using test.beforeEach() hooks: Extract common setup steps (like navigating to a page or performing a login sequence) into a beforeEach block to avoid code duplication across tests within a describe block.

Variable Scoping Rules: - If a variable (e.g., url, userId, userPassword) is used only within the beforeEach hook, declare it locally inside that hook.

Do not expose variables to the entire describe block if they are not needed by individual tests.

Pragmatic DRY: Do not overengineer abstractions. If data or a variable (like a specific userId) is only repeated in some tests but not all, or if extracting it hurts test isolation and readability, keep it local to the test cases. Prioritize readability over absolute DRY.

## Naming and Readability

- Use camelCase for locator names.
- Use camelCase verbNoun pattern for method names.
- Extract expected values before assertions.
- Keep tests short, isolated, and readable.

## Practical Defaults for This Repository

- Base URL is configured in Playwright config.
- Prefer relative routes in POM goto methods.
- Keep page classes focused on one page only.
- Do not overengineer abstractions.
