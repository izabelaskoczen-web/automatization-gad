import { test, expect } from '@playwright/test';
import {
  generateUser,
  registerAndLoginUser,
} from './helpers/auth-helpers';

test.describe.serial('Articles API - Create (Schema-based)', () => {
  const user = generateUser({
    prefix: 'articleuser',
    firstname: 'Article',
    lastname: 'Creator',
    password: 'ArticlePassword123!',
  });

  let authToken = '';

  const createArticlePayload = () => ({
    title: `Playwright article ${Date.now()}`,
    body: 'Article body created by API schema based test.',
    date: new Date().toISOString(),
    image: 'https://example.com/article-image.png',
  });

  test.beforeAll(async ({ request }) => {
    // Arrange
    // Act
    const { registerResponse, loginResponse, loginData } = await registerAndLoginUser(request, user);

    // Assert
    expect(registerResponse.status()).toBe(201);
    expect(loginResponse.status()).toBe(200);
    expect(loginData).toHaveProperty('access_token');

    authToken = loginData.access_token;
  });

  test('POST /api/articles should create article for valid ArticleCreate payload', async ({ request }) => {
    // Arrange
    const payload = createArticlePayload();
    const headers = { Authorization: `Bearer ${authToken}` };

    // Act
    const response = await request.post('/api/articles', { data: payload, headers });
    const data = await response.json();

    // Assert
    expect(response.status()).toBe(201);
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('user_id');
    expect(data).toHaveProperty('title', payload.title);
    expect(data).toHaveProperty('body', payload.body);
    expect(data).toHaveProperty('date');
  });

  test('POST /api/articles should return 401 without bearer token', async ({ request }) => {
    // Arrange
    const payload = createArticlePayload();

    // Act
    const response = await request.post('/api/articles', { data: payload });

    // Assert
    expect(response.status()).toBe(401);
  });

  test('POST /api/articles should return 422 for missing required fields', async ({ request }) => {
    // Arrange
    const payload = {
      body: 'Missing title and date',
    };
    const headers = { Authorization: `Bearer ${authToken}` };

    // Act
    const response = await request.post('/api/articles', { data: payload, headers });

    // Assert
    expect(response.status()).toBe(422);
  });
});
