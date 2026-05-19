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

  test('REQ-001: viewer can view all articles', async ({ page }) => {
    // Arrange
    const articlesPage = new ArticlesPage(page);
    const minimumVisibleArticles = 1;

    // Act
    await articlesPage.goto();
    const articleLinksCount = await articlesPage.getArticleLinksCount();

    // Assert
    expect(articleLinksCount).toBeGreaterThanOrEqual(minimumVisibleArticles);
  });

  test('REQ-001: viewer can open full article details', async ({ page }) => {
    // Arrange
    const articlesPage = new ArticlesPage(page);
    const expectedArticleDetailsUrl = /\/article\.html\?id=\d+$/;

    // Act
    await articlesPage.goto();
    await articlesPage.openFirstArticle();

    // Assert
    await expect(page).toHaveURL(expectedArticleDetailsUrl);
    await expect(page.getByTestId('article-title')).toBeVisible();
  });
});
