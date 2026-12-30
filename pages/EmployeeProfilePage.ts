import type { Locator, Page } from '@playwright/test';

export class EmployeeProfilePage {
  readonly employeeName: Locator;
  readonly personalDetailsTab: Locator;

  constructor(page: Page, fullName: string) {
    this.employeeName = page.getByRole('heading', { name: fullName });
    this.personalDetailsTab = page.getByRole('link', { name: 'Personal Details' });
  }
}
