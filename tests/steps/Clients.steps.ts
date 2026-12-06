import { test } from '@tests/fixtures';
import { Page, expect } from '@playwright/test';
import ClientsPage from '@tests/pages/Clients.page';
import { faker } from '@faker-js/faker';

export default class ClientsSteps {
  public readonly page: Page;
  public readonly clientsPage: ClientsPage;
  private clientName = '';

  constructor(page: Page, clientsPage: ClientsPage) {
    this.page = page;
    this.clientsPage = clientsPage;
  }

  async createNewClient() {
    await test.step('Create New Client and verify it is visible', async () => {
      //5 clients are allowed, so if there are already 5 clients, delete one before creating a new one
      await this.deleteClientIfLimitReached();
      //Open the "New Client" form and verify we are on it
      await this.clientsPage.NEW_CLIENT_BUTTON.click();
      await expect(this.clientsPage.NEW_CLIENT_HEADING).toBeVisible();
      //Generate a random client name, fill it in, create the client
      this.clientName = faker.person.fullName();
      await this.clientsPage.CLIENT_NAME_INPUT.fill(this.clientName);
      await this.clientsPage.CREATE_CLIENT_BUTTON.click();
      //Verify success message is visible and the new client name is displayed on clients profile page
      await expect(this.clientsPage.SUCCESS_MESSAGE).toBeVisible();
      await expect(this.clientsPage.NEW_CLIENT_DISPLAYED_NAME(this.clientName)).toBeVisible();
      //Navigate back to the clients list and verify the new client is in the list
      await this.clientsPage.CLIENTS_LIST.click();
      await expect(this.page).toHaveTitle(this.clientsPage.title);
      await expect(this.clientsPage.CLIENT_ROW(this.clientName)).toBeVisible();
    });
  }

  async deleteClient() {
    await test.step('Delete Client and verify it is not visible', async () => {
      //Select the checkbox for the client we just created, click delete
      await this.clientsPage.CLIENT_CHECKBOX(this.clientName).check();
      await this.clientsPage.DELETE_CLIENT_BUTTON.click();
      //Confirm in message box
      await expect(this.clientsPage.DELETE_CONFIRMATION_BUTTON).toBeVisible();
      await this.clientsPage.DELETE_CONFIRMATION_BUTTON.click();
      await expect(this.clientsPage.DELETE_SUCCESS_MESSAGE).toBeVisible();
      //Verify the client is no longer in the list
      await expect(this.clientsPage.CLIENT_ROW(this.clientName)).toHaveCount(0);
    });
  }

  async deleteClientIfLimitReached() {
    await test.step('Delete one client if the limit of 5 is reached', async () => {
      //Verify we are on the clients page
      await expect(this.page).toHaveTitle(this.clientsPage.title);
      //CLIENT_CHECKBOXES count all checkboxes in the clients list, excluding the header row.
      const clientCount = await this.clientsPage.CLIENT_CHECKBOXES.count();
      //If there are 5 or more clients, delete the first one in the list to make room for a new client
      if (clientCount >= 5) {
        await this.clientsPage.CLIENT_CHECKBOXES.first().check();
        await this.clientsPage.DELETE_CLIENT_BUTTON.click();
        await expect(this.clientsPage.DELETE_CONFIRMATION_BUTTON).toBeVisible();
        await this.clientsPage.DELETE_CONFIRMATION_BUTTON.click();
        await expect(this.clientsPage.DELETE_SUCCESS_MESSAGE).toBeVisible();
      }
    });
  }
}
