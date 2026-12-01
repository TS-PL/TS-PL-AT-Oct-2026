import { test } from '@tests/fixtures';

[
  {
    info: 'pdf',
    fileName: 'empty.pdf',
  },
  {
    info: 'doc',
    fileName: 'empty.doc',
  },
  {
    info: 'jpeg',
    fileName: 'empty.jpeg',
  },
].forEach(({ info, fileName }) => {
  test(
    `Upload Document file Type: ${info}`,
    {
      tag: '@upload',
      annotation: [
        { type: 'Scenario ID', description: '1236332' },
        { type: 'information', description: 'This scenrio is important because...' },
      ],
    },
    async ({ sharedSteps, homeSteps, documentSteps }) => {
      await sharedSteps.navigateToSiteWithAuthentication();
      await homeSteps.navigateToDocumentsPage();
      await documentSteps.clickUploadDocumentButton();
      await documentSteps.uploadFile(fileName);
      await documentSteps.deleteFile(fileName);
    },
  );
});
