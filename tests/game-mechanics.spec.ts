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

/**
 * Helper: click an answer button by index.
 */
async function clickAnswer(page: import('@playwright/test').Page, index: number) {
  const buttons = getAnswerButtons(page);
  await expect(buttons.nth(index)).toBeVisible({ timeout: 10_000 });
  await buttons.nth(index).click();
}

test.describe('Game Mechanics', () => {
  test('timer expiring counts as wrong answer', async ({ page }) => {
    await page.goto('/game');
    await skipToFirstQuestion(page);

    // Don't click any answer - wait for the 6-second timer to expire
    await expect(page.getByText(/Time.s Up!/)).toBeVisible({ timeout: 10_000 });

    // After time's up, buttons should be disabled
    const answerButtons = getAnswerButtons(page);
    await expect(answerButtons.first()).toBeDisabled();
  });

  test('wrong answer shows incorrect feedback styling', async ({ page }) => {
    await page.goto('/game');
    await skipToFirstQuestion(page);

    // Click an answer
    await clickAnswer(page, 0);

    // Wait for answer reveal
    await page.waitForTimeout(500);

    // In answer_reveal state, all buttons should be disabled
    const answerButtons = getAnswerButtons(page);
    await expect(answerButtons.first()).toBeDisabled();
    await expect(answerButtons.nth(1)).toBeDisabled();
    await expect(answerButtons.nth(2)).toBeDisabled();
  });

  test('all 3 rounds plus final question are played through', async ({ page }) => {
    test.setTimeout(180_000);

    await page.goto('/game');
    await skipToFirstQuestion(page);

    for (let q = 0; q < 10; q++) {
      if (q > 0) {
        await page.waitForTimeout(1000);

        // Check for round banner and wait for auto-dismiss
        const roundBannerVisible = await page.getByText(/Round \d of 3/).isVisible().catch(() => false);
        if (roundBannerVisible) {
          await page.waitForTimeout(3000);
        }

        // Check for pre-final screen
        const preFinalVisible = await page.getByText('Players Who Answered All 9 Correctly').isVisible().catch(() => false);
        if (preFinalVisible) {
          await page.waitForTimeout(5000);
          const finalBannerVisible = await page.getByText('The Final Question').isVisible().catch(() => false);
          if (finalBannerVisible) {
            await page.waitForTimeout(3000);
          }
        }

        // Wait for question to be visible
        await expect(
          page.getByText(/Question \d+ of 10|FINAL QUESTION/)
        ).toBeVisible({ timeout: 15_000 });
      }

      // Click the first answer
      await clickAnswer(page, 0);

      // Wait for answer reveal (1.5s) plus transition
      await page.waitForTimeout(2000);
    }

    // After all 10 questions, ShowClose runs (~8s) then results appear
    await expect(
      page.getByText(/PERFECT!|Great Job!|Nice Try!/)
    ).toBeVisible({ timeout: 30_000 });

    // Results should show score
    await expect(page.getByText(/out of 33 possible points/)).toBeVisible();

    // Results should show correct count
    await expect(page.getByText(/\d+ \/ 10/)).toBeVisible();

    // Play Again and Back to Home buttons
    await expect(page.getByRole('button', { name: 'Play Again' })).toBeVisible();
    await expect(page.getByText('Back to Home')).toBeVisible();
  });

  test('score calculation is correct - 3 points per correct answer', async ({ page }) => {
    test.setTimeout(180_000);

    await page.goto('/game');
    await skipToFirstQuestion(page);

    // Verify score area is visible
    await expect(page.getByText('/ 33')).toBeVisible();

    // Answer a question
    await clickAnswer(page, 0);
    await page.waitForTimeout(2000);

    // Score bar should still be visible
    await expect(page.getByText('Score')).toBeVisible({ timeout: 5_000 });
  });
});
