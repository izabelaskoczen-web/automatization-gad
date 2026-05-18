import { Locator, Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async title(): Promise<string> {
    return this.page.title();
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
