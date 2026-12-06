import { Page, BrowserContext } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';
import { Locator } from '@playwright/test';

export default class NewInvoicePage extends BasePage {
  public readonly PLAN_BUTTON: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/invoices/new';
    this.title = 'Нова фактура - QA Ground';
    
    this.PLAN_BUTTON = this.page.getByRole('link', { name: 'Преминете на по-висок план' });
  }
}
