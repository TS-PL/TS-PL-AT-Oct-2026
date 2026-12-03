import { test } from '@tests/fixtures';
import { APIResponse } from '@playwright/test';
import { Credentials } from '@tests/resources/enums/Credentials';

// API Documentation: https://api.inv.bg/v3/docs
// API Swagger: https://api.inv.bg/v3/swagger-ui/

test.skip('Basic API request', { tag: '@api' }, async ({ request }) => {
  const requestBody = {
    email: Credentials.USERNAME,
    password: Credentials.PASSWORD,
    domain: 'st2016',
  };

  const response: APIResponse = await request.post('https://api.inv.bg/v3/login/token', {
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    data: requestBody,
  });

  console.log('Request body:', requestBody);
  console.log('Response status:', response.status());
  console.log('Response body:', await response.json());
});

test('Get initial items', { tag: '@api' }, async ({ invBgApi, apiSteps }) => {
  const response: APIResponse = await invBgApi.getItems();
  apiSteps.verifyResponseStatusCode(response, 200);
  apiSteps.verifyElementIsValue(response, '$.total', 0);
});

test(
  'Create new item with all optional fields',
  { tag: '@api' },
  async ({ invBgApi, apiSteps }) => {
    const response: APIResponse = await invBgApi.postItems({
      name: 'Дъвка Турбо',
      price: 0.5,
      quantity_unit: 'гр.',
      currency: 'BGN',
      price_for_quantity: 1,
      is_limited: false,
      catalog_number: 'CH-001',
      account: 'main',
      accounting_batch: 'batch-001',
      outside_id: 12345,
      name_en: 'Scoop',
      tags: ['kitchenware', 'utensil'],
    });
    apiSteps.verifyResponseStatusCode(response, 201);
    apiSteps.verifyElementExists(response, '$.id');

    const itemId = await apiSteps.getElementNumberValue(response, '$.id');
    const responseGetItem: APIResponse = await invBgApi.getItem(itemId);
    apiSteps.verifyResponseStatusCode(responseGetItem, 200);
    apiSteps.verifyElementIsValue(responseGetItem, '$.name', 'Дъвка Турбо');

    invBgApi.patchItem(itemId, 'Дъвка Турбо 2.0');
    apiSteps.verifyResponseStatusCode(responseGetItem, 200);

    const deleteResponse: APIResponse = await invBgApi.deleteItem(itemId);
    apiSteps.verifyResponseStatusCode(deleteResponse, 204);
  },
);

[
  {
    name: 'Сникерс',
    price: 2,
    quantity_unit: 'бр.',
  },
].forEach(({ name, price, quantity_unit }) => {
  test(
    'Create new item with required fields only',
    {
      tag: '@api',
      annotation: [
        { type: 'Scenario ID', description: '1236332' },
        { type: 'name', description: name },
        { type: 'price', description: price.toString() },
        { type: 'quantity_unit', description: quantity_unit },
      ],
    },
    async ({ invBgApi, apiSteps }) => {
      const response: APIResponse = await invBgApi.postItems({
        name: name,
        price: price,
        quantity_unit: quantity_unit,
      });
      apiSteps.verifyResponseStatusCode(response, 201);

      const itemId: number = await apiSteps.getElementNumberValue(response, '$.id');
      const responseGetItem: APIResponse = await invBgApi.getItem(itemId);
      apiSteps.verifyResponseStatusCode(responseGetItem, 200);
      apiSteps.verifyElementIsValue(responseGetItem, '$.id', itemId);
      apiSteps.verifyElementIsValue(responseGetItem, '$.deleted', false);
      apiSteps.verifyElementIsValue(responseGetItem, '$.name', name);
      apiSteps.verifyElementIsValue(responseGetItem, '$.price', price);
      apiSteps.verifyElementIsValue(responseGetItem, '$.currency', 'BGN');

      invBgApi.patchItem(itemId, 'Троен Сникерс');
      apiSteps.verifyResponseStatusCode(responseGetItem, 200);

      const deleteResponse: APIResponse = await invBgApi.deleteItem(itemId);
      apiSteps.verifyResponseStatusCode(deleteResponse, 204);
    },
  );
});

test('Get initial items after creation', { tag: '@api' }, async ({ invBgApi, apiSteps }) => {
  const response: APIResponse = await invBgApi.getItems();
  apiSteps.verifyResponseStatusCode(response, 200);
  apiSteps.verifyElementIsValue(response, '$.total', 0);
});
