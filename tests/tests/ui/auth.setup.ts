import { test as setup } from '@tests/fixtures';
import { Credentials } from '@tests/resources/enums/Credentials';

setup('Authentication Setup', { tag: '@setup' }, async ({ sharedSteps, loginSteps, homeSteps }) => {
  await sharedSteps.navigateToSiteWithBaseURL();
  await loginSteps.login(Credentials.USERNAME, Credentials.PASSWORD);
  await homeSteps.saveAuthenticationState();
});
