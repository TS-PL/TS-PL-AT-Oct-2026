import { Page, BrowserContext, Locator } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';

export default class ClientsPage extends BasePage {
  public readonly DELETE_SUCCESS_MESSAGE: string;

  public readonly NEW_CLIENT_BUTTON: Locator;
  public readonly CLIENT_CHECKBOX: (clientName: string) => Locator;
  public readonly DELETE_BUTTON: Locator;
  public readonly CONFIRM_DELETE_BUTTON: Locator;
  public readonly MESSAGE_BOX: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/clients/manage/';
    this.title = 'Клиенти - QA Ground';
    this.DELETE_SUCCESS_MESSAGE = 'Избраните клиенти бяха изтрити успешно.';

    this.NEW_CLIENT_BUTTON = this.page.getByRole('link', { name: 'Нов клиент' });
    this.CLIENT_CHECKBOX = (clientName: string) => {
      return this.page.getByRole('row', { name: clientName }).getByRole('checkbox');
    };
    this.DELETE_BUTTON = this.page.locator('#cl_delbtn');
    this.CONFIRM_DELETE_BUTTON = this.page.locator('#submit-clients-delete');
    this.MESSAGE_BOX = this.page.locator('#okmsg');
  }
}
