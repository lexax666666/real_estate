import { test, expect } from '@playwright/test';

// Needs the web app running with maintenance mode on, which is the default.
const ROUTES = ['/', '/property?address=123%20Main%20St', '/no/such/page'];

test.describe('maintenance mode', () => {
  for (const route of ROUTES) {
    test(`shows the maintenance page at ${route}`, async ({ page }) => {
      // Arrange
      let apiRequestCount = 0;
      page.on('request', (request) => {
        if (request.url().includes('/api/property')) apiRequestCount += 1;
      });

      // Act
      const response = await page.goto(route);

      // Assert
      expect(response?.status()).toBe(200);
      await expect(
        page.getByRole('heading', { level: 1, name: /temporarily down/i }),
      ).toBeVisible();
      await expect(page.getByText('We will be back soon.')).toBeVisible();
      await expect(page.locator('input')).toHaveCount(0);
      expect(apiRequestCount).toBe(0);
    });
  }
});
