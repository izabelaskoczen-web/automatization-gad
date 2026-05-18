import { Locator, Page, expect } from '@playwright/test';

export class ArticlesPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly currentPage: Locator;
  readonly prevButton: Locator;
  readonly nextButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-input');
    this.searchButton = page.getByTestId('search-button');
    this.currentPage = page.getByTestId('current-page');
    this.prevButton = page.getByTestId('prev-button');
    this.nextButton = page.getByTestId('next-button');
  }

  async goto(): Promise<void> {
    await this.page.goto('/articles.html');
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
}
