import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('OrangeHRM logout', () => {
  test('logs out and returns to the login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    const dashboardPage = new DashboardPage(page);
    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
    await expect(dashboardPage.heading).toBeVisible();

    await dashboardPage.logout();

    await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login/);
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.usernameField).toBeVisible();
  });
});
