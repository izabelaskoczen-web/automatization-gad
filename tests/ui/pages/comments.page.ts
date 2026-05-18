import { Page } from '@playwright/test';

export class CommentsPage {
  url = '/comments.html';

  constructor(private page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(this.url);
  }

  async isLoaded(): Promise<boolean> {
    return await this.page.locator('body').isVisible();
  }

  async navigateTo(section: string): Promise<void> {
    const label =
      section.toLowerCase() === 'home' ? /^(Home|🦎\s*GAD|GAD)$/i : section;
    await this.page.getByRole('link', { name: label }).first().click();
  }
}
