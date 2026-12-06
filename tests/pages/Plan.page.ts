import { Page, BrowserContext } from '@playwright/test';
import BasePage from '@tests/pages/Base.page';

export default class PlanPage extends BasePage {
  constructor(page: Page, context: BrowserContext) {
    super(page, context);

    this.url = 'https://st2016.inv.bg/settings/plan';
    this.title = 'Абонамент - QA Ground';
  }
  //Getters for each plan tile, returning an object with the elements of the tile
  get corporatePlan() {
    //Every element of the tile is located relative to the tile container
    const tile = this.page.locator('.selenium-custom-plan-container');

    return {
      tile,
      title: tile.getByRole('heading', { name: 'Корпоративен', exact: true }),
      price: tile.getByRole('heading', { name: 'по договаряне', exact: true }),
      description: tile.getByRole('heading', {
        name: 'за интегриране при вас',
        exact: true,
      }),
      unlimited: tile.getByText('неограничени', { exact: true }),
      clientsLabel: tile.getByText('клиенти', { exact: true }),
      invoicesLabel: tile.getByText('фактури', { exact: true }),
      employeesLabel: tile.getByText('служители', { exact: true }),
      features: {
        restApi: tile.getByText('REST API за достъп', { exact: true }),
        extraArchive: tile.getByText('допълнително архивиране', { exact: true }),
        prioritySupport: tile.getByText('приоритетен support', { exact: true }),
      },
    };
  }

  get businessPlan() {
    const tile = this.page.locator('.selenium-plan-platinum1-container');

    return {
      tile,
      title: tile.getByRole('heading', { name: 'Бизнес', exact: true }),
      price: tile.getByRole('heading', { name: '28 €/месец', exact: true }),
      description: tile.getByRole('heading', {
        name: 'най-много възможности',
        exact: true,
      }),
      clients: tile.getByText('1000 клиента', { exact: true }),
      invoices: tile.getByText('1000 фактури/месец', { exact: true }),
      employees: tile.getByText('25 служителя', { exact: true }),
      employeesLabel: tile.getByText('служители', { exact: true }),
      features: {
        logo: tile.getByText('с Ваше лого', { exact: true }),
        electronicSignature: tile.getByText('с електронен подпис', {
          exact: true,
        }),
      },
    };
  }

  get smallBusinessPlan() {
    const tile = this.page.locator('.selenium-plan-gold1-container');

    return {
      tile,
      title: tile.getByRole('heading', { name: 'Малък бизнес', exact: true }),
      price: tile.getByRole('heading', { name: '8 €/месец', exact: true }),
      description: tile.getByRole('heading', {
        name: 'оптималният план',
        exact: true,
      }),
      clients: tile.getByText('150 клиента', { exact: true }),
      invoices: tile.getByText('150 фактури/месец', { exact: true }),
      employees: tile.getByText('10 служителя', { exact: true }),
      employeesLabel: tile.getByText('служители', { exact: true }),
      features: {
        logo: tile.getByText('с Ваше лого', { exact: true }),
        electronicSignature: tile.getByText('с електронен подпис', {
          exact: true,
        }),
      },
    };
  }

  get personalPlan() {
    const tile = this.page.locator('.selenium-plan-silver1-container');

    return {
      tile,
      title: tile.getByRole('heading', { name: 'Персонален', exact: true }),
      price: tile.getByRole('heading', { name: '4 €/месец', exact: true }),
      description: tile.getByRole('heading', {
        name: 'за работещи индивидуално',
        exact: true,
      }),
      clients: tile.getByText('15 клиента', { exact: true }),
      invoices: tile.getByText('15 фактури/месец', { exact: true }),
      employees: tile.getByText('1 служителя', { exact: true }),
      features: {
        logo: tile.getByText('с Ваше лого', { exact: true }),
      },
    };
  }

  get freePlan() {
    const tile = this.page.locator('.selenium-plan-free1-container');

    return {
      tile,
      title: tile.getByRole('heading', { name: 'Безплатен', exact: true }),
      price: tile.getByRole('heading', { name: '0 €/месец', exact: true }),
      clients: tile.getByText('5 клиента', { exact: true }),
      invoices: tile.getByText('5 фактури/месец', { exact: true }),
      employees: tile.getByText('1 служителя', { exact: true }),
    };
  }
}
