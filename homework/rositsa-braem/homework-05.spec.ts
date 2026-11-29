import { test, expect } from '@playwright/test';

test('Navigate to Playwright course lecture 11', async ({ page }) => {
  await page.goto('https://pragmatic.bg/');
  await expect(page).toHaveTitle(/Pragmatic LLC/);
  await page.getByRole('link', { name: 'Курсове' }).hover();
  await page
    .getByRole('link', { name: 'Автоматизирано Тестване с Playwright и TypeScript' })
    .click();
  await expect(page).toHaveTitle(/Автоматизирано Тестване с Playwright и TypeScript/);

  await page.getByRole('link', { name: 'Въведение в Playwright' }).click();
  await expect(page).toHaveTitle(/Въведение в Playwright/);
});
