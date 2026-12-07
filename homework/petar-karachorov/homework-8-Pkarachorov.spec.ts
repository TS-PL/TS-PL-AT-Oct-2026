import { randomInt } from 'node:crypto';
import { expect } from '@playwright/test';
import type { ClientRequest } from '@tests/api/ClientRequest';
import InvBgApi from '@tests/api/Inv.bg.api';
import { test } from '@tests/fixtures';
import { Credentials } from '@tests/resources/enums/Credentials';

test.use({ trace: 'off' });

// use the api.automation.spec.ts in the project for reference
// you will need to create new steps and api methods for this scenario, but you can use the existing ones as an example of how to implement them

// scenario :
test(
  'Create, update and delete a client',
  { tag: '@api' },
  async ({ invBgApi: authApi, apiSteps }) => {
    const invBgApi = await test.step('Authenticate with the API', async () => {
      const response = await authApi.postGenerateToken(
        Credentials.USERNAME,
        Credentials.PASSWORD,
        Credentials.DOMAIN,
        { logDetails: false },
      );
      expect(response.status()).toBe(200);
      const token = await apiSteps.getElementStringValue(response, '$.token');
      return new InvBgApi(authApi.request, token);
    });

    // create a new client using API request in docs "https://api.inv.bg/v3/docs#tag/clients/operation/postClient", swagger https://api.inv.bg/v3/swagger-ui/#/clients POST /clients
    // note you have a request body example in the docs! Use Interfaace for its type. Create the interface in the correct place in your project and import it in your scenario file.
    // verify response status
    // get the client id from the response of the create request
    const suffix = randomInt(100_000_000_000, 1_000_000_000_000).toString();
    const client: ClientRequest = {
      name: `Homework 08 test client ${suffix}`,
      town: 'София',
      address: 'ул. Тестова 1',
      bulstat: suffix,
      is_person: false,
      is_reg_vat: false,
      code: `HW08-${suffix}`,
    };

    const clientId = await test.step('Create a test client', async () => {
      const response = await invBgApi.postClient(client);
      expect(response.status()).toBe(201);
      return apiSteps.getElementNumberValue(response, '$.id');
    });

    try {
      // get the client details of the client you created "https://api.inv.bg/v3/docs#tag/clients/operation/getClientByID", swagger https://api.inv.bg/v3/swagger-ui/#/clients GET /clients/{id}
      // verify response status
      // and verify that the created client details are correct, verify as many details as you can
      await test.step('Check the new client details', async () => {
        const response = await invBgApi.getClient(clientId);
        expect(response.status()).toBe(200);
        expect(await response.json()).toMatchObject({ ...client, id: clientId, deleted: false });
      });

      // update the client details with 1 new value of your choice "https://api.inv.bg/v3/docs#tag/clients/operation/patchClientByID", https://api.inv.bg/v3/swagger-ui/#/clients PATCH /clients/{id}
      // verify response status
      const newAddress = 'ул. Тестова 2';
      await test.step('Update the client address', async () => {
        const response = await invBgApi.patchClient(clientId, newAddress);
        expect(response.status()).toBe(204);
      });

      // verify that the client details are updated correctly by getting the client details again
      // verify response status
      // verify the updated value
      await test.step('Check the updated address', async () => {
        const response = await invBgApi.getClient(clientId);
        expect(response.status()).toBe(200);
        expect(await response.json()).toMatchObject({ id: clientId, address: newAddress });
      });
    } finally {
      // delete the client "https://api.inv.bg/v3/docs#tag/clients/operation/deleteClientByID", https://api.inv.bg/v3/swagger-ui/#/clients DELETE /clients/{id}
      // verify response status
      await test.step('Delete the test client', async () => {
        const response = await invBgApi.deleteClient(clientId);
        expect.soft(response.status()).toBe(204);
      });
    }
  },
);
