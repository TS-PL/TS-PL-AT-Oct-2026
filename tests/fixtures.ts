import { test as baseTest } from '@playwright/test';

// UI Fixtures
import LoginPage from '@tests/pages/Login.page';
import HomePage from '@tests/pages/Home.page';
import NewInvoicePage from '@tests/pages/New.Invoice.page';
import ClientsPage from '@tests/pages/Clients.page';
import ClientAddPage from '@tests/pages/Client.Add.page';
import ClientDetailsPage from '@tests/pages/Client.Details.page';
import ArticlesPage from '@tests/pages/Articles.page';
import DocumentsPage from '@tests/pages/Documents.page';
import SettingsPlanPage from '@tests/pages/Settings.Plan.page';

import SharedSteps from '@tests/steps/Shared.steps';
import LoginSteps from '@tests/steps/Login.steps';
import HomeSteps from '@tests/steps/Home.steps';
import ClientsSteps from '@tests/steps/Clients.steps';
import NewInvoiceSteps from '@tests/steps/New.Invoice.steps';
import DocumentSteps from '@tests/steps/Document.steps';
import SettingsPlanSteps from '@tests/steps/Settings.Plan.steps';

// API Fixtures
import InvBgApi from '@tests/api/Inv.bg.api';
import ApiSteps from '@tests/steps/Api.steps';

type MyFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  newInvoicePage: NewInvoicePage;
  clientsPage: ClientsPage;
  clientAddPage: ClientAddPage;
  clientDetailsPage: ClientDetailsPage;
  articlesPage: ArticlesPage;
  documentsPage: DocumentsPage;
  settingsPlanPage: SettingsPlanPage;

  sharedSteps: SharedSteps;
  loginSteps: LoginSteps;
  homeSteps: HomeSteps;
  clientsSteps: ClientsSteps;
  newInvoiceSteps: NewInvoiceSteps;
  documentSteps: DocumentSteps;
  settingsPlanSteps: SettingsPlanSteps;

  invBgApi: InvBgApi;
  apiSteps: ApiSteps;
};

export const test = baseTest.extend<MyFixtures>({
  loginPage: async ({ page, context }, use) => {
    await use(new LoginPage(page, context));
  },
  homePage: async ({ page, context }, use) => {
    await use(new HomePage(page, context));
  },
  newInvoicePage: async ({ page, context }, use) => {
    await use(new NewInvoicePage(page, context));
  },
  clientsPage: async ({ page, context }, use) => {
    await use(new ClientsPage(page, context));
  },
  clientAddPage: async ({ page, context }, use) => {
    await use(new ClientAddPage(page, context));
  },
  clientDetailsPage: async ({ page, context }, use) => {
    await use(new ClientDetailsPage(page, context));
  },
  articlesPage: async ({ page, context }, use) => {
    await use(new ArticlesPage(page, context));
  },
  documentsPage: async ({ page, context }, use) => {
    await use(new DocumentsPage(page, context));
  },
  settingsPlanPage: async ({ page, context }, use) => {
    await use(new SettingsPlanPage(page, context));
  },

  sharedSteps: async ({ page, loginPage, homePage }, use) => {
    await use(new SharedSteps(page, loginPage, homePage));
  },
  loginSteps: async ({ page, loginPage, homePage }, use) => {
    await use(new LoginSteps(page, loginPage, homePage));
  },
  homeSteps: async (
    { page, loginPage, homePage, newInvoicePage, clientsPage, articlesPage, documentsPage },
    use,
  ) => {
    await use(
      new HomeSteps(
        page,
        loginPage,
        homePage,
        newInvoicePage,
        clientsPage,
        articlesPage,
        documentsPage,
      ),
    );
  },
  clientsSteps: async ({ page, clientsPage, clientAddPage, clientDetailsPage }, use) => {
    await use(new ClientsSteps(page, clientsPage, clientAddPage, clientDetailsPage));
  },
  newInvoiceSteps: async ({ page, newInvoicePage, settingsPlanPage }, use) => {
    await use(new NewInvoiceSteps(page, newInvoicePage, settingsPlanPage));
  },
  documentSteps: async ({ page, documentsPage }, use) => {
    await use(new DocumentSteps(page, documentsPage));
  },
  settingsPlanSteps: async ({ page, settingsPlanPage }, use) => {
    await use(new SettingsPlanSteps(page, settingsPlanPage));
  },

  invBgApi: async ({ request }, use) => {
    await use(new InvBgApi(request));
  },
  apiSteps: async ({ invBgApi }, use) => {
    await use(new ApiSteps(invBgApi));
  },
});
