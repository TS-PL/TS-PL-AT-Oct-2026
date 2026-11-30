import { Page, BrowserContext, Locator } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';

export default class PlansPage extends BasePage {
  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://' + 'st2016.inv.bg/settings/plan';

    this.title = 'Абонаментен план - QA Ground'; // Провери в браузъра таба дали е точно това заглавие
  }

  // Намира конкретната колона (карта) на плана по неговото заглавие
  getPlanColumn(planName: string): Locator {
    return this.page
      .locator('div, td')
      .filter({
        has: this.page.getByText(planName, { exact: true }),
      })
      .last();
  }
}
