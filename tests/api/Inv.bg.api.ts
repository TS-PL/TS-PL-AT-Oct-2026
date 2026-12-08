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

    await Logger.logRequestDetails('GET', url, { ...this.headers, Authorization: `Bearer ******` });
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

    await Logger.logRequestDetails(
      'POST',
      url,
      { ...this.headers, Authorization: `Bearer ******` },
      body,
    );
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

    await Logger.logRequestDetails('GET', url, { ...this.headers, Authorization: `Bearer ******` });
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

    await Logger.logRequestDetails('PATCH', url, {
      ...this.headers,
      Authorization: `Bearer ******`,
    });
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

    await Logger.logRequestDetails('DELETE', url, {
      ...this.headers,
      Authorization: `Bearer ******`,
    });
    const response: APIResponse = await this.request.delete(url, { headers: this.headers });
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Sends a GET Client request and returns client list
   * @returns {Promise<APIResponse>}
   */
  async getClientsList(): Promise<APIResponse> {
    // Prepare the data for the request
    const url: string = this.baseUrl + '/clients';

    // Log the request details and hide sensitive information in logs
    await Logger.logRequestDetails('GET', url, { ...this.headers, Authorization: `Bearer ******` });

    // Make the GET request to show item list
    const response: APIResponse = await this.request.get(url, {
      headers: this.headers,
    });

    // Log the response details
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Creates a new Client
   * @param {string} clientName - The name of the client to be created.
   * @param {string} iban - The IBAN of the client
   * @returns {Promise<APIResponse>}
   */
  async createClient(clientName: string, iban: string): Promise<APIResponse> {
    // Prepare the data for the request
    const url: string = this.baseUrl + '/clients';
    const body = {
      name: clientName,
      town: 'София',
      address: 'Славееви гори 21',
      bulstat: '112233445566',
      is_reg_vat: false,
      vat_number: iban,
      mol: 'Георги Йорданов',
      is_person: false,
      egn: 8210129421,
      country: 'Германия',
      code: 'Client-79832',
      office: 'Горни Брод, централен офис.',
      delivery_address: 'ул. Климент Охридски № 125',
      name_en: 'Firma EOOD',
      town_en: 'Sofia',
      address_en: 'Slaveevi gori 21',
      mol_en: 'Georgi Jordanov',
      country_en: 'Germany',
      custom_properties: [
        {
          key: 'лицензионен-номер',
          value: '12049092',
          use_in_invoices: true,
        },
      ],
    };

    // Log the request details and hide sensitive information in logs
    await Logger.logRequestDetails(
      'POST',
      url,
      {
        ...this.headers,
        Authorization: `Bearer ******`,
      },
      body,
    );

    // Make the POST request to create the client
    const response: APIResponse = await this.request.post(url, {
      headers: this.headers,
      data: body,
    });

    // Log the response details
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Sends a GET client request and return client details
   * @returns {Promise<APIResponse>}
   */
  async getClient(id: number): Promise<APIResponse> {
    // Prepare the data for the request
    const url: string = this.baseUrl + `/clients/${id}`;

    // Log the request details and hide sensitive information in logs
    await Logger.logRequestDetails('GET', url, {
      ...this.headers,
      Authorization: `Bearer ******`,
    });

    // Make the GET request to show client details
    const response: APIResponse = await this.request.get(url, { headers: this.headers });

    // Log the response details
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Sends an PATCH client request to update client details
   * @type {number} id - The ID of the client to be updated
   * @type {string} clientName - The updated name of the client
   * @returns {Promise<APIResponse>}
   */
  async patchClient(id: number, clientName: string): Promise<APIResponse> {
    // Prepare the data for the request
    const url: string = this.baseUrl + `/clients/${id}`;
    const body = {
      name: clientName,
    };

    // Log the request details and hide sensitive information in logs
    await Logger.logRequestDetails(
      'PATCH',
      url,
      { ...this.headers, Authorization: `Bearer ******` },
      body,
    );

    // Make the PATCH to update the client details:
    const response: APIResponse = await this.request.patch(url, {
      headers: this.headers,
      data: body,
    });

    // Log the response details in case of error to facilitate debugging
    await Logger.logResponseDetails(response);

    return response;
  }

  /**
   * Deletes a client
   * @returns {Promise<APIResponse>}
   */
  async deleteClient(id: number): Promise<APIResponse> {
    // Prepare the data for the request
    const url: string = this.baseUrl + `/clients/${id}`;

    // Log the request details and hide sensitive information in logs
    await Logger.logRequestDetails('DELETE', url, {
      ...this.headers,
      Authorization: `Bearer ******`,
    });

    // Make the DELETE request to delete the item
    const response: APIResponse = await this.request.delete(url, { headers: this.headers });

    // Log the response details in case of error to facilitate debugging
    await Logger.logResponseDetails(response);

    return response;
  }
}
