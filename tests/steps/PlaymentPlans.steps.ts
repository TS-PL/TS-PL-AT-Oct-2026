import { test } from '@tests/fixtures';
import { expect } from '@playwright/test';
import PaymentPlansPage from '@tests/pages/PaymentPlans.page';
import { PaymentPlansDetails } from '@tests/resources/types/PaymentPlansDetails';

export default class PaymentPlansSteps {
  public readonly paymentsPlanPage: PaymentPlansPage;

  constructor(paymentsPlanPage: PaymentPlansPage) {
    this.paymentsPlanPage = paymentsPlanPage;
  }

  async validatePlanDetails(expected: PaymentPlansDetails): Promise<void> {
    await test.step(`Validate plan: ${expected.paymentPlanName}`, async () => {
      const plan = this.paymentsPlanPage.getPlanDetails(expected.paymentPlanName);

      await expect.soft(plan.paymentPlanName).toHaveText(expected.paymentPlanName);
      await expect.soft(plan.price).toHaveText(expected.price);
      await expect.soft(plan.benefits).toHaveText(expected.benefits);
      await expect.soft(plan.extras).toHaveText(expected.extras);
      if (expected.buttonText) {
        await expect.soft(plan.button).toHaveText(expected.buttonText);
      } else {
        await expect.soft(plan.button).toHaveCount(0);
      }
    });
  }
}
