import { Locator } from '@playwright/test';

// Locators for one plan column
export type PaymentPlanLocators = {
  paymentPlanName: Locator;
  price: Locator;
  benefits: Locator;
  extras: Locator;
  button: Locator;
};

// Expected data for one plan
export type PaymentPlansDetails = {
  paymentPlanName: string;
  price: string;
  benefits: string[];
  extras: string[];
  buttonText?: string; // the free plan has no button
};
