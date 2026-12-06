import { Page, BrowserContext, Locator } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';

export default class PlansPage extends BasePage {
  public readonly PLAN_BOX: (planName: string) => Locator;
  public readonly PLAN_PRICE: (planName: string) => Locator;
  public readonly PLAN_FEATURES: (planName: string) => Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/settings/plan';
    this.title = 'Абонамент - QA Ground';

    // the box of one plan, found by the plan name in its heading
    this.PLAN_BOX = (planName: string) => {
      return this.page
        .locator('.plansv2entry')
        .filter({ has: this.page.getByRole('heading', { name: planName, exact: true }) });
    };
    this.PLAN_PRICE = (planName: string) => {
      return this.PLAN_BOX(planName).locator('h4');
    };
    this.PLAN_FEATURES = (planName: string) => {
      return this.PLAN_BOX(planName).locator('.plansv2feature');
    };
  }
}
