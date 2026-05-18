import { Locator, Page } from '@playwright/test';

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
}
