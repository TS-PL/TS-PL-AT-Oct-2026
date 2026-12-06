import { test, expect } from '@playwright/test';

test('load pragmatic page', async ({ page }) => {
  // Go to the home page
  await page.goto('https://pragmatic.bg/');
  await expect(page).toHaveTitle(/Pragmatic LLC/);

  // Hover on "Курсове" in the main menu
  await page.getByRole('navigation').getByRole('link', { name: 'Курсове' }).hover();

  // Click on the Playwright course in the dropdown
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Автоматизирано Тестване с Playwright и TypeScript' })
    .click();
  await expect(page).toHaveTitle('Автоматизирано Тестване с Playwright и TypeScript – Pragmatic LLC');

  // Click the title of lecture 11
  await page.getByRole('link', { name: 'Въведение в Playwright', exact: true }).click();
  await expect(page).toHaveTitle('Въведение в Playwright – Pragmatic LLC');
});