import { test } from '@tests/fixtures';
import { APIResponse } from '@playwright/test';
import { faker } from '@faker-js/faker';

// Note: In order for client creation to work no deleted client with the same IBAN must exist in the system.
// Either use faker to generate random IBANs or remove deleted clients with the same IBAN manually here: https://st2016.inv.bg/clients/deleted

test(`Create and Delete Client`, { tag: '@homework-08' }, async ({ invBgApi, apiSteps }) => {
  const originalClientName = faker.company.name();
  const iban = 'BG' + faker.string.numeric({ length: 12 }); // generates IBAN like "BG112233445566"

  let response: APIResponse = await invBgApi.createClient(originalClientName, iban);
  await apiSteps.verifyResponseStatusCode(response, 201);
  const id: number = await apiSteps.getElementNumberValue(response, '$.id');

  response = await invBgApi.getClient(id);
  await apiSteps.verifyResponseStatusCode(response, 200);
  await apiSteps.verifyElementIsValue(response, '$.name', originalClientName);

  const updatedClientName = `${originalClientName} Updated`;
  response = await invBgApi.patchClient(id, updatedClientName);
  await apiSteps.verifyResponseStatusCode(response, 204);

  response = await invBgApi.getClient(id);
  await apiSteps.verifyResponseStatusCode(response, 200);
  await apiSteps.verifyElementIsValue(response, '$.name', updatedClientName);

  response = await invBgApi.deleteClient(id);
  await apiSteps.verifyResponseStatusCode(response, 204);
});
