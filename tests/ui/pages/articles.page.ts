import { expect, Locator, Page } from '@playwright/test';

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

  async goto() {
    await this.page.goto('/articles.html');
  }

  async expectLoaded() {
    await expect(this.searchInput).toBeVisible();
    await expect(this.searchButton).toBeVisible();
    await expect(this.currentPage).toBeVisible();
    await expect(this.prevButton).toBeVisible();
    await expect(this.nextButton).toBeVisible();
  }

  async search(text: string) {
    await this.searchInput.fill(text);
    await this.searchButton.click();
  }
}