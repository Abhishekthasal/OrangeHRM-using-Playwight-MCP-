import { test, expect } from '@playwright/test';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { DashboardPage } from '../pages/DashboardPage';
import { EmployeeProfilePage } from '../pages/EmployeeProfilePage';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';

test.describe('OrangeHRM employee management', () => {
  test('adds an employee and displays the employee profile', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    const dashboardPage = new DashboardPage(page);
    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
    await expect(dashboardPage.heading).toBeVisible();
    await dashboardPage.openPIM();

    const pimPage = new PIMPage(page);
    await expect(pimPage.heading).toBeVisible();
    await pimPage.openAddEmployee();

    const addEmployeePage = new AddEmployeePage(page);
    await expect(addEmployeePage.heading).toBeVisible();
    await addEmployeePage.addEmployee('John123', 'Doe456');

    const employeeProfilePage = new EmployeeProfilePage(page, 'John123 Doe456');
    await expect(page).toHaveURL(/\/web\/index\.php\/pim\/viewPersonalDetails\/empNumber\/\d+/);
    await expect(employeeProfilePage.personalDetailsTab).toBeVisible();
    await expect(employeeProfilePage.employeeName).toBeVisible();
  });
});
