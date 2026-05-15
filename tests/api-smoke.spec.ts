import { test, expect } from '@playwright/test';

/**
 * API Smoke Tests for GAD Application
 * Simple endpoint health checks using AAA pattern
 * baseURL is configured in playwright.config.ts
 */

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
