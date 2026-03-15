const { BasePage } = require('./BasePage');

class NoteViewPage extends BasePage {
  constructor(page) {
    super(page);
    this.deleteButton = page.getByTestId('note-delete');
    this.deleteConfirmButton = page.getByTestId('note-delete-confirm');
  }

  async deleteNote() {
    await this.deleteButton.click();
    await this.deleteConfirmButton.click();
  }
}

module.exports = { NoteViewPage };
