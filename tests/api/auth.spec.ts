import { AuthApiClient } from './clients/auth-api.client';
import { generateUser } from './factories/user.factory';
import { expect, test } from '@playwright/test';

test.describe.serial('Auth API Tests Based on Schema', () => {
  const registeredUser = generateUser({
    prefix: 'authuser',
    firstname: 'Playwright',
    lastname: 'Tester',
    password: 'StrongPass123!',
  });

  test('POST /api/users should register user with UserUpdate payload', async ({
    request,
  }) => {
    // Arrange
    const authApi = new AuthApiClient(request);
    const payload = registeredUser;

    // Act
    const response = await authApi.registerUser(payload);
    const data = await response.json();

    // Assert
    expect(response.status()).toBe(201);
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('email', payload.email);
    expect(data).toHaveProperty('firstname', payload.firstname);
    expect(data).toHaveProperty('lastname', payload.lastname);
    expect(data).toHaveProperty('avatar', payload.avatar);
  });

  test('POST /api/login should return access token for valid UserLoginData', async ({
    request,
  }) => {
    // Arrange
    const authApi = new AuthApiClient(request);
    const payload = {
      email: registeredUser.email,
      password: registeredUser.password,
    };

    // Act
    const response = await authApi.loginUser(payload.email, payload.password);
    const data = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(data).toHaveProperty('access_token');
    expect(typeof data.access_token).toBe('string');
    expect(data.access_token.length).toBeGreaterThan(0);
  });

  test('POST /api/login should return 401 for invalid password', async ({
    request,
  }) => {
    // Arrange
    const authApi = new AuthApiClient(request);
    const payload = {
      email: registeredUser.email,
      password: 'WrongPassword!',
    };

    // Act
    const response = await authApi.loginUser(payload.email, payload.password);

    // Assert
    expect(response.status()).toBe(401);
  });

  test('POST /api/users should reject payload missing required fields', async ({
    request,
  }) => {
    // Arrange
    const authApi = new AuthApiClient(request);
    const payload = {
      email: `invalid-${Date.now()}@example.com`,
      lastname: 'OnlyLastname',
      avatar: 'https://example.com/avatar.png',
    };

    // Act
    const response = await authApi.registerUser(payload);

    // Assert
    expect([400, 422]).toContain(response.status());
  });
});
