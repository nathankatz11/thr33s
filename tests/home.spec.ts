import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('loads with logo and Play Now button', async ({ page }) => {
    await page.goto('/');

    // Logo text "THR33S" is split across spans inside an h1
    const logo = page.locator('h1').filter({ hasText: 'THR33S' });
    await expect(logo).toBeVisible();

    // Tagline
    await expect(page.getByText('Good Things Come In 3s')).toBeVisible();

    // Play Now button
    const playBtn = page.getByRole('button', { name: 'Play Now' });
    await expect(playBtn).toBeVisible();
  });

  test('displays game rules/features', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('3 Rounds of 3')).toBeVisible();
    await expect(page.getByText('You Have 3+3 Seconds')).toBeVisible();
    await expect(page.getByText('3 Points Per Correct Answer')).toBeVisible();
    await expect(page.getByText('3 Seconds For The Final')).toBeVisible();
    await expect(page.getByText('Perfect Score?')).toBeVisible();

    // Show duration
    await expect(page.getByText('3:33')).toBeVisible();
  });

  test('clicking Play Now navigates to /game', async ({ page }) => {
    await page.goto('/');

    const playBtn = page.getByRole('button', { name: 'Play Now' });
    await playBtn.click();

    await expect(page).toHaveURL('/game');
  });
});
