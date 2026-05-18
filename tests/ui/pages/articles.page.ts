import { Locator, Page, expect } from '@playwright/test';

export class ArticlesPage {
  url = '/articles.html';

  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly currentPage: Locator;
  readonly prevButton: Locator;
  readonly nextButton: Locator;

  constructor(private page: Page) {
    this.searchInput = page.getByTestId('search-input');
    this.searchButton = page.getByTestId('search-button');
    this.currentPage = page.getByTestId('current-page');
    this.prevButton = page.getByTestId('prev-button');
    this.nextButton = page.getByTestId('next-button');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.searchInput).toBeVisible();
    await expect(this.searchButton).toBeVisible();
    await expect(this.currentPage).toBeVisible();
    await expect(this.prevButton).toBeVisible();
    await expect(this.nextButton).toBeVisible();
  }

  async search(text: string): Promise<void> {
    await this.searchInput.fill(text);
    await this.searchButton.click();
  }

  async isLoaded(): Promise<boolean> {
    return (
      (await this.searchInput.isVisible()) &&
      (await this.searchButton.isVisible())
    );
  }

  async navigateTo(section: string): Promise<void> {
    const label =
      section.toLowerCase() === 'home' ? /^(Home|🦎\s*GAD|GAD)$/i : section;
    await this.page.getByRole('link', { name: label }).first().click();
  }
}
