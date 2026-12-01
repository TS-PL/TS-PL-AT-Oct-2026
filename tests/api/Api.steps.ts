import { test, expect, APIResponse } from '@playwright/test';
import InvBgApi from '@tests/api/Inv.bg.api';
import jp from 'jsonpath';

export default class ApiSteps {
  private invBgApi: InvBgApi;

  constructor(invBgApi: InvBgApi) {
    this.invBgApi = invBgApi;
  }

  async getElementValue(response: APIResponse, jsonPath: string): Promise<any> {
    test.step(`Get element value: ${jsonPath}`, async () => {
        
    });
  }
}
