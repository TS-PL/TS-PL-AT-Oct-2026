import { Page, BrowserContext } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';
import { Locator } from '@playwright/test';

export default class ClientsPage extends BasePage {
  public readonly NEW_CLIENT_BUTTON: Locator;
  public readonly CLIENT_NAME_INPUT: Locator;
  public readonly CREATE_CLIENT_BUTTON: Locator;
  public readonly SUCCESS_MESSAGE: Locator;
  public readonly CLIENTS_LIST: Locator;
  public readonly DELETE_CLIENT_BUTTON: Locator;
  public readonly DELETE_SUCCESS_MESSAGE: Locator;
  public readonly NEW_CLIENT_DISPLAYED_NAME: (name: string) => Locator;
  public readonly CLIENT_CHECKBOX: (name: string) => Locator;
  public readonly DELETE_CONFIRMATION_BUTTON: Locator;
  public readonly CLIENT_ROW: (name: string) => Locator;
  public readonly CLIENT_CHECKBOXES: Locator;
  public readonly NEW_CLIENT_HEADING: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/clients/manage/';
    this.title = 'Клиенти - QA Ground';

    this.NEW_CLIENT_HEADING = this.page.getByRole('heading', { name: 'Нов клиент' });
    this.NEW_CLIENT_BUTTON = this.page.getByText('Нов клиент', { exact: true });
    this.CLIENT_NAME_INPUT = this.page.getByRole('textbox', { name: 'Име:' });
    this.CREATE_CLIENT_BUTTON = this.page.getByRole('button', {
      name: 'Създай клиент и отвори профила',
    });
    this.SUCCESS_MESSAGE = this.page.getByText('Клиентът е добавен успешно.', { exact: true });

    this.CLIENTS_LIST = this.page.getByRole('link', { name: 'Списък клиенти' });
    this.DELETE_CLIENT_BUTTON = this.page.getByRole('link', { name: 'Изтрий' });

    this.DELETE_SUCCESS_MESSAGE = this.page.getByText('Избраните клиенти бяха изтрити успешно.', {
      exact: true,
    });
    this.NEW_CLIENT_DISPLAYED_NAME = (name: string) => this.page.getByRole('heading', { name });
    this.CLIENT_CHECKBOX = (name: string) =>
      this.page.getByRole('row', { name }).getByRole('checkbox');
    this.DELETE_CONFIRMATION_BUTTON = this.page.getByRole('button', { name: 'Изтрий' });
    this.CLIENT_ROW = (name: string) => this.page.getByRole('row', { name });

    this.CLIENT_CHECKBOXES = this.page.locator(`tr:not(#headrow) input[type='checkbox']`);
  }
}
