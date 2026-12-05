import { Page, BrowserContext} from '@playwright/test';
import BasePage from '@tests/pages/Base.page';
import { PaymentPlanLocators } from '@tests/resources/types/PaymentPlansDetails';

export default class PaymentPlansPage extends BasePage {
//  public readonly CORPORATE_PLAN: Locator;

  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/settings/plan';
    this.title = 'Абонамент - QA Ground';

    //this.CORPORATE_PLAN = page.getByRole('heading', { name: 'Корпоративен' });
  }

  //ToDo: improve locatos
  getPlanDetails(planName: string): PaymentPlanLocators {
    const plan = this.page.locator(
      `//*[contains(@class,'plansv2header')]/h3[normalize-space()='${planName}']`,
    );
    const details: PaymentPlanLocators = {
      paymentPlanName: plan,
      price: plan.locator(`xpath=./following-sibling::h4`),
      benefits: plan.locator(
        `xpath=./../following-sibling::div/div[contains(@class,'plansv2value')]`,
      ),
      extras: plan.locator(
        `xpath=./../following-sibling::div/div[contains(@class,'plansv2feature')]`,
      ),
      button: plan.locator(`xpath=./../following-sibling::a`),
    };
    return details;
  }
}
