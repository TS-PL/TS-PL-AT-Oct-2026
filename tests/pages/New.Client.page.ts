import { Page, BrowserContext, Locator } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';

export default class NewClientPage extends BasePage {
  public readonly ADD_SUCCESS_MESSAGE: string;

  public readonly NAME_INPUT: Locator;
  public readonly SAVE_BUTTON: Locator;
  public readonly MESSAGE_BOX: Locator;
  public readonly CLIENTS_LIST_LINK: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/clients/manage/add';
    this.title = 'Добавяне на клиент - QA Ground';
    this.ADD_SUCCESS_MESSAGE = 'Клиентът е добавен успешно.';

    this.NAME_INPUT = this.page.locator('#name-bg');
    this.SAVE_BUTTON = this.page.locator('.selenium-client-add-submit');
    this.MESSAGE_BOX = this.page.locator('#okmsg');
    this.CLIENTS_LIST_LINK = this.page.getByRole('link', { name: 'Списък клиенти' });
  }
}
