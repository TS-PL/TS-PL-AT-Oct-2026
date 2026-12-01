import { test } from '@tests/fixtures';
import { Page, expect } from '@playwright/test';
import NewInvoicePage from '@tests/pages/New.Invoice.page';
import PlansPage from '@tests/pages/Plans.page';

export type PlanDetails = {
  name: string;
  cost: string;
  subtitle: string;
  clients: string;
  invoices: string;
  employees: string;
  extras: string[];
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

  async navigateToPlansFromNewInvoice(): Promise<void> {
    await test.step('Navigate to Plans page from New Invoice', async () => {
      await this.page.getByRole('link', { name: 'Нова Фактура' }).first().click();
      await expect(this.page).toHaveURL(this.newInvoicePage.url);

      await this.newInvoicePage.UPGRADE_PLAN_LINK.click();
      await expect(this.page).toHaveURL(this.plansPage.url);
    });
  }

  async verifyPlanDetails(plan: PlanDetails): Promise<void> {
    await test.step(`Verify details for plan: ${plan.name}`, async () => {
      const planCard = this.plansPage.getPlanColumn(plan.name);

      await expect(planCard).toContainText(plan.name);
      await expect(planCard).toContainText(plan.cost);
      await expect(planCard).toContainText(plan.subtitle);
      await expect(planCard).toContainText(plan.clients);
      await expect(planCard).toContainText(plan.invoices);
      await expect(planCard).toContainText(plan.employees);

      for (const extra of plan.extras) {
        await expect(planCard).toContainText(extra);
      }
    });
  }
}
