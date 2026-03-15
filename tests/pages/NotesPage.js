const { BasePage } = require('./BasePage');

class NotesPage extends BasePage {
  constructor(page) {
    super(page);
    this.addNewNoteButton = page.getByTestId('add-new-note');
    this.noteViewButton = page.getByTestId('note-view');
  }

  async clickAddNewNote() {
    await this.addNewNoteButton.click();
  }

  async clickNoteView() {
    await this.noteViewButton.click();
  }
}

module.exports = { NotesPage };
