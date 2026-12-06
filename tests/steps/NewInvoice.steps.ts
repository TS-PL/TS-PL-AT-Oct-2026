import { test } from '@tests/fixtures';
import { Page, expect } from '@playwright/test';
import LoginPage from '@tests/pages/Login.page';
import HomePage from '@tests/pages/Home.page';
import NewInvoicePage from '@tests/pages/New.Invoice.page';
import planPage from '@tests/pages/Plan.page';

export default class NewInvoiceSteps {
  public readonly page: Page;
  public readonly newInvoicePage: NewInvoicePage;
  public readonly planPage: planPage;

  constructor(page: Page, newInvoicePage: NewInvoicePage, planPage: planPage) {
    this.page = page;
    this.newInvoicePage = newInvoicePage;
    this.planPage = planPage;
  }

  async navigateToPlanPage() {
    await test.step('Navigate to Plan Page', async () => {
      await this.newInvoicePage.PLAN_BUTTON.click();
      await expect(this.page).toHaveTitle(this.planPage.title);
    });
  }
}
