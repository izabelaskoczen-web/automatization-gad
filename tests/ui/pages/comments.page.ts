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
}
