import { test } from '@tests/fixtures';
import { Page, expect } from '@playwright/test';
import ClientsPage from '@tests/pages/Clients.page';
import ClientsAddPage from '@tests/pages/Client.Add.page';
import ClientsDetailsPage from '@tests/pages/Client.Details.page';

export default class ClientsSteps {
  public readonly page: Page;
  public readonly clientsPage: ClientsPage;
  public readonly clientsAddPage: ClientsAddPage;
  public readonly clientsDetailsPage: ClientsDetailsPage;

  constructor(
    page: Page,
    clientsPage: ClientsPage,
    clientsAddPage: ClientsAddPage,
    clientsDetailsPage: ClientsDetailsPage,
  ) {
    this.page = page;
    this.clientsPage = clientsPage;
    this.clientsAddPage = clientsAddPage;
    this.clientsDetailsPage = clientsDetailsPage;
  }

  async navigateToClientAddPage() {
    await test.step('Navigate New Client Page', async () => {
      await this.clientsPage.NEW_CLIENT_BUTTON.click();
      await expect(this.page, 'Verify page title').toHaveTitle(this.clientsAddPage.title);
    });
  }

  async createClient(clientName: string) {
    await test.step('Create New Client', async () => {
      await this.clientsAddPage.CLIENT_NAME_INPUT.fill(clientName);
      await this.clientsAddPage.SAVE_BUTTON.click();
      await expect(this.clientsDetailsPage.MESSAGE_BOX, 'Verify success message').toHaveText(
        this.clientsDetailsPage.SUCCESS_MESSAGE,
      );
    });
  }

  async deleteClient(clientName: string) {
    await test.step('Delete Client', async () => {
      await this.clientsPage.CLIENT_CHECKBOX(clientName).check();
      await this.clientsPage.DELETE_CLIENT_BUTTON.click();
      await this.clientsPage.DELETE_CONFIRM_BUTTON.click();
      await expect(this.clientsPage.MESSAGE_BOX, 'Verify success message').toHaveText(
        this.clientsPage.SUCCESS_MESSAGE,
      );
    });
  }
}
