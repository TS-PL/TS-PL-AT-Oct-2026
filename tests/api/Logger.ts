import { test } from '@playwright/test';
import { APIResponse } from '@playwright/test';

export default class Logger {
  static async logRequestDetails(
    method: string,
    url: string,
    headers: Record<string, string>,
    body?: Record<string, string>,
  ): Promise<void> {
    await test.info().attach('Request Details', {
      body:
        method.toUpperCase() +
        ': ' +
        url +
        '\n' +
        JSON.stringify({ headers }, null, 2) +
        (body ? '\n' + JSON.stringify({ body }, null, 2) : ''),
      contentType: 'application/json',
    });
  }

  static async logResponseDetails(response: APIResponse): Promise<void> {
    try {
      const responseBody = await response.json();
      await test.info().attach('Response Details', {
        body:
          'Response status: ' +
          response.status() +
          '\n' +
          JSON.stringify({ responseBody }, null, 2),
        contentType: 'application/json',
      });
    } catch (error) {
      try {
        const responseText = await response.text();
        await test.info().attach('Response Details', {
          body:
            'Response status: ' +
            response.status() +
            '\n' +
            JSON.stringify({ responseText }, null, 2),
          contentType: 'application/json',
        });
      } catch (error) {
        console.error('Failed to log response details:', error);
      }
    }
  }
}
