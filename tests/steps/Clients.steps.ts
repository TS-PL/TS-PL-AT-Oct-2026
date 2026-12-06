import { test } from '@tests/fixtures';
import { Page, expect } from '@playwright/test';
import ClientsPage from '@tests/pages/Clients.page';
import NewClientPage from '@tests/pages/New.Client.page';

export default class ClientsSteps {
  public readonly page: Page;
  public readonly clientsPage: ClientsPage;
  public readonly newClientPage: NewClientPage;

  constructor(page: Page, clientsPage: ClientsPage, newClientPage: NewClientPage) {
    this.page = page;
    this.clientsPage = clientsPage;
    this.newClientPage = newClientPage;
  }

  async clickNewClientButton() {
    await test.step('Click "Нов клиент"', async () => {
      await this.clientsPage.NEW_CLIENT_BUTTON.click();
      await expect(this.page).toHaveTitle(this.newClientPage.title);
    });
  }

  async createClient(clientName: string) {
    await test.step(`Create client ${clientName}`, async () => {
      await this.newClientPage.NAME_INPUT.fill(clientName);
      await this.newClientPage.SAVE_BUTTON.click();
      // the client is saved
      await expect.soft(this.newClientPage.MESSAGE_BOX).toHaveText(this.newClientPage.ADD_SUCCESS_MESSAGE);
    });
  }

  async navigateToClientsList() {
    await test.step('Click "Списък клиенти"', async () => {
      await this.newClientPage.CLIENTS_LIST_LINK.click();
      await expect(this.page).toHaveTitle(this.clientsPage.title);
    });
  }

  async deleteClient(clientName: string) {
    await test.step(`Delete client ${clientName}`, async () => {
      await this.clientsPage.CLIENT_CHECKBOX(clientName).check();
      await this.clientsPage.DELETE_BUTTON.click();
      await this.clientsPage.CONFIRM_DELETE_BUTTON.click();
      // the client is deleted
      await expect.soft(this.clientsPage.MESSAGE_BOX).toHaveText(this.clientsPage.DELETE_SUCCESS_MESSAGE);
    });
  }
}
