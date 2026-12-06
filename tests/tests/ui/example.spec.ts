import { test } from '@tests/fixtures';
import { Credentials } from '@tests/resources/enums/Credentials';
import { expect } from '@playwright/test';
//import type PlanPage from '@tests/pages/Plan.page';

/*
  Page Object Model (POM) implementation with fixtures and step definitions.
*/

test(
  'Navigate to New Invoice Page',
  { tag: '@invoice' },
  async ({ sharedSteps, loginSteps, homeSteps }) => {
    await sharedSteps.navigateToSite();
    await loginSteps.login(Credentials.USERNAME, Credentials.PASSWORD);
    await homeSteps.navigateToNewInvoicePage();
  },
);

test(
  'Navigate to Clients Page',
  { tag: '@clients' },
  async ({ sharedSteps, loginSteps, homeSteps }) => {
    await sharedSteps.navigateToSite();
    await loginSteps.login(Credentials.USERNAME, Credentials.PASSWORD);
    await homeSteps.navigateToClientsPage();
  },
);

test(
  'Navigate to Articles Page',
  { tag: '@articles' },
  async ({ sharedSteps, loginSteps, homeSteps }) => {
    await sharedSteps.navigateToSite();
    await loginSteps.login(Credentials.USERNAME, Credentials.PASSWORD);
    await homeSteps.navigateToArticlesPage();
  },
);
//Homework 7 - Scenario 2 - Create new client and delete it
test(
  'Create new client and delete it',
  { tag: '@clients' },
  async ({ sharedSteps, loginSteps, homeSteps, clientsSteps }) => {
    await sharedSteps.navigateToSite();
    await loginSteps.login(Credentials.USERNAME, Credentials.PASSWORD);
    await homeSteps.navigateToClientsPage();
    await clientsSteps.createNewClient();
    await clientsSteps.deleteClient();
  },
);

//Homework 7 - Scenario 1 -  Verify each payment plan (data driven)
const planCases = [
  { name: 'Corporate', key: 'corporatePlan' },
  { name: 'Business', key: 'businessPlan' },
  { name: 'Small Business', key: 'smallBusinessPlan' },
  { name: 'Personal', key: 'personalPlan' },
  { name: 'Free', key: 'freePlan' },
  //as const lets typeScript checks thaat every key exists in PlanPage
] as const;
//For each create one seprrate test per plan
planCases.forEach(({ name, key }) => {
  test(
    `Verify ${name} payment plan`,
    { tag: '@plan' },
    async ({ sharedSteps, loginSteps, homeSteps, newInvoiceSteps, planPage }) => {
      await sharedSteps.navigateToSite();
      await loginSteps.login(Credentials.USERNAME, Credentials.PASSWORD);
      await homeSteps.navigateToNewInvoicePage();
      await newInvoiceSteps.navigateToPlanPage();
      //Checks that every plan has
      const selectedPlan = planPage[key];
      await expect(selectedPlan.tile).toBeVisible();
      await expect(selectedPlan.title).toBeVisible();
      await expect(selectedPlan.price).toBeVisible();
      //Checks that are specific to each plan
      switch (key) {
        case 'corporatePlan': {
          const plan = planPage.corporatePlan;
          await expect(plan.description).toBeVisible();
          await expect(plan.unlimited).toBeVisible();
          await expect(plan.clientsLabel).toBeVisible();
          await expect(plan.invoicesLabel).toBeVisible();
          await expect(plan.employeesLabel).toBeVisible();
          await expect(plan.features.restApi).toBeVisible();
          await expect(plan.features.extraArchive).toBeVisible();
          await expect(plan.features.prioritySupport).toBeVisible();
          await expect(plan.employeesLabel).toBeVisible();
          break;
        }

        case 'businessPlan': {
          const plan = planPage.businessPlan;
          await expect(plan.description).toBeVisible();
          await expect(plan.clients).toBeVisible();
          await expect(plan.invoices).toBeVisible();
          await expect(plan.employees).toBeVisible();
          // await expect(plan.employeesLabel).toBeVisible();
          await expect(plan.features.logo).toBeVisible();
          await expect(plan.features.electronicSignature).toBeVisible();
          break;
        }

        case 'smallBusinessPlan': {
          const plan = planPage.smallBusinessPlan;
          await expect(plan.description).toBeVisible();
          await expect(plan.clients).toBeVisible();
          await expect(plan.invoices).toBeVisible();
          await expect(plan.employees).toBeVisible();
          await expect(plan.features.logo).toBeVisible();
          await expect(plan.features.electronicSignature).toBeVisible();
          break;
        }

        case 'personalPlan': {
          const plan = planPage.personalPlan;
          await expect(plan.description).toBeVisible();
          await expect(plan.clients).toBeVisible();
          await expect(plan.invoices).toBeVisible();
          await expect(plan.employees).toBeVisible();
          await expect(plan.features.logo).toBeVisible();
          break;
        }

        case 'freePlan': {
          const plan = planPage.freePlan;
          await expect(plan.clients).toBeVisible();
          await expect(plan.invoices).toBeVisible();
          await expect(plan.employees).toBeVisible();
          break;
        }
      }
    },
  );
});
