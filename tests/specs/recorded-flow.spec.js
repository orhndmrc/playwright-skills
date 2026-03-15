const { test } = require('@playwright/test');
const { LandingPage } = require('../pages/LandingPage');
const { LoginPage } = require('../pages/LoginPage');
const { NotesPage } = require('../pages/NotesPage');
const { NoteFormPage } = require('../pages/NoteFormPage');
const { NoteViewPage } = require('../pages/NoteViewPage');

test('login, create note, delete note, and logout', async ({ page }) => {
  const landingPage = new LandingPage(page);
  const loginPage = new LoginPage(page);
  const notesPage = new NotesPage(page);
  const noteFormPage = new NoteFormPage(page);
  const noteViewPage = new NoteViewPage(page);

  await landingPage.goto();
  await landingPage.clickLogin();

  await loginPage.login(process.env.LOGIN_EMAIL, process.env.LOGIN_PASSWORD);

  await notesPage.clickAddNewNote();

  await noteFormPage.fillNoteForm('Work', 'trip', '- restaurant cost');
  await noteFormPage.submit();

  await notesPage.clickNoteView();

  await noteViewPage.deleteNote();

  await notesPage.logout();
});
