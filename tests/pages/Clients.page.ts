import { Page, BrowserContext, Locator } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';

export default class ClientsPage extends BasePage {
  public readonly addClientButton: Locator;
  public readonly clientNameInput: Locator;
  public readonly saveClientButton: Locator;
  public readonly clientsListLink: Locator;
  public readonly deleteSelectedButton: Locator;
  public readonly confirmDeleteButton: Locator;
  public readonly toastMessage: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/clients/manage/';
    this.title = 'Клиенти - QA Ground';

    this.addClientButton = this.page.getByRole('link', { name: /нов клиент/i });
    this.clientNameInput = this.page
      .locator('input[name*="name"], #firm_name, input[type="text"]')
      .first();
    this.saveClientButton = this.page.getByRole('button', { name: /запази/i });
    this.clientsListLink = this.page.getByRole('link', { name: /списък с клиенти/i });
    this.deleteSelectedButton = this.page
      .locator('button:text-is("Изтрий"), a:text-is("Изтрий"), input[value="Изтрий"]')
      .first();
    this.confirmDeleteButton = this.page
      .getByRole('button', { name: /да|потвърди|изтрий|ok/i })
      .last();
    this.toastMessage = this.page
      .locator('.alert, .flash, .notification, .toast, [role="alert"]')
      .first();
  }

  public getClientRowCheckbox = (clientName: string): Locator => {
    return this.page
      .locator('tr')
      .filter({ hasText: clientName })
      .locator('input[type="checkbox"]')
      .first();
  };
}
