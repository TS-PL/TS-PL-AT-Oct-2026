import { test } from '@tests/fixtures';
import { Page, expect, Locator } from '@playwright/test';
import NewInvoicePage from '@tests/pages/New.Invoice.page';
import PlansPage from '@tests/pages/Plans.page';

export type PlanDetails = {
  scenarioName: string;
  planTitle: string;
  priceText: string;
  limits: string[];
  extraBenefits: string[];
};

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
    await test.step('Navigate to Plans Page via Upgrade Plan link', async () => {
      await this.newInvoicePage.UPGRADE_PLAN_LINK.click();
      await expect(this.page).toHaveURL(this.plansPage.url, { timeout: 15000 });
      await this.page.waitForLoadState('domcontentloaded');
      await expect(this.page).toHaveTitle(this.plansPage.title, { timeout: 20000 });
    });
  }

  async verifyPlanDetails(plan: PlanDetails) {
    await test.step(`Verify plan details for ${plan.scenarioName} (${plan.planTitle})`, async () => {
      const card: Locator = this.plansPage.getPlanCard(plan.planTitle);
      await expect(card).toBeVisible();
      await expect(card).toContainText(plan.planTitle);
      await expect(card).toContainText(plan.priceText);

      for (const limit of plan.limits) {
        await expect(card).toContainText(limit);
      }

      for (const benefit of plan.extraBenefits) {
        await expect(card).toContainText(benefit);
      }
    });
  }
}
