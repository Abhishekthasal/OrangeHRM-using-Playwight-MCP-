import type { Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly heading: Locator;
  private readonly pimLink: Locator;
  private readonly adminLink: Locator;
  private readonly buzzLink: Locator;
  private readonly profilePicture: Locator;
  private readonly logoutMenuItem: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Dashboard' });
    this.pimLink = page.getByRole('link', { name: 'PIM' });
    this.adminLink = page.getByRole('link', { name: 'Admin' });
    this.buzzLink = page.getByRole('link', { name: 'Buzz' });
    this.profilePicture = page
      .getByRole('banner')
      .getByRole('img', { name: 'profile picture' });
    this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' });
  }

  async openPIM() {
    await this.pimLink.click();
  }

  async openAdmin() {
    await this.adminLink.click();
  }

  async openBuzz() {
    await this.buzzLink.click();
  }

  async logout() {
    await this.profilePicture.click();
    await this.logoutMenuItem.click();
  }
}
