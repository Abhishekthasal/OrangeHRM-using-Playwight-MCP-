import { test, expect } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('OrangeHRM admin system users', () => {
  test('displays the System Users section and Add button', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    const dashboardPage = new DashboardPage(page);
    await expect(dashboardPage.heading).toBeVisible();
    await dashboardPage.openAdmin();

    const adminPage = new AdminPage(page);
    await expect(adminPage.systemUsersHeading).toBeVisible();
    await expect(adminPage.addButton).toBeVisible();
  });
});
