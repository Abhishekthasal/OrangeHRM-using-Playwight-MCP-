import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';

test.describe('OrangeHRM PIM employee search', () => {
  test('searches for an employee and displays the matching result', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    const dashboardPage = new DashboardPage(page);
    await expect(dashboardPage.heading).toBeVisible();
    await dashboardPage.openPIM();

    const pimPage = new PIMPage(page);
    await expect(pimPage.employeeInformationHeading).toBeVisible();
    await pimPage.searchEmployee('John123 Doe456');

    await expect(pimPage.employeeResultRow('John123', 'Doe456')).toBeVisible();
  });
});
