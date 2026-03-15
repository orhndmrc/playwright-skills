class LandingPage {
  constructor(page) {
    this.page = page;
    this.loginLink = page.getByRole('link', { name: 'Login' });
  }

  async goto() {
    await this.page.goto('https://practice.expandtesting.com/notes/app');
  }

  async clickLogin() {
    await this.loginLink.click();
  }
}

module.exports = { LandingPage };
