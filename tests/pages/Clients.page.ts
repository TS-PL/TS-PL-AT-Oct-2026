import { Page, BrowserContext, Locator } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';

export default class ClientsPage extends BasePage {
  public readonly NEW_CLIENT_BUTTON: Locator;
  public readonly CLIENT_NAME_INPUT: Locator;
  public readonly SAVE_BUTTON: Locator;
  public readonly SUCCESS_MESSAGE: Locator;
  public readonly CLIENTS_LIST_BUTTON: Locator;
  public readonly DELETE_BUTTON: Locator;
  public readonly CLIENT_ROWS: Locator;
  public readonly FIRST_CLIENT_CHECKBOX: Locator;
  public readonly CONFIRM_DELETE_BUTTON: Locator;

  public readonly getClientCheckbox = (clientName: string): Locator =>
    this.page.locator('tr', { hasText: clientName }).locator('input[name="client[]"]');

  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/clients/manage/';
    this.title = 'Клиенти - QA Ground';

    this.NEW_CLIENT_BUTTON = this.page.getByRole('link', { name: 'Нов клиент' });
    this.CLIENT_NAME_INPUT = this.page.getByRole('textbox', { name: 'Име:' });
    this.SAVE_BUTTON = this.page.getByRole('button', { name: 'Създай клиент и отвори профила' });
    this.SUCCESS_MESSAGE = this.page.locator('#okmsg');
    this.CLIENTS_LIST_BUTTON = this.page.getByRole('link', { name: 'обратно в клиенти' });
    this.DELETE_BUTTON = this.page.getByRole('link', { name: 'Изтрий' });
    this.CLIENT_ROWS = this.page
      .locator('tr')
      .filter({ has: this.page.locator('input[name="client[]"]') });
    this.FIRST_CLIENT_CHECKBOX = this.page.locator('input[name="client[]"]').first();
    this.CONFIRM_DELETE_BUTTON = this.page.getByRole('button', { name: 'Изтрий' });
  }
}
