import { expect, Page } from '@playwright/test';
import HomePage from '@tests/pages/Home.page';
import ClientsPage from '@tests/pages/Clients.page';

export default class ClientsSteps {
  private readonly page: Page;
  private readonly homePage: HomePage;
  private readonly clientsPage: ClientsPage;

  constructor(page: Page, homePage: HomePage, clientsPage: ClientsPage) {
    this.page = page;
    this.homePage = homePage;
    this.clientsPage = clientsPage;
  }

  async navigateToClients(): Promise<void> {
    await this.homePage.CLIENTS_BUTTON.click();
    await expect(this.page).toHaveURL(this.clientsPage.url);
    await expect(this.page).toHaveTitle(this.clientsPage.title);
  }

  async ensureClientSlotAvailable(): Promise<void> {
    const clientsCount = await this.clientsPage.CLIENT_ROWS.count();
    if (clientsCount >= 5) {
      await this.clientsPage.FIRST_CLIENT_CHECKBOX.check();
      await this.clientsPage.DELETE_BUTTON.click();
      await this.clientsPage.CONFIRM_DELETE_BUTTON.click();
      await expect(this.clientsPage.SUCCESS_MESSAGE).toBeVisible();
    }
  }

  async navigateToNewClient(): Promise<void> {
    await this.clientsPage.NEW_CLIENT_BUTTON.click();
    await expect(this.page).toHaveURL(/clients\/manage\/add/);
  }

  async createNewClient(clientName: string): Promise<void> {
    await this.clientsPage.CLIENT_NAME_INPUT.fill(clientName);
    await this.clientsPage.SAVE_BUTTON.click();
    await expect(this.page).toHaveURL(/clients\/manage\/view/);
    await expect(this.clientsPage.SUCCESS_MESSAGE).toBeVisible();
  }

  async navigateToClientsList(): Promise<void> {
    await this.clientsPage.CLIENTS_LIST_BUTTON.click();
    await expect(this.page).toHaveURL('https://' + 'st2016.inv.bg/clients/manage');
  }

  async deleteClientByName(clientName: string): Promise<void> {
    await this.clientsPage.getClientCheckbox(clientName).check();
    await this.clientsPage.DELETE_BUTTON.click();
    await this.clientsPage.CONFIRM_DELETE_BUTTON.click();
    await expect(this.clientsPage.SUCCESS_MESSAGE).toBeVisible();
  }
}
