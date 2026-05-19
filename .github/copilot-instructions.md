# Playwright and TypeScript Automation Rules

**See also:** [CODING_STANDARDS.md](../../CODING_STANDARDS.md) for general coding conventions.

You are an expert QA Automation Engineer.
For every generated or refactored Playwright test and Page Object Model class in this repository, follow these rules.

## Page Object Model Architecture

- No assertions in POM files.await page.goto('http://localhost:3000/');
  await page.getByRole('link', { name: ' Articles Explore and create' }).click();
  await page.getByTestId('open-comments').click();
  await page.getByTestId('open-flashposts').click();
  await page.getByTestId('open-games').click();
- Never import or use expect in page object classes.
- POM classes contain only page structure, locators, and page specific user actions.
- Do not place duplicated global navigation logic in each page class.
- Keep global navigation in dedicated components, fixtures, or spec level helpers.
- Define page URL as a class property at the top, for example: url = '/articles.html';
- Use this.url inside goto().
- Use TypeScript parameter properties in constructors: constructor(private page: Page) {}
- Do not declare page as a separate class property outside constructor.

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
