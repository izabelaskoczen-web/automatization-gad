import { ArticlesPage } from './pages/articles.page';
import { expect, test } from '@playwright/test';

test.describe('Articles UI', () => {
  test('should open articles page with core controls visible', async ({
    page,
  }) => {
    // Arrange
    const articlesPage = new ArticlesPage(page);

    // Act
    await articlesPage.goto();

    // Assert
    await articlesPage.expectLoaded();
    await expect(page).toHaveTitle(/Articles/);
  });

  test('should allow entering a search phrase', async ({ page }) => {
    // Arrange
    const articlesPage = new ArticlesPage(page);
    const phrase = 'testing';

    // Act
    await articlesPage.goto();
    await articlesPage.search(phrase);

    // Assert
    await expect(articlesPage.searchInput).toHaveValue(phrase);
  });
});
