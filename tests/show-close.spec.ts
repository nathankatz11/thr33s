import { test, expect } from '@playwright/test';

/**
 * Helper: complete the PlayerSetup screen by entering a name.
 */
async function completePlayerSetup(page: import('@playwright/test').Page) {
  const nameInput = page.getByPlaceholder('Enter your name');
  const isSetup = await nameInput.isVisible({ timeout: 3_000 }).catch(() => false);
  if (isSetup) {
    await nameInput.fill('TestPlayer');
    await page.getByRole('button', { name: "Let's Play!" }).click();
  }
}

/**
 * Helper: skip ShowOpen and wait for first question.
 */
async function skipToFirstQuestion(page: import('@playwright/test').Page) {
  await completePlayerSetup(page);
  await expect(page.getByText('Round 1 of 3')).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText(/Question \d+ of 10/)).toBeVisible({ timeout: 10_000 });
}

/**
 * Helper: get answer buttons.
 */
function getAnswerButtons(page: import('@playwright/test').Page) {
  return page.locator('button', { has: page.locator('div.rounded-full') });
}

test.describe('ShowClose and PreFinal', () => {
  test('pre-final screen shows player count and warning', async ({ page }) => {
    test.setTimeout(180_000);

    await page.goto('/game');
    await skipToFirstQuestion(page);

    // Answer first 9 questions (rounds 1-3)
    for (let q = 0; q < 9; q++) {
      if (q > 0) {
        await page.waitForTimeout(1000);

        const roundBanner = await page.getByText(/Round \d of 3/).isVisible().catch(() => false);
        if (roundBanner) {
          await page.waitForTimeout(3000);
        }

        await expect(
          page.getByText(/Question \d+ of 10/)
        ).toBeVisible({ timeout: 15_000 });
      }

      const buttons = getAnswerButtons(page);
      await expect(buttons.first()).toBeVisible({ timeout: 10_000 });
      await buttons.first().click();
      await page.waitForTimeout(2000);
    }

    // After 9 questions, pre-final screen should appear
    await expect(page.getByText('The Final Question')).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText('Players Who Answered All 9 Correctly')).toBeVisible();
    await expect(page.getByText('You Have Only 3 Seconds')).toBeVisible();
    await expect(page.getByText('3 Choices. 3 Seconds. 3 Points.')).toBeVisible();
  });

  test('show close displays score and branding before results', async ({ page }) => {
    test.setTimeout(240_000);

    await page.goto('/game');
    await skipToFirstQuestion(page);

    // Play through all 10 questions
    for (let q = 0; q < 10; q++) {
      if (q > 0) {
        await page.waitForTimeout(1000);

        const roundBanner = await page.getByText(/Round \d of 3/).isVisible().catch(() => false);
        if (roundBanner) {
          await page.waitForTimeout(3000);
        }

        const preFinal = await page.getByText('Players Who Answered All 9 Correctly').isVisible().catch(() => false);
        if (preFinal) {
          await page.waitForTimeout(5000);
          const finalBanner = await page.getByText('The Final Question').isVisible().catch(() => false);
          if (finalBanner) {
            await page.waitForTimeout(3000);
          }
        }

        await expect(
          page.getByText(/Question \d+ of 10|FINAL QUESTION/)
        ).toBeVisible({ timeout: 15_000 });
      }

      const buttons = getAnswerButtons(page);
      await expect(buttons.first()).toBeVisible({ timeout: 10_000 });
      await buttons.first().click();
      await page.waitForTimeout(2000);
    }

    // ShowClose should appear with score and branding
    await expect(page.getByText('Your Score')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText('Collect points every time you play.')).toBeVisible();
    await expect(page.getByText('EYEBOOGIE CONTENT')).toBeVisible();

    // After ~8 seconds, results screen should appear
    await expect(
      page.getByText(/PERFECT!|Great Job!|Nice Try!/)
    ).toBeVisible({ timeout: 15_000 });
  });

  test('answer reveal shows correct answer in green styling', async ({ page }) => {
    test.setTimeout(120_000);

    await page.goto('/game');
    await skipToFirstQuestion(page);

    // Click an answer
    const buttons = getAnswerButtons(page);
    await expect(buttons.first()).toBeVisible({ timeout: 10_000 });
    await buttons.first().click();

    // Wait for answer reveal state
    await page.waitForTimeout(500);

    // One button should have the correct (green) styling
    const correctButton = page.locator('button.border-\\[\\#00ff88\\]');
    await expect(correctButton).toBeVisible({ timeout: 3_000 });

    // All buttons should be disabled during reveal
    await expect(buttons.first()).toBeDisabled();
    await expect(buttons.nth(1)).toBeDisabled();
    await expect(buttons.nth(2)).toBeDisabled();
  });

  test('results screen shows answer summary dots', async ({ page }) => {
    test.setTimeout(240_000);

    await page.goto('/game');
    await skipToFirstQuestion(page);

    // Play through all 10 questions
    for (let q = 0; q < 10; q++) {
      if (q > 0) {
        await page.waitForTimeout(1000);

        const roundBanner = await page.getByText(/Round \d of 3/).isVisible().catch(() => false);
        if (roundBanner) {
          await page.waitForTimeout(3000);
        }

        const preFinal = await page.getByText('Players Who Answered All 9 Correctly').isVisible().catch(() => false);
        if (preFinal) {
          await page.waitForTimeout(5000);
          const finalBanner = await page.getByText('The Final Question').isVisible().catch(() => false);
          if (finalBanner) {
            await page.waitForTimeout(3000);
          }
        }

        await expect(
          page.getByText(/Question \d+ of 10|FINAL QUESTION/)
        ).toBeVisible({ timeout: 15_000 });
      }

      const buttons = getAnswerButtons(page);
      await expect(buttons.first()).toBeVisible({ timeout: 10_000 });
      await buttons.first().click();
      await page.waitForTimeout(2000);
    }

    // Wait for results screen
    await expect(
      page.getByText(/PERFECT!|Great Job!|Nice Try!/)
    ).toBeVisible({ timeout: 30_000 });

    // Results should show answer summary with checkmarks/crosses
    await expect(page.getByText('Correct Answers')).toBeVisible();

    // Should have 10 answer indicator dots (check or cross marks)
    const checkmarks = page.locator('div.rounded-full:has-text("✓")');
    const crosses = page.locator('div.rounded-full:has-text("✗")');
    const totalDots = await checkmarks.count() + await crosses.count();
    expect(totalDots).toBe(10);

    // Points breakdown
    await expect(page.getByText('Registered Players Collect Points Every Time They Play')).toBeVisible();
  });
});
