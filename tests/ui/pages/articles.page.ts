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

  async isLoaded(): Promise<boolean> {
    return (
      (await this.searchInput.isVisible()) &&
      (await this.searchButton.isVisible())
    );
  }

  async navigateTo(section: string): Promise<void> {
    await this.clickMenuLink(section);
  }

  private async clickMenuLink(label: string): Promise<void> {
    const normalizedLabel = label.toLowerCase();
    const exactMatch =
      normalizedLabel === 'home'
        ? /^(Home|🦎\s*GAD|GAD)$/i
        : new RegExp(`^${label}$`, 'i');
    const flexibleMatch =
      normalizedLabel === 'home' ? /(home|gad)/i : new RegExp(label, 'i');

    const candidates = [
      this.page.getByRole('link', { name: exactMatch }),
      this.page.getByRole('link', { name: flexibleMatch }),
      this.page.locator('a, [role="link"]').filter({ hasText: flexibleMatch }),
    ];

    for (const candidate of candidates) {
      if ((await candidate.count()) > 0) {
        await candidate.first().click();
        return;
      }
    }

    throw new Error(`Menu link not found: ${label}`);
  }
}
