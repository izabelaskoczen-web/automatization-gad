import { Page } from '@playwright/test';

export class HomePage {
  url = '/';

  constructor(private page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(this.url);
  }

  async title(): Promise<string> {
    await this.page.waitForLoadState();
    return this.page.title();
  }

  async navigateTo(section: string): Promise<void> {
    const label =
      section.toLowerCase() === 'home' ? /^(Home|🦎\s*GAD|GAD)$/i : section;
    await this.page.getByRole('link', { name: label }).first().click();
  }
}
