import { test as setup } from '@tests/fixtures';
import { APIResponse } from '@playwright/test';
import { Credentials } from '@tests/resources/enums/Credentials';

setup.only('Api Scenario', { tag: '@api' }, async ({ invBgApi }) => {
  const response: APIResponse = await invBgApi.postGenerateToken(Credentials.USERNAME, Credentials.PASSWORD, Credentials.DOMAIN);
});
