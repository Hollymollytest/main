import { test, expect } from '@playwright/test';

test('Verify Client Work page displays correctly', async ({ page }) => {
  // Navigate to the EPAM homepage.
  await page.goto('https://www.epam.com/');

  // Open the Services menu from the header navigation.
  await page.getByRole('navigation').getByRole('link', { name: 'Services' }).click();

  // Click the Explore Our Client Work link.
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Verify that the Client Work text is visible on the page.
  await expect(page.getByText('Client Work', { exact: true })).toBeVisible();
});
