// use the api.automation.spec.ts in the project for reference
// you will need to create new steps and api methods for this scenario, but you can use the existing ones as an example of how to implement them

// scenario :

// create a new client using API request in docs "https://api.inv.bg/v3/docs#tag/clients/operation/postClient", swagger https://api.inv.bg/v3/swagger-ui/#/clients POST /clients
// note you have a request body example in the docs! Use Interfaace for its type. Create the interface in the correct place in your project and import it in your scenario file.
// verify response status
// get the client id from the response of the create request

// get the client details of the client you created "https://api.inv.bg/v3/docs#tag/clients/operation/getClientByID", swagger https://api.inv.bg/v3/swagger-ui/#/clients GET /clients/{id}
// verify response status
// and verify that the created client details are correct, verify as many details as you can

// update the client details with 1 new value of your choice "https://api.inv.bg/v3/docs#tag/clients/operation/patchClientByID", https://api.inv.bg/v3/swagger-ui/#/clients PATCH /clients/{id}
// verify response status

// verify that the client details are updated correctly by getting the client details again
// verify response status
// verify the updated value

// delete the client "https://api.inv.bg/v3/docs#tag/clients/operation/deleteClientByID", https://api.inv.bg/v3/swagger-ui/#/clients DELETE /clients/{id}
// verify response status

import { test } from '@tests/fixtures';
import { APIResponse } from '@playwright/test';
import { Client } from '@tests/interfaces/Client';

test(
  'Client CRUD operations via API',
  { tag: ['@api', '@homework'] },
  async ({ invBgApi, apiSteps }) => {
    const newClient: Client = {
      name: `Фирма ООД ${Date.now()}`,
      town: 'София',
      address: 'Славянска гора 21',
      bulstat: '131071587',
      is_reg_vat: true,
      vat_number: 'BG131071587',
      mol: 'Георги Йорданов',
      is_person: false,
      country: 'България',
      code: `CL-${Date.now()}`,
      office: 'Офис 1',
      delivery_address: 'ул. Климент Охридски 111',
    };

    // 1. Create a new client using API request & verify response status
    const createResponse: APIResponse = await invBgApi.postClient(newClient);
    await apiSteps.verifyResponseStatusCode(createResponse, 201);

    // Get the client id from the response of the create request
    const clientId: number = await apiSteps.getElementNumberValue(createResponse, '$.id');

    // 2. Get the client details of the client you created & verify response status and details
    const getResponse: APIResponse = await invBgApi.getClientById(clientId);
    await apiSteps.verifyResponseStatusCode(getResponse, 200);
    await apiSteps.verifyElementIsValue(getResponse, '$.id', clientId);
    await apiSteps.verifyElementIsValue(getResponse, '$.name', newClient.name);
    await apiSteps.verifyElementIsValue(getResponse, '$.town', newClient.town);
    await apiSteps.verifyElementIsValue(getResponse, '$.address', newClient.address);
    await apiSteps.verifyElementIsValue(getResponse, '$.bulstat', newClient.bulstat);
    await apiSteps.verifyElementIsValue(getResponse, '$.is_reg_vat', newClient.is_reg_vat);
    await apiSteps.verifyElementIsValue(getResponse, '$.vat_number', newClient.vat_number);
    await apiSteps.verifyElementIsValue(getResponse, '$.mol', newClient.mol);
    await apiSteps.verifyElementIsValue(getResponse, '$.is_person', newClient.is_person);
    await apiSteps.verifyElementIsValue(getResponse, '$.country', newClient.country);
    await apiSteps.verifyElementIsValue(getResponse, '$.code', newClient.code);
    await apiSteps.verifyElementIsValue(getResponse, '$.office', newClient.office);
    await apiSteps.verifyElementIsValue(
      getResponse,
      '$.delivery_address',
      newClient.delivery_address,
    );

    // 3. Update the client details with 1 new value of your choice & verify response status
    const updatedTown = 'Пловдив';
    const patchResponse: APIResponse = await invBgApi.patchClientById(clientId, {
      town: updatedTown,
    });
    await apiSteps.verifyResponseStatusCode(patchResponse, 204);

    // 4. Verify that the client details are updated correctly by getting the client details again
    const getUpdatedResponse: APIResponse = await invBgApi.getClientById(clientId);
    await apiSteps.verifyResponseStatusCode(getUpdatedResponse, 200);
    await apiSteps.verifyElementIsValue(getUpdatedResponse, '$.town', updatedTown);

    // 5. Delete the client & verify response status
    const deleteResponse: APIResponse = await invBgApi.deleteClientById(clientId);
    await apiSteps.verifyResponseStatusCode(deleteResponse, 204);
  },
);
