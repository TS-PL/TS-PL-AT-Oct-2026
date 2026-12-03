import { test as setup } from '@tests/fixtures';
import { APIResponse } from '@playwright/test';
import { Credentials } from '@tests/resources/enums/Credentials';

setup.only('Generate API Token', { tag: '@setup' }, async ({ invBgApi, apiSteps }) => {
  const response: APIResponse = await invBgApi.postGenerateToken(Credentials.USERNAME, Credentials.PASSWORD, Credentials.DOMAIN);
  apiSteps.verifyResponseStatusCode(response, 200);
  const token: string = await apiSteps.getElementStringValue(response, '$.token');
  process.env.API_TOKEN = token;
});
