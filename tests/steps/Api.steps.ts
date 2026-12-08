import { test, expect, APIResponse } from '@playwright/test';
import InvBgApi from '@tests/api/Inv.bg.api';
import jp from 'jsonpath';

export default class ApiSteps {
  private invBgApi: InvBgApi;

  constructor(invBgApi: InvBgApi) {
    this.invBgApi = invBgApi;
  }

  /**
   * Gets the value of an element from the API response using JSONPath
   * @param {APIResponse} response The API response
   * @param {string} jsonPath The JSONPath expression
   * @returns {Promise<string>} A promise resolving to the element string value
   */
  async getElementStringValue(response: APIResponse, jsonPath: string): Promise<string> {
    return test.step(`Get element value from ${jsonPath}`, async () => {
      const responseBody = await response.json();
      // const elementValue: unknown = responseBody['token']; // does the same as the one below, but the one below is more flexible and can be used for any JSONPath expression
      const elementValue: unknown = jp.query(responseBody, jsonPath)[0];
      expect(elementValue, `Element value at ${jsonPath} MUST be defined`).toBeDefined();
      expect(typeof elementValue, `Element value should be a string`).toBe('string');
      return elementValue as string;
    });
  }

  /**
   * Gets the value of an element from the API response using JSONPath
   * @param {APIResponse} response The API response
   * @param {number} jsonPath The JSONPath expression
   * @returns {Promise<number>} A promise resolving to the element numbervalue
   */
  async getElementNumberValue(response: APIResponse, jsonPath: string): Promise<number> {
    return test.step(`Get element value from ${jsonPath}`, async () => {
      const responseBody = await response.json();
      // const elementValue: unknown = responseBody['token']; // does the same as the one below, but the one below is more flexible and can be used for any JSONPath expression
      const elementValue: unknown = jp.query(responseBody, jsonPath)[0];
      expect(elementValue, `Element value at ${jsonPath} MUST be defined`).toBeDefined();
      expect(typeof elementValue, `Element value should be a string`).toBe('number');
      return elementValue as number;
    });
  }

  /**
   * Gets the value of an element from the API response using JSONPath
   * @param {APIResponse} response The API response
   * @param {string} jsonPath The JSONPath expression
   * @returns {Promise<boolean>} A promise resolving to the element boolean value
   */
  async getElementBooleanValue(response: APIResponse, jsonPath: string): Promise<boolean> {
    return test.step(`Get element value from ${jsonPath}`, async () => {
      const responseBody = await response.json();
      // const elementValue: unknown = responseBody['token']; // does the same as the one below, but the one below is more flexible and can be used for any JSONPath expression
      const elementValue: unknown = jp.query(responseBody, jsonPath)[0];
      expect(elementValue, `Element value at ${jsonPath} MUST be defined`).toBeDefined();
      expect(typeof elementValue, `Element value should be a boolean`).toBe('boolean');
      return elementValue as boolean;
    });
  }

  /**
   * Verifies the response status code
   * @param {APIResponse} response The API response
   * @param {number} expectedStatusCode The expected status code
   * @returns {Promise<void>}
   */
  async verifyResponseStatusCode(response: APIResponse, expectedStatusCode: number): Promise<void> {
    test.step(`Verify response status code is ${expectedStatusCode}`, async () => {
      const actualStatusCode: number = response.status();
      expect(
        actualStatusCode,
        `Verify response status code "${actualStatusCode}" is as expected "${expectedStatusCode}"`,
      ).toBe(expectedStatusCode);
    });
  }

  /**
   * Verifies that an element exists in the API response using JSONPath
   * @param {APIResponse} response The API response
   * @param {string} jsonPath The JSONPath expression
   * @returns {Promise<void>}
   */
  async verifyElementExists(response: APIResponse, jsonPath: string): Promise<void> {
    test.step(`Verify element exists at ${jsonPath}`, async () => {
      const responseBody = await response.json();
      const elementValue: unknown = jp.query(responseBody, jsonPath)[0];
      expect(elementValue, `Element at ${jsonPath} MUST exist`).toBeDefined();
    });
  }

  /**
   * Verifies that the value of an element from the API response is an expected number using JSONPath
   * @param {APIResponse} response The API response
   * @param {string} jsonPath The JSONPath expression
   * @param {unknown} expectedValue The expected unknown value
   * @returns {Promise<void>}
   */
  async verifyElementIsValue(
    response: APIResponse,
    jsonPath: string,
    expectedValue: unknown,
  ): Promise<void> {
    test.step(`Verify element value from ${jsonPath}`, async () => {
      const responseBody = await response.json();
      const elementValue: unknown = jp.query(responseBody, jsonPath)[0];
      expect
        .soft(elementValue, `Element value at ${jsonPath} MUST be equal to ${expectedValue}`)
        .toBe(expectedValue);
    });
  }
}
