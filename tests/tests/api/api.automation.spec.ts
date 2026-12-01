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

  console.log('Response status:', response.status());
  console.log('Response body:', await response.json());
});

test.only('Api Scenario', { tag: '@api' }, async ({ invBgApi }) => {
    const response: APIResponse = await invBgApi.postGenerateToken(
      Credentials.USERNAME,
      Credentials.PASSWORD,
      Credentials.DOMAIN,
    );
});
