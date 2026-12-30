import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  readonly heading: Locator;
  readonly usernameField: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  readonly invalidCredentialsAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Login' });
    this.usernameField = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.invalidCredentialsAlert = page.getByRole('alert');
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com');
  }

  async login(username: string, password: string) {
    await this.usernameField.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
