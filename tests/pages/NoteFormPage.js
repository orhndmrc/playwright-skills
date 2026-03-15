const { BasePage } = require('./BasePage');

class NoteFormPage extends BasePage {
  constructor(page) {
    super(page);
    this.categorySelect = page.getByTestId('note-category');
    this.titleInput = page.getByTestId('note-title');
    this.descriptionInput = page.getByTestId('note-description');
    this.submitButton = page.getByTestId('note-submit');
  }

  async fillNoteForm(category, title, description) {
    await this.categorySelect.selectOption(category);
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
  }

  async submit() {
    await this.submitButton.click();
  }
}

module.exports = { NoteFormPage };
