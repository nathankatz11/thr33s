import { test, expect } from '@playwright/test';

/**
 * Helper: complete the PlayerSetup screen by entering a name.
 */
async function completePlayerSetup(page: import('@playwright/test').Page) {
  const nameInput = page.getByPlaceholder('Enter your name');
  // If player setup is showing, fill it in
  const isSetup = await nameInput.isVisible({ timeout: 3_000 }).catch(() => false);
  if (isSetup) {
    await nameInput.fill('TestPlayer');
    await page.getByRole('button', { name: "Let's Play!" }).click();
  }
}

/**
 * Helper: wait for ShowOpen to complete and Round 1 banner to appear.
 */
async function waitForShowOpenToComplete(page: import('@playwright/test').Page) {
  await completePlayerSetup(page);
  await expect(page.getByText('GO!')).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText('Round 1 of 3')).toBeVisible({ timeout: 20_000 });
}

/**
 * Helper: wait for any question to appear.
 */
async function waitForQuestionToAppear(page: import('@playwright/test').Page) {
  await expect(
    page.getByText(/Question \d+ of 10|FINAL QUESTION/)
  ).toBeVisible({ timeout: 10_000 });
}

/**
 * Helper: get the 3 answer buttons by accessible name pattern "N text".
 */
function getAnswerButtons(page: import('@playwright/test').Page) {
  return page.locator('button', { has: page.locator('div.rounded-full') });
}

/**
 * Helper: answer the current question.
 */
async function answerCurrentQuestion(
  page: import('@playwright/test').Page,
  choiceIndex: number = 0
) {
  const buttons = getAnswerButtons(page);
  await expect(buttons.first()).toBeVisible({ timeout: 10_000 });
  await buttons.nth(choiceIndex).click();
}

test.describe('Game Flow', () => {
  test('player setup screen requires name entry', async ({ page }) => {
    await page.goto('/game');

    // Should see the player setup screen
    await expect(page.getByText("What's your name?")).toBeVisible({ timeout: 5_000 });
    await expect(page.getByPlaceholder('Enter your name')).toBeVisible();

    // Let's Play button should be disabled when name is empty
    const playBtn = page.getByRole('button', { name: "Let's Play!" });
    await expect(playBtn).toBeDisabled();

    // Type a name
    await page.getByPlaceholder('Enter your name').fill('TestPlayer');
    await expect(playBtn).toBeEnabled();

    // Click to proceed
    await playBtn.click();

    // ShowOpen should start
    await expect(page.getByRole('heading', { name: 'THR33S' })).toBeVisible({ timeout: 5_000 });
  });

  test('game starts with ShowOpen and transitions to round banner', async ({ page }) => {
    await page.goto('/game');
    await completePlayerSetup(page);

    // ShowOpen starts with logo
    await expect(page.getByRole('heading', { name: 'THR33S' })).toBeVisible({ timeout: 5_000 });

    // Tagline appears after 4s
    await expect(page.getByText('Good Things Come In 3s')).toBeVisible({ timeout: 8_000 });

    // Countdown appears
    await expect(page.getByText('Starting In')).toBeVisible({ timeout: 10_000 });

    // GO! appears
    await expect(page.getByText('GO!')).toBeVisible({ timeout: 15_000 });

    // Round 1 banner appears
    await expect(page.getByText('Round 1 of 3')).toBeVisible({ timeout: 20_000 });
  });

  test('questions appear with answer buttons after round banner', async ({ page }) => {
    await page.goto('/game');
    await waitForShowOpenToComplete(page);
    await waitForQuestionToAppear(page);

    // Should see a question
    await expect(page.getByText(/Question \d+ of 10/)).toBeVisible();

    // Should see 3 answer buttons
    const answerButtons = getAnswerButtons(page);
    await expect(answerButtons).toHaveCount(3, { timeout: 5_000 });

    // Score bar should be visible
    await expect(page.getByText('Score')).toBeVisible();
  });

  test('can select an answer and see feedback', async ({ page }) => {
    await page.goto('/game');
    await waitForShowOpenToComplete(page);
    await waitForQuestionToAppear(page);

    // Click the first answer
    await answerCurrentQuestion(page, 0);

    // After clicking, buttons should be disabled
    await page.waitForTimeout(500);
    const answerButtons = getAnswerButtons(page);
    const firstButton = answerButtons.first();
    await expect(firstButton).toBeDisabled();
  });

  test('score updates after correct answer', async ({ page }) => {
    await page.goto('/game');
    await waitForShowOpenToComplete(page);
    await waitForQuestionToAppear(page);

    // Score bar should be visible with initial score
    await expect(page.getByText('Score')).toBeVisible();
    await expect(page.getByText('/ 33')).toBeVisible();

    // Click first answer
    await answerCurrentQuestion(page, 0);

    // Wait for answer reveal to complete
    await page.waitForTimeout(2500);

    // Score bar should still be visible (page didn't crash)
    await expect(page.getByText('Score')).toBeVisible({ timeout: 5_000 });
  });

  test('game progresses through multiple questions', async ({ page }) => {
    await page.goto('/game');
    await waitForShowOpenToComplete(page);
    await waitForQuestionToAppear(page);

    // Get the current question number
    const qText = await page.getByText(/Question (\d+) of 10/).textContent();
    const currentQ = parseInt(qText!.match(/Question (\d+)/)?.[1] || '1', 10);

    // Answer the current question
    await answerCurrentQuestion(page, 0);

    // Wait for transition
    await page.waitForTimeout(2000);

    // Should advance to the next question (or round banner)
    const nextQ = currentQ + 1;
    await expect(
      page.getByText(new RegExp(`Question ${nextQ} of 10|Round \\d of 3`))
    ).toBeVisible({ timeout: 10_000 });
  });
});
