import { expect, test } from '@playwright/test';

test.describe('Man Dan FC tracker dashboard', () => {
  test('renders streak, relegation delta, fan stories, and landmarks', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Survive the season/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /3-match losing streak/i })).toBeVisible();
    await expect(page.getByText('Gap to safety')).toBeVisible();
    await expect(page.getByText('6 pts', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Post-match reactions' })).toBeVisible();
    await expect(page.getByRole('tablist', { name: 'Choose a fan reaction' })).toBeVisible();
    await expect(page.getByRole('table', { name: /Current Man Dan FC league standings/i })).toBeVisible();
  });

  test('allows keyboard navigation through reaction tabs', async ({ page }) => {
    await page.goto('/');
    const tabs = page.getByRole('tab');
    await tabs.nth(1).focus();
    await expect(tabs.nth(1)).toBeFocused();
    await tabs.nth(1).press('Enter');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  });
});
