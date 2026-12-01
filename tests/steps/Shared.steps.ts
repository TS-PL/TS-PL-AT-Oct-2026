import { test } from '@tests/fixtures';
import { Page, expect } from '@playwright/test';
import LoginPage from '@tests/pages/Login.page';
import HomePage from '@tests/pages/Home.page';

export default class SharedSteps {
  public readonly page: Page;
  public readonly loginPage: LoginPage;
  public readonly homePage: HomePage;

  constructor(page: Page, loginPage: LoginPage, homePage: HomePage) {
    this.page = page;
    this.loginPage = loginPage;
    this.homePage = homePage;
  }

  async navigateToSite() {
    await test.step('Navigate to Site', async () => {
      await this.page.goto('https://st2016.inv.bg');
      await expect(this.page).toHaveTitle(this.loginPage.title);
    });
  }

  async navigateToSiteWithBaseURL() {
    await test.step('Navigate to Site', async () => {
      await this.page.goto('/');
      await expect(this.page).toHaveTitle(this.loginPage.title);
    });
  }

  async navigateToSiteWithAuthentication() {
    await test.step('Navigate to Site', async () => {
      await this.page.goto('/');
      await expect(this.page).toHaveTitle(this.homePage.title);
    });
  }
}
