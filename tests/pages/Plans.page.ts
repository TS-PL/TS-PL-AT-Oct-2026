import { Page, BrowserContext, Locator } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';

export default class PlansPage extends BasePage {
  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://' + 'st2016.inv.bg/settings/plan';

    this.title = 'Абонаментен план - QA Ground';
  }

  getPlanColumn(planName: string): Locator {
    return this.page.locator('.plansv2container').filter({
      has: this.page.locator('h3').getByText(planName, { exact: true }),
    });
  }
}
