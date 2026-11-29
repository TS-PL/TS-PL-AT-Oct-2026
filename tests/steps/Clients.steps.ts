import { expect, Page } from '@playwright/test';
import { faker } from '@faker-js/faker';
import ClientsPage from '@tests/pages/Clients.page';

export default class ClientsSteps {
  private readonly page: Page;
  private readonly clientsPage: ClientsPage;

  constructor(page: Page, clientsPage: ClientsPage) {
    this.page = page;
    this.clientsPage = clientsPage;
  }

  public async verifyOnClientsPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/clients\/manage/);
    await expect(this.page).toHaveTitle(this.clientsPage.title);
  }

  public async ensureClientLimitNotReached(maxClients = 5): Promise<void> {
    const clientRows = this.page.locator('table tbody tr').filter({
      has: this.page.locator('input[type="checkbox"]'),
    });

    while ((await clientRows.count()) >= maxClients) {
      const currentCount = await clientRows.count();
      const firstCheckbox = clientRows.first().locator('input[type="checkbox"]');
      await firstCheckbox.check();
      await this.clientsPage.deleteSelectedButton.click();
      await this.clientsPage.confirmDeleteButton.click();
      await expect.poll(async () => await clientRows.count()).toBeLessThan(currentCount);
    }
  }

  public async openNewClientForm(): Promise<void> {
    await this.clientsPage.addClientButton.click();
    await expect(this.page).toHaveURL(/\/clients\/(manage\/)?(add|new|create)/i);
  }

  public async createClientWithRandomName(): Promise<string> {
    const clientName = `${faker.company.name()} ${faker.string.alphanumeric(5)}`;
    await this.clientsPage.clientNameInput.fill(clientName);
    await this.clientsPage.saveClientButton.click();
    await expect(this.clientsPage.toastMessage).toBeVisible();
    return clientName;
  }

  public async navigateToClientsList(): Promise<void> {
    await this.clientsPage.clientsListLink.click();
    await this.verifyOnClientsPage();
  }

  public async deleteClientByName(clientName: string): Promise<void> {
    const checkbox = this.clientsPage.getClientRowCheckbox(clientName);
    await expect(checkbox).toBeVisible();
    await checkbox.check();
    await this.clientsPage.deleteSelectedButton.click();
    await expect(this.clientsPage.confirmDeleteButton).toBeVisible();
    await this.clientsPage.confirmDeleteButton.click();
    await expect(this.clientsPage.toastMessage).toBeVisible();
    await expect(this.page.locator('tr').filter({ hasText: clientName })).toHaveCount(0);
  }
}
