// create the below 2 test scenarios and put them in a test suite
// put all groups of actions into a test.step
// use soft assertions, unless we are assrting a navigation has taken place
// try to add meaningful comments to all assertions
// you can find test execution command examples in the Readme.md file in project's main folder
// you can add -ui mode debug your tests during execution
// after execution view html report with command: 'npx playwright show-report' (if any tests failed report will open automaticaly)
// a trace artifact will be added to the report if any test has failed, you can use as well to debug your tests

import { expect, test } from '@playwright/test';

test.describe('Homework 06 - Locators and assertions', () => {
  test.setTimeout(60_000);

  // first test scenario use CSS and XPATH selectors like page.locator('location string'):
  test('Practice Page with CSS and XPath locators', async ({ page }) => {
    await test.step('Open the Practice Page', async () => {
      // navigate to https://rahulshettyacademy.com/AutomationPractice/
      await page.goto('https://rahulshettyacademy.com/AutomationPractice/', {
        waitUntil: 'domcontentloaded',
      });
      // assert succesful naviation
      await expect(page).toHaveURL('https://rahulshettyacademy.com/AutomationPractice/');
    });

    await test.step('Select radio button 2', async () => {
      const radioButton = page.locator('//input[@value="radio2"]');
      // check radio button #2
      await radioButton.check();
      // assert Radio button #2 is checked
      await expect.soft(radioButton).toBeChecked();
    });

    await test.step('Choose Bulgaria from the suggestions', async () => {
      const countryInput = page.locator('#autocomplete');
      // fill the input with "Bulgaria"
      await countryInput.fill('Bulgaria');
      // click on the first auto complete suggestion
      await page.locator('.ui-autocomplete .ui-menu-item').first().click();
      // Verify the input value is "Bulgaria"
      await expect.soft(countryInput).toHaveValue('Bulgaria');
    });

    await test.step('Select option 2 from the dropdown', async () => {
      const dropdown = page.locator('#dropdown-class-example');
      // select option #2 from the dropdown
      await dropdown.selectOption('option2');
      // Verify the selected option is "option2"
      await expect.soft(dropdown).toHaveValue('option2');
    });

    await test.step('Select checkbox 3', async () => {
      const checkbox = page.locator('#checkBoxOption3');
      // check checkbox #3
      await checkbox.check();
      // Verify checkbox #3 is checked
      await expect.soft(checkbox).toBeChecked();
    });

    await test.step('Hide the input', async () => {
      // click on the "Hide" button
      await page.locator('#hide-textbox').click();
      // Verify the input element is now hidden
      await expect.soft(page.locator('#displayed-text')).toBeHidden();
    });

    await test.step('Open the menu by hovering', async () => {
      // hover over the "Mouse Hover" element
      await page.locator('#mousehover').hover();
      // Verify the "Top" link is now visible
      await expect.soft(page.locator('//a[normalize-space()="Top"]')).toBeVisible();
    });
  });

  // second test scenario use only Playwright selectors like page.getByRole('button', { name: 'Вход' }).click();
  test('Playwright Practice with built-in locators', async ({ page }) => {
    const practiceUrl = 'https://testautomationpractice.blogspot.com/p/playwrightpractice.html';

    await test.step('Open Playwright Practice', async () => {
      // navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html
      await page.goto(practiceUrl, { waitUntil: 'domcontentloaded' });
      // assert succesful naviation
      await expect(page).toHaveURL(practiceUrl);
    });

    await test.step('Open the Products link in the navigation menu', async () => {
      // In Playwright Practice session group 1. getByRole() Locators pick a locator from section Navigation and click on it.
      await page.getByRole('menuitem').getByRole('link', { name: 'Products', exact: true }).click();
      // assert navigation has taken place
      await expect(page).toHaveURL(`${practiceUrl}#`);
    });

    await test.step('Check the color of the highlighted text', async () => {
      // In Playwright Practice session group 2. getByText() Locators pick one of the paragraphs with colored text and assert its color
      const coloredText = page.getByText('colored text', { exact: true });
      // The highlighted words in the paragraph are red.
      await expect.soft(coloredText).toHaveCSS('color', 'rgb(255, 0, 0)');
    });

    await test.step('Select Standard shipping', async () => {
      // In Playwright Practice session group 3. getByLabel() Locators Locators check the unchecked radio button
      const standardShipping = page.getByLabel('Standard', { exact: true });
      await standardShipping.check();
      // assert is is checked now
      await expect.soft(standardShipping).toBeChecked();
    });

    await test.step('Enter a full name', async () => {
      // In Playwright Practice session group 4. getByPlaceholder() Locators pick an input fill and assert it is editable
      const fullName = page.getByPlaceholder('Enter your full name');
      // The name field accepts input.
      await expect.soft(fullName).toBeEditable();
      // fill the input filed with text
      await fullName.fill('Petar Karachorov');
    });

    await test.step('Check the Playwright logo', async () => {
      // In Playwright Practice session group 5.getByAltText() Locators assert the image is visible
      await expect.soft(page.getByAltText('logo image', { exact: true })).toBeVisible();
    });

    await test.step('Check the HTML abbreviation', async () => {
      // In Playwright Practice session group 6. getByTitle() Locators assert one of the elements' full text
      await expect.soft(page.getByTitle('HyperText Markup Language')).toHaveText('HTML');
    });

    await test.step('Check the profile email text', async () => {
      // In Playwright Practice session group 7. getByTestId() Locators assert one of the element contains part of its text
      await expect.soft(page.getByTestId('profile-email')).toContainText('john.doe');
    });
  });
});
