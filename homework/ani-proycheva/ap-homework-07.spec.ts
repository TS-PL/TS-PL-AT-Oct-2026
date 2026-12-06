import { test } from '@tests/fixtures';
import { Credentials } from '@tests/resources/enums/Credentials';
import { faker } from '@faker-js/faker';

// scenario 1 - check the details of each plan
// note: the site shows prices only in € now, there is no price in лв.
[
  {
    planName: 'Корпоративен',
    price: 'по договаряне',
    benefits: ['неограничени', 'клиенти', 'фактури', 'служители'],
    otherBenefits: ['REST API за достъп', 'допълнително архивиране', 'приоритетен support'],
  },
  {
    planName: 'Бизнес',
    price: '28 €/месец',
    benefits: ['1000 клиента', '1000 фактури/месец', '25 служителя'],
    otherBenefits: ['с Ваше лого', 'с електронен подпис'],
  },
  {
    planName: 'Малък бизнес',
    price: '8 €/месец',
    benefits: ['150 клиента', '150 фактури/месец', '10 служителя'],
    otherBenefits: ['с Ваше лого', 'с електронен подпис'],
  },
  {
    planName: 'Персонален',
    price: '4 €/месец',
    benefits: ['15 клиента', '15 фактури/месец', '1 служителя'],
    otherBenefits: ['с Ваше лого'],
  },
  {
    planName: 'Безплатен',
    price: '0 €/месец',
    benefits: ['5 клиента', '5 фактури/месец', '1 служителя'],
    otherBenefits: [],
  },
].forEach(({ planName, price, benefits, otherBenefits }) => {
  test(`Check plan details - ${planName}`, async ({ sharedSteps, loginSteps, homeSteps, plansSteps }) => {
    await sharedSteps.navigateToSite();
    await loginSteps.login(Credentials.USERNAME, Credentials.PASSWORD);
    await homeSteps.navigateToNewInvoicePage();
    await plansSteps.navigateToPlansPage();
    await plansSteps.verifyPlanDetails(planName, price, benefits, otherBenefits);
  });
});

// scenario 2 - create a client and delete it
test('Create and delete client', async ({ sharedSteps, loginSteps, homeSteps, clientsSteps }) => {
  const clientName = faker.company.name();

  await sharedSteps.navigateToSite();
  await loginSteps.login(Credentials.USERNAME, Credentials.PASSWORD);
  await homeSteps.navigateToClientsPage();
  await clientsSteps.clickNewClientButton();
  await clientsSteps.createClient(clientName);
  await clientsSteps.navigateToClientsList();
  await clientsSteps.deleteClient(clientName);
});
