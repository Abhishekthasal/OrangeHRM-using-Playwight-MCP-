import type { Locator, Page } from '@playwright/test';

export class BuzzPage {
  readonly heading: Locator;
  readonly newsfeedTitle: Locator;
  readonly recentPostsButton: Locator;
  readonly messageInput: Locator;
  private readonly postButton: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Buzz' });
    this.newsfeedTitle = page.getByText('Buzz Newsfeed', { exact: true });
    this.recentPostsButton = page.getByRole('button', {
      name: 'Most Recent Posts',
    });
    this.messageInput = page.getByRole('textbox', {
      name: "What's on your mind?",
    });
    this.postButton = page.getByRole('button', { name: 'Post', exact: true });
  }

  async publishPost(message: string) {
    await this.messageInput.fill(message);
    await this.postButton.click();
  }

  postContent(message: string): Locator {
    return this.page.getByText(message, { exact: true }).first();
  }
}
