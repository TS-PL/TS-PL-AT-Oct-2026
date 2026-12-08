import { APIRequestContext, APIResponse } from '@playwright/test';
import Logger from '@tests/api/Logger';
import { Client } from '@tests/interfaces/Client';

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
      Authorization: `Bearer ${process.env.API_TOKEN}`,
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
  async postGenerateToken(
    username: string,
    password: string,
    domain: string,
  ): Promise<APIResponse> {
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

  /**
   * Sends token generation request to the API and returns the response.
   * @returns {Promise<APIResponse>}
   */
  async getItems(): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/items`;

    await Logger.logRequestDetails('GET', url, this.headers);
    const response: APIResponse = await this.request.get(url, { headers: this.headers });
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Sends token generation request to the API and returns the response.
   * @param {string} name - The name of the item.
   * @param {number} price - The price of the item.
   * @param {string} quantity_unit - The quantity unit of the item.
   * @param {string} [currency] - The currency of the item.
   * @param {number} [price_for_quantity] - The price for quantity of the item.
   * @param {boolean} [is_limited] - Whether the item is limited.
   * @param {string} [catalog_number] - The catalog number of the item.
   * @param {string} [account] - The account of the item.
   * @param {string} [accounting_batch] - The accounting batch of the item.
   * @param {number} [outside_id] - The outside ID of the item.
   * @param {string} [name_en] - The English name of the item.
   * @param {string[]} [tags] - The tags of the item.
   * @returns {Promise<APIResponse>}
   */
  async postItems({
    name,
    price,
    quantity_unit,
    currency,
    price_for_quantity,
    is_limited,
    catalog_number,
    account,
    accounting_batch,
    outside_id,
    name_en,
    tags,
  }: {
    name: string;
    price: number;
    quantity_unit: string;
    currency?: string;
    price_for_quantity?: number;
    is_limited?: boolean;
    catalog_number?: string;
    account?: string;
    accounting_batch?: string;
    outside_id?: number;
    name_en?: string;
    tags?: string[];
  }): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/items`;

    // required fields:
    const body: Record<string, unknown> = {
      name: name,
      price: price,
      quantity_unit: quantity_unit,
    };
    // optional fields:
    if (currency) body.currency = currency;
    if (price_for_quantity) body.price_for_quantity = price_for_quantity;
    if (is_limited !== undefined) body.is_limited = is_limited;
    if (catalog_number) body.catalog_number = catalog_number;
    if (account) body.account = account;
    if (accounting_batch) body.accounting_batch = accounting_batch;
    if (outside_id) body.outside_id = outside_id;
    if (name_en) body.name_en = name_en;
    if (tags) body.tags = tags;

    await Logger.logRequestDetails('POST', url, this.headers, body);
    const response: APIResponse = await this.request.post(url, {
      headers: this.headers,
      data: body,
    });
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Sends token generation request to the API and returns the response.
   * @param {number} id - The ID of the item to retrieve.
   * @returns {Promise<APIResponse>}
   */
  async getItem(id: number): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/items/${id}`;

    await Logger.logRequestDetails('GET', url, this.headers);
    const response: APIResponse = await this.request.get(url, { headers: this.headers });
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Sends token generation request to the API and returns the response.
   * @param {number} id - The ID of the item to retrieve.
   * @param {string} name - The new name of the item.
   * @returns {Promise<APIResponse>}
   */
  async patchItem(id: number, name: string): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/items/${id}`;

    await Logger.logRequestDetails('PATCH', url, this.headers);
    const response: APIResponse = await this.request.patch(url, {
      headers: this.headers,
      data: { name: name },
    });
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Sends token generation request to the API and returns the response.
   * @param {number} id - The ID of the item to retrieve.
   * @returns {Promise<APIResponse>}
   */
  async deleteItem(id: number): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/items/${id}`;

    await Logger.logRequestDetails('DELETE', url, this.headers);
    const response: APIResponse = await this.request.delete(url, { headers: this.headers });
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Creates a new client in the system.
   * @param {Client} clientData - The client data object.
   * @returns {Promise<APIResponse>}
   */
  async postClient(clientData: Client): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/clients`;
    const body = clientData as unknown as Record<string, unknown>;

    await Logger.logRequestDetails('POST', url, this.headers, body);
    const response: APIResponse = await this.request.post(url, {
      headers: this.headers,
      data: body,
    });
    await Logger.logResponseDetails(response);
    return response;
  }

  /**
   * Retrieves client details by ID.
   * @param {number | string} clientId - The ID of the client.
   * @returns {Promise<APIResponse>}
   */
  async getClientById(clientId: number | string): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/clients/${clientId}`;

    await Logger.logRequestDetails('GET', url, this.headers);
    const response: APIResponse = await this.request.get(url, {
      headers: this.headers,
    });
    await Logger.logResponseDetails(response);
    return response;
  }

  /**
   * Updates an existing client by ID.
   * @param {number | string} clientId - The ID of the client.
   * @param {Partial<Client>} updatedData - The fields to update.
   * @returns {Promise<APIResponse>}
   */
  async patchClientById(
    clientId: number | string,
    updatedData: Partial<Client>,
  ): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/clients/${clientId}`;
    const body = updatedData as unknown as Record<string, unknown>;

    await Logger.logRequestDetails('PATCH', url, this.headers, body);
    const response: APIResponse = await this.request.patch(url, {
      headers: this.headers,
      data: body,
    });
    await Logger.logResponseDetails(response);
    return response;
  }

  /**
   * Deletes a client by ID.
   * @param {number | string} clientId - The ID of the client.
   * @returns {Promise<APIResponse>}
   */
  async deleteClientById(clientId: number | string): Promise<APIResponse> {
    const url: string = `${this.baseUrl}/clients/${clientId}`;

    await Logger.logRequestDetails('DELETE', url, this.headers);
    const response: APIResponse = await this.request.delete(url, {
      headers: this.headers,
    });
    await Logger.logResponseDetails(response);
    return response;
  }
}
