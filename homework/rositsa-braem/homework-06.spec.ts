import { test, expect } from '@playwright/test';

test.describe('Homework 06', () => {
  test('Scenario 1:CSS and XPath selectors', async ({ page }) => {
    await test.step('Navigate to test page', async () => {
      await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
      // Verify that the page loads successfully
      await expect(page).toHaveTitle('Practice Page');
    });

    await test.step('Check radio button #2', async () => {
      await page.locator('input[value="radio2"]').check();
      await expect.soft(page.locator('input[value="radio2"]')).toBeChecked();
    });

    await test.step('Fill in Bulgaria in suggestion list', async () => {
      await page.locator('#autocomplete').fill('Bulgaria');
      await page.locator('.ui-menu-item').first().click();
      // Verify that Bulgaria is first suggestion in autocomplete list and can be selected
      await expect.soft(page.locator('#autocomplete')).toHaveValue('Bulgaria');
    });

    await test.step('Select option #2 from the dropdown', async () => {
      await page.locator('#dropdown-class-example').selectOption('option2');
      // Verify that the selected option match option #2
      await expect.soft(page.locator('#dropdown-class-example')).toHaveValue('option2');
    });

    await test.step('Check checkbox #3', async () => {
      await page.locator('//input[@id="checkBoxOption3"]').check();
      await expect.soft(page.locator('//input[@id="checkBoxOption3"]')).toBeChecked();
    });

    await test.step('Hide Example input', async () => {
      await page.locator('#hide-textbox').click();
      // Verify that after clicking "Hide", the text input is no longer displayed
      await expect.soft(page.locator('#displayed-text')).toBeHidden();
    });

    await test.step('Hover and check link', async () => {
      await page.locator('#mousehover').hover();
      // Hovering on the button should display the dropdown menu and include "Top" link
      await expect
        .soft(page.locator('//div[@class="mouse-hover-content"]/a[text()="Top"]'))
        .toBeVisible();
    });
  });

  test('Scenario 2: Playwright built-in locators', async ({ page }) => {
    await test.step('Navigate to the Playwright practice page', async () => {
      await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
      await expect(page).toHaveTitle(/Automation Testing Practice/);
    });

    await test.step('1. getByRole - click on Navigation link', async () => {
      await page.getByRole('link', { name: 'Contact' }).first().click();
      // URL ends with "#" after clicking the link
      await expect(page).toHaveURL(/#$/);
    });

    await test.step('2. getByText - check the colour of a paragraph', async () => {
      // The paragraph is rendered in red
      await expect(page.getByText('colored text')).toHaveCSS('color', 'rgb(255, 0, 0)');
    });

    await test.step('3. getByLabel - check radio button', async () => {
      await expect(page.getByLabel('Standard')).not.toBeChecked();
      await page.getByLabel('Standard').check();
      // "Standard" is checked after clicking on it
      await expect.soft(page.getByLabel('Standard')).toBeChecked();
    });

    await test.step('4. getByPlaceholder - fill an input', async () => {
      // The input field is editable and accepts text input
      await expect(page.getByPlaceholder('Enter your full name')).toBeEditable();
      await page.getByPlaceholder('Enter your full name').fill('Rositsa Braem');
    });

    await test.step('5. getByAltText - check the image is visible', async () => {
      // The image with text "logo image" is visible on the page
      await expect.soft(page.getByAltText('logo image')).toBeVisible();
    });

    await test.step('6. getByTitle - check the full text of an element', async () => {
      // "Home page link" contains "Home"
      await expect.soft(page.getByTitle('Home page link')).toHaveText('Home');
    });

    await test.step('7. getByTestId - check part of an element text', async () => {
      // Profile name contains the text "John"
      await expect.soft(page.getByTestId('profile-name')).toContainText('John');
    });
  });
});
