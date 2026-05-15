import { test, expect, APIRequestContext } from '@playwright/test';

test.describe.serial('Articles API - Create (Schema-based)', () => {
  const generateUser = () => {
    const timestamp = Date.now();

    return {
      email: `articleuser_${timestamp}@example.com`,
      firstname: 'Article',
      lastname: 'Creator',
      password: 'ArticlePassword123!',
      avatar: 'https://example.com/avatar.png',
    };
  };

  const user = generateUser();

  let authToken = '';

  const createArticlePayload = () => ({
    title: `Playwright article ${Date.now()}`,
    body: 'Article body created by API schema based test.',
    date: new Date().toISOString(),
    image: 'https://example.com/article-image.png',
  });

  async function registerUser(request: APIRequestContext, userPayload: typeof user) {
    return await request.post('/api/users', { data: userPayload });
  }

  async function loginUser(request: APIRequestContext, email: string, password: string) {
    return await request.post('/api/login', { data: { email, password } });
  }

  test.beforeAll(async ({ request }) => {
    // Arrange
    const email = user.email;
    const password = user.password;

    // Act
    const registerResponse = await registerUser(request, user);
    const loginResponse = await loginUser(request, email, password);
    const loginData = await loginResponse.json();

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
