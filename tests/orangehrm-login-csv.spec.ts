import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

type LoginScenario = {
  Username: string;
  Password: string;
  Expected: 'Dashboard' | 'Invalid credentials';
};

const csvPath = join(__dirname, '..', 'test_data', 'loginData.csv');
const records = parse<Record<string, string>>(readFileSync(csvPath), {
  columns: true,
  skip_empty_lines: true,
  trim: true,
  bom: true,
});     

const loginScenarios: LoginScenario[] = records.map((record, index) => {
  const { Username, Password, Expected } = record;

  if (
    !Username ||
    !Password ||
    (Expected !== 'Dashboard' && Expected !== 'Invalid credentials')
  ) {
    throw new Error(`Invalid login data in ${csvPath} at data row ${index + 1}`);
  }

  return { Username, Password, Expected };
});

if (loginScenarios.length === 0) {
  throw new Error(`No login scenarios found in ${csvPath}`);
}

test.describe('OrangeHRM CSV-driven login validation', () => {
  test.afterEach(async ({}, testInfo) => {
    const result = testInfo.status === 'passed' ? 'PASS' : 'FAIL';
    console.log(`${result}: ${testInfo.title}`);
  });

  for (const scenario of loginScenarios) {
    test(`${scenario.Username} expects ${scenario.Expected}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(scenario.Username, scenario.Password);

      if (scenario.Expected === 'Dashboard') {
        const dashboardPage = new DashboardPage(page);
        await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
        await expect(dashboardPage.heading).toBeVisible();
        await dashboardPage.logout();
        await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login/);
      } else {
        await expect(loginPage.invalidCredentialsAlert).toContainText(
          'Invalid credentials',
        );
      }
    });
  }
});
