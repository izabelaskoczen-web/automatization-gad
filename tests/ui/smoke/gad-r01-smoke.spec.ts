import { ArticlesPage } from '../pages/articles.page';
import { CommentsPage } from '../pages/comments.page';
import { HomePage } from '../pages/home.page';
import { type Page, expect, test } from '@playwright/test';

async function navigateByTopMenu(
  page: Page,
  section: 'Articles' | 'Comments' | 'Home',
): Promise<void> {
  const label = section === 'Home' ? /^(Home|🦎\s*GAD|GAD)$/i : section;
  await page.getByRole('link', { name: label }).first().click();
}

test.describe('GAD-R01 @S02 smoke suite', () => {
  test('GAD-R01-01: Home page title contains GAD', async ({ page }) => {
    // Arrange
    const homePage = new HomePage(page);
    const expectedTitleFragment = /GAD/i;

    // Act
    await homePage.goto();
    const pageTitle = await homePage.title();

    // Assert
    expect(pageTitle).toMatch(expectedTitleFragment);
  });

  test('GAD-R01-02a: Unauthorized user can open Articles directly', async ({
    page,
  }) => {
    // Arrange
    const articlesPage = new ArticlesPage(page);
    const expectedArticlesUrl = /\/articles\.html$/;

    // Act
    await articlesPage.goto();

    // Assert
    await expect(page).toHaveURL(expectedArticlesUrl);
  });

  test('GAD-R01-02b: Unauthorized user can open Comments directly', async ({
    page,
  }) => {
    // Arrange
    const commentsPage = new CommentsPage(page);
    const expectedCommentsUrl = /\/comments\.html$/;

    // Act
    await commentsPage.goto();

    // Assert
    await expect(page).toHaveURL(expectedCommentsUrl);
  });

  test('GAD-R01-03a: User can navigate via menu from Home to Articles', async ({
    page,
  }) => {
    // Arrange
    const homePage = new HomePage(page);
    const expectedArticlesUrl = /\/articles\.html$/;

    // Act
    await homePage.goto();
    await navigateByTopMenu(page, 'Articles');

    // Assert
    await expect(page).toHaveURL(expectedArticlesUrl);
  });

  test('GAD-R01-03b: User can navigate via menu from Articles to Comments', async ({
    page,
  }) => {
    // Arrange
    const articlesPage = new ArticlesPage(page);
    const expectedCommentsUrl = /\/comments\.html$/;

    // Act
    await articlesPage.goto();
    await navigateByTopMenu(page, 'Comments');

    // Assert
    await expect(page).toHaveURL(expectedCommentsUrl);
  });

  test('GAD-R01-03c: User can navigate via menu from Comments to Home', async ({
    page,
  }) => {
    // Arrange
    const commentsPage = new CommentsPage(page);
    const expectedHomeUrl = /\/$|\/index\.html$/;

    // Act
    await commentsPage.goto();
    await navigateByTopMenu(page, 'Home');

    // Assert
    await expect(page).toHaveURL(expectedHomeUrl);
  });
});
