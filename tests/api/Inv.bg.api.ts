import { APIRequestContext, APIResponse } from '@playwright/test';
import Logger from '@tests/api/Logger';

export default class InvBgApi {
  readonly request: APIRequestContext;
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.baseUrl = 'https://api.inv.bg/v3';
    this.headers = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: 'Bearer ',
      'Accept-Language': 'bg',
    };
  }

  /**
   * Sends token generation request to the API and returns the response.
   * @param {string} username - The user e-mail for authentication.
   * @param {string} password - The password for authentication.
   * @param {string} domain - The company domain.
   * @returns {Promise<APIResponse>}
   */
  async postGenerateToken(username: string, password: string, domain: string): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/login/token`;
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };
    const body: Record<string, string> = {
      email: username,
      password: password,
      domain: domain,
    };

    await Logger.logRequestDetails('POST', url, headers, body);

    const response: APIResponse = await this.request.post(url, {
      headers: headers,
      data: body,
    });

    await Logger.logResponseDetails(response);

    return response;
  }
}
