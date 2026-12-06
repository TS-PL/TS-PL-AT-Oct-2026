import { test } from '@tests/fixtures';
import { Page, expect } from '@playwright/test';
import NewInvoicePage from '@tests/pages/New.Invoice.page';
import PlansPage from '@tests/pages/Plans.page';

export default class PlansSteps {
  public readonly page: Page;
  public readonly newInvoicePage: NewInvoicePage;
  public readonly plansPage: PlansPage;

  constructor(page: Page, newInvoicePage: NewInvoicePage, plansPage: PlansPage) {
    this.page = page;
    this.newInvoicePage = newInvoicePage;
    this.plansPage = plansPage;
  }

  async navigateToPlansPage() {
    await test.step('Click "Преминете на по-висок план"', async () => {
      await this.newInvoicePage.UPGRADE_PLAN_LINK.click();
      await expect(this.page).toHaveTitle(this.plansPage.title);
    });
  }

  async verifyPlanDetails(planName: string, price: string, benefits: string[], otherBenefits: string[]) {
    await test.step(`Verify plan ${planName}`, async () => {
      // the plan box is on the page
      await expect(this.plansPage.PLAN_BOX(planName)).toBeVisible();
      // the price of the plan is correct
      await expect.soft(this.plansPage.PLAN_PRICE(planName)).toHaveText(price);
      // clients, invoices and employees are correct
      for (const benefit of benefits) {
        await expect.soft(this.plansPage.PLAN_BOX(planName)).toContainText(benefit);
      }
      // other benefits like logo and signature are correct
      await expect.soft(this.plansPage.PLAN_FEATURES(planName)).toHaveText(otherBenefits);
    });
  }
}
