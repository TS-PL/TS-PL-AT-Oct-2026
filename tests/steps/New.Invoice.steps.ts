import { test } from '@tests/fixtures';
import { Page, expect } from '@playwright/test';
import NewInvoicePage from '@tests/pages/New.Invoice.page';
import SettingsPlanPage from '@tests/pages/Settings.Plan.page';

export default class NewInvoiceSteps {
  public readonly page: Page;
  public readonly newInvoicePage: NewInvoicePage;
  public readonly settingsPlanPage: SettingsPlanPage;

  constructor(page: Page, newInvoicePage: NewInvoicePage, settingsPlanPage: SettingsPlanPage) {
    this.page = page;
    this.newInvoicePage = newInvoicePage;
    this.settingsPlanPage = settingsPlanPage;
  }

  async navigateToSettingsPlanPage() {
    await test.step('Navigate Settings Plan Page', async () => {
      await this.newInvoicePage.UPGRADE_TO_HIGHER_PLAN_BUTTON.click();
      await expect(this.page, 'Verify page title').toHaveTitle(this.settingsPlanPage.title);
    });
  }
}
