import { test, expect } from '@playwright/test';

test('Navigate to pragmatic page', async ({ page }) => {
  // Step 1: Open the home page
  await page.goto('https://pragmatic.bg/');
  await expect(page).toHaveTitle(/Pragmatic LLC/);

  // Step 2: Hover on "Курсове" in the main menu to open the dropdown
  await page.getByRole('navigation').getByRole('link', { name: 'Курсове' }).hover();

  // Step 3: Click the Playwright course in the dropdown menu
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Автоматизирано Тестване с Playwright и TypeScript' })
    .click();
  await expect(page).toHaveURL(/automated-testing-with-typescript-and-playwright-course/);
  await expect(page).toHaveTitle(/Автоматизирано Тестване с Playwright и TypeScript/);

  // Step 4: Click the title of lecture 11
  await page.getByRole('link', { name: 'Въведение в Playwright', exact: true }).click();
  await expect(page).toHaveTitle(/Въведение в Playwright/);
});
