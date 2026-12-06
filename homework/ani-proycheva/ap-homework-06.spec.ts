import { test, expect } from '@playwright/test';

test.describe('Homework 6', () => {

  test('Practice page with css and xpath', async ({ page }) => {

    await test.step('open the page', async () => {
      await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
      // check that the page is opened
      await expect(page).toHaveTitle('Practice Page');
    });

    await test.step('radio button', async () => {
      await page.locator('input[value="radio2"]').check();
      // check that radio 2 is checked
      await expect.soft(page.locator('input[value="radio2"]')).toBeChecked();
    });

    await test.step('country input', async () => {
      await page.locator('#autocomplete').pressSequentially('Bulgaria');
      await page.locator('//li[@class="ui-menu-item"][1]').click();
      // check that the input has Bulgaria
      await expect.soft(page.locator('#autocomplete')).toHaveValue('Bulgaria');
    });

    await test.step('dropdown', async () => {
      await page.locator('#dropdown-class-example').selectOption('option2');
      // check that option2 is selected
      await expect.soft(page.locator('#dropdown-class-example')).toHaveValue('option2');
    });

    await test.step('checkbox', async () => {
      await page.locator('//input[@id="checkBoxOption3"]').check();
      // check that checkbox 3 is checked
      await expect.soft(page.locator('//input[@id="checkBoxOption3"]')).toBeChecked();
    });

    await test.step('hide button', async () => {
      await page.locator('#hide-textbox').click();
      // check that the input is hidden
      await expect.soft(page.locator('#displayed-text')).toBeHidden();
    });

    await test.step('mouse hover', async () => {
      await page.locator('#mousehover').hover();
      // check that Top link is visible
      await expect.soft(page.locator('//a[text()="Top"]')).toBeVisible();
    });
  });

  test('Playwright practice page', async ({ page }) => {

    await test.step('open the page', async () => {
      await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
      // check that the page is opened
      await expect(page).toHaveTitle('Automation Testing Practice: PlaywrightPractice');
    });

    await test.step('getByRole', async () => {
      await page.getByRole('menuitem').getByRole('link', { name: 'Products' }).click();
      // check that the url changed
      await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/p/playwrightpractice.html#');
    });

    await test.step('getByText', async () => {
      // check that the text is red
      await expect.soft(page.getByText('colored text')).toHaveCSS('color', 'rgb(255, 0, 0)');
    });

    await test.step('getByLabel', async () => {
      await page.getByLabel('Express').check();
      // check that Express is checked
      await expect.soft(page.getByLabel('Express')).toBeChecked();
    });

    await test.step('getByPlaceholder', async () => {
      // check that I can write in the input
      await expect.soft(page.getByPlaceholder('Enter your full name')).toBeEditable();
      await page.getByPlaceholder('Enter your full name').fill('Ana');
    });

    await test.step('getByAltText', async () => {
      // check that the image is visible
      await expect.soft(page.getByAltText('logo image')).toBeVisible();
    });

    await test.step('getByTitle', async () => {
      // check the text of the element
      await expect.soft(page.getByTitle('HyperText Markup Language')).toHaveText('HTML');
    });

    await test.step('getByTestId', async () => {
      // check that the email has example.com
      await expect.soft(page.getByTestId('profile-email')).toContainText('example.com');
    });
  });
});
