class BasePage {
  constructor(page) {
    this.page = page;
    this.logoutButton = page.getByTestId('logout');
  }

  async logout() {
    await this.logoutButton.click();
  }
}

module.exports = { BasePage };
