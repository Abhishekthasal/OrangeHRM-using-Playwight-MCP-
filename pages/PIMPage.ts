import type { Locator, Page } from '@playwright/test';

export class PIMPage {
  readonly heading: Locator;
  readonly employeeInformationHeading: Locator;
  private readonly addEmployeeLink: Locator;
  private readonly employeeNameInput: Locator;
  private readonly searchButton: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'PIM' });
    this.employeeInformationHeading = page.getByRole('heading', {
      name: 'Employee Information',
    });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee' });
    this.employeeNameInput = page
      .locator('.oxd-input-group')
      .filter({ has: page.getByText('Employee Name', { exact: true }) })
      .getByPlaceholder('Type for hints...');
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async openAddEmployee() {
    await this.addEmployeeLink.click();
  }

  async searchEmployee(fullName: string) {
    await this.employeeNameInput.fill(fullName);
    await this.page.getByRole('option', { name: fullName, exact: true }).click();
    await this.searchButton.click();
  }

  employeeResultRow(firstName: string, lastName: string): Locator {
    return this.page
      .getByRole('row')
      .filter({
        has: this.page.getByRole('cell', { name: firstName, exact: true }),
      })
      .filter({
        has: this.page.getByRole('cell', { name: lastName, exact: true }),
      })
      .first();
  }
}
