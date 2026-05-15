import { test, expect, APIRequestContext } from '@playwright/test';

test.describe('API Smoke Tests', () => {
  test('GET /api/login should return 200 or 401', async ({ request }) => {
    // Arrange
    const endpoint = '/api/login';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect([200, 401]).toContain(response.status());
  });

  test('GET /api/articles should return 200', async ({ request }) => {
    // Arrange
    const endpoint = '/api/articles';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('GET /api/users should return 200', async ({ request }) => {
    // Arrange
    const endpoint = '/api/users';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('GET /api/comments should return 200', async ({ request }) => {
    // Arrange
    const endpoint = '/api/comments';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('GET /api/health should return 200', async ({ request }) => {
    // Arrange
    const endpoint = '/api/health';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('GET /api/ping should return 200', async ({ request }) => {
    // Arrange
    const endpoint = '/api/ping';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('GET /api/about should return 200', async ({ request }) => {
    // Arrange
    const endpoint = '/api/about';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('GET /api/health/memory should return 200', async ({ request }) => {
    // Arrange
    const endpoint = '/api/health/memory';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('GET /api/health/uptime should return 200', async ({ request }) => {
    // Arrange
    const endpoint = '/api/health/uptime';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(200);
  });

  test('GET /api/schema should return 200 with openapi and paths', async ({ request }) => {
    // Arrange
    const endpoint = '/api/schema';

    // Act
    const response = await request.get(endpoint);
    const data = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(data).toHaveProperty('openapi');
    expect(data).toHaveProperty('paths');
  });

  test('GET /api/non-existent should return 404', async ({ request }) => {
    // Arrange
    const endpoint = '/api/non-existent';

    // Act
    const response = await request.get(endpoint);

    // Assert
    expect(response.status()).toBe(404);
  });
});

test.describe.serial('Auth API Tests Based on Schema', () => {
  const AUTH_ENDPOINTS = {
    users: '/api/users',
    login: '/api/login',
  };

  const registeredUser = {
    email: `pw-user-${Date.now()}@example.com`,
    firstname: 'Playwright',
    lastname: 'Tester',
    avatar: 'https://example.com/avatar.png',
    password: 'StrongPass123!',
  };

  const createLoginPayload = (password: string) => ({
    email: registeredUser.email,
    password,
  });

  const registerUser = (request: APIRequestContext) =>
    request.post(AUTH_ENDPOINTS.users, { data: registeredUser });

  const loginUser = (request: APIRequestContext, password: string) =>
    request.post(AUTH_ENDPOINTS.login, { data: createLoginPayload(password) });

  test('POST /api/users should register user with UserUpdate payload', async ({ request }) => {
    // Arrange
    const payload = registeredUser;

    // Act
    const response = await registerUser(request);
    const data = await response.json();

    // Assert
    expect(response.status()).toBe(201);
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('email', payload.email);
    expect(data).toHaveProperty('firstname', payload.firstname);
    expect(data).toHaveProperty('lastname', payload.lastname);
    expect(data).toHaveProperty('avatar', payload.avatar);
  });

  test('POST /api/login should return access token for valid UserLoginData', async ({ request }) => {
    // Arrange
    const payload = createLoginPayload(registeredUser.password);

    // Act
    const response = await loginUser(request, payload.password);
    const data = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(data).toHaveProperty('access_token');
    expect(typeof data.access_token).toBe('string');
    expect(data.access_token.length).toBeGreaterThan(0);
  });

  test('POST /api/login should return 401 for invalid password', async ({ request }) => {
    // Arrange
    const invalidPassword = 'WrongPassword!';
    const payload = createLoginPayload(invalidPassword);

    // Act
    const response = await loginUser(request, payload.password);

    // Assert
    expect(response.status()).toBe(401);
  });

  test('POST /api/users should reject payload missing required fields', async ({ request }) => {
    // Arrange
    const payload = {
      email: `invalid-${Date.now()}@example.com`,
      lastname: 'OnlyLastname',
      avatar: 'https://example.com/avatar.png',
    };

    // Act
    const response = await request.post(AUTH_ENDPOINTS.users, { data: payload });

    // Assert
    expect([400, 422]).toContain(response.status());
  });
});
