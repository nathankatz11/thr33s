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

// Question bank with correct answer indices
const QUESTION_BANK: Record<string, number> = {
  "Which of these is the correct spelling?": 0,
  "Choose the iPhone 1 release year": 1,
  "Which planet is the 3rd from the Sun?": 2,
  "How many sides does a triangle have?": 0,
  "Which of these is a primary color?": 2,
  "What is 3 × 3?": 1,
  "Who painted the Mona Lisa?": 1,
  "Which country has 3 colors in its flag: green, white, and red?": 1,
  "What is the 3rd letter of the alphabet?": 2,
  "Which of these animals has 3 hearts?": 1,
  "Who was the 3rd President of the United States?": 1,
  "What is 3 cubed?": 2,
  "Which movie trilogy grossed the most worldwide?": 0,
  "Choose the shortest actor": 0,
  "What is the 3rd most spoken language in the world?": 1,
  "Which element has atomic number 3?": 1,
  "In bowling, 3 strikes in a row is called a…": 1,
  "Which band had the hit song 'Three Little Birds'?": 1,
  "How many bones are in the human ear?": 1,
  "What is the 3rd sign of the zodiac?": 1,
  "Choose America's 3rd best-selling candy": 2,
  "What is the 3rd largest ocean on Earth?": 0,
  "In Roman numerals, what is 333?": 0,
  "Which of these countries has exactly 3 time zones?": 0,
  "What was the 3rd Marvel Cinematic Universe film released?": 1,
  "The number 3 is the only prime that is one less than a…": 0,
  "Which city hosted the 3rd modern Olympic Games (1904)?": 2,
  "How many Harry Potter books have a number in the title?": 0,
  "What is the 3rd most abundant gas in Earth's atmosphere?": 1,
  "Which of these has exactly 3 Michelin stars' maximum rating?": 1,
  "What is the 33rd digit of Pi?": 0,
  "Which country has won exactly 3 FIFA World Cups?": 0,
  "In the Dewey Decimal System, what does 300 represent?": 1,
  "What is the 3rd most visited website in the world?": 0,
  "How many Triple Crown winners are there in horse racing history?": 2,
};

/**
 * Helper: read question text from the DOM and return correct answer index.
 */
async function getCorrectAnswerIndex(page: import('@playwright/test').Page): Promise<number> {
  const questionText = await page.evaluate(() => {
    // Find question text in glass-card paragraph
    const cards = document.querySelectorAll('.glass-card');
    for (const card of cards) {
      const p = card.querySelector('p');
      if (p && p.textContent && p.textContent.length > 10) {
        return p.textContent.trim();
      }
    }
    return null;
  });

  if (questionText && QUESTION_BANK[questionText] !== undefined) {
    return QUESTION_BANK[questionText];
  }
  return 0; // fallback
}

test.describe('Perfect Score Path', () => {
  test('perfect score triggers name drawer then mystery boxes', async ({ page }) => {
    test.setTimeout(240_000);

    await page.goto('/game');
    await skipToFirstQuestion(page);

    for (let q = 0; q < 10; q++) {
      if (q > 0) {
        await page.waitForTimeout(1000);

        // Handle round banner
        const roundBanner = await page.getByText(/Round \d of 3/).isVisible().catch(() => false);
        if (roundBanner) {
          await page.waitForTimeout(3000);
        }

        // Handle pre-final screen
        const preFinal = await page.getByText('Players Who Answered All 9 Correctly').isVisible().catch(() => false);
        if (preFinal) {
          await page.waitForTimeout(5000);
          const finalBanner = await page.getByText('The Final Question').isVisible().catch(() => false);
          if (finalBanner) {
            await page.waitForTimeout(3000);
          }
        }

        // Wait for question
        await expect(
          page.getByText(/Question \d+ of 10|FINAL QUESTION/)
        ).toBeVisible({ timeout: 15_000 });
      }

      // Read the question and pick the correct answer
      const correctIdx = await getCorrectAnswerIndex(page);

      const buttons = getAnswerButtons(page);
      await expect(buttons.first()).toBeVisible({ timeout: 10_000 });
      await buttons.nth(correctIdx).click();
      await page.waitForTimeout(2000);
    }

    // After 10 correct answers, should see Name Drawer
    await expect(page.getByText('Perfect Score Name Drawer')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText('Selecting 3 Winners...')).toBeVisible();

    // Wait for winners to be selected and name drawer to complete
    await expect(page.getByText('Winners Selected!')).toBeVisible({ timeout: 15_000 });

    // After name drawer, Mystery Boxes should appear
    await expect(page.getByText('PERFECT SCORE!')).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText('Choose 1 of 3 Boxes For Your Prize')).toBeVisible();

    // Click a mystery box
    const boxes = page.locator('button', { hasText: '📦' });
    await expect(boxes).toHaveCount(3, { timeout: 5_000 });
    await boxes.first().click();

    // ShowClose should appear with score
    await expect(page.getByText('Your Score')).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText('EYEBOOGIE CONTENT')).toBeVisible();

    // Then results with PERFECT! and mystery prize
    await expect(page.getByText('PERFECT!')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText('Mystery Box Prize:')).toBeVisible();
    await expect(page.getByText('Play Again')).toBeVisible();
  });
});
