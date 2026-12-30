import { test, expect } from '@playwright/test';
import { BuzzPage } from '../pages/BuzzPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('OrangeHRM Buzz posts', () => {
  test('publishes a message to the Buzz feed', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    const dashboardPage = new DashboardPage(page);
    await expect(dashboardPage.heading).toBeVisible();
    await dashboardPage.openBuzz();

    const buzzPage = new BuzzPage(page);
    await expect(buzzPage.heading).toBeVisible();
    await expect(buzzPage.newsfeedTitle).toBeVisible();
    await expect(buzzPage.recentPostsButton).toBeVisible();

    const message = 'Excited for testing!';
    await buzzPage.publishPost(message);

    await expect(buzzPage.messageInput).toHaveValue('');
    await expect(buzzPage.postContent(message)).toBeVisible();
  });
});
