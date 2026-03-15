---
allowed-tools: Bash(*), Read(*), Write(*), Edit(*), Glob(*), Agent(*)
description: Record browser actions with Playwright codegen and convert the result to Page Object Model
---

Record browser interactions using Playwright codegen, then automatically convert the recorded script into a Page Object Model (POM) structure.

## Steps

### 1. Gather inputs

Parse the user's arguments `$ARGUMENTS`:
- First argument (optional): URL to open in the browser (e.g. `https://example.com`). If not provided, codegen opens a blank browser.
- Second argument (optional): output directory for the POM files. Defaults to `./tests/pages` for page objects and `./tests/specs` for the test file.

If a URL was provided, confirm it with the user. If no arguments were provided, ask the user:
1. "What URL would you like to record? (leave blank to start with an empty browser)"
2. "Where should the generated POM files be saved? (default: ./tests/pages)"

### 2. Run Playwright codegen

Create a temporary output file path, e.g. `/tmp/pw-recorded-script.ts` (use `.js` if the project uses JavaScript — check for `tsconfig.json` or `.ts` files to decide).

Run codegen with the Bash tool:
```
npx playwright codegen --output /tmp/pw-recorded-script.ts <URL>
```
(omit the URL if the user didn't provide one)

**Important:** Tell the user clearly:
> "Playwright has opened a browser window. Interact with the page to record your actions. When you are done, **close the browser window** and I will convert your recording to a Page Object Model."

Wait for the command to finish (it exits when the browser is closed).

### 3. Validate the recording

Read the generated file at `/tmp/pw-recorded-script.ts`. If it is empty or does not exist, inform the user that no actions were recorded and stop.

Show the user a brief summary: how many lines were recorded and a short description of the pages/URLs that appear in the script.

### 4. Convert to Page Object Model

Analyse the recorded script carefully and produce a full POM conversion. Follow these rules:

#### Page detection
- Group all interactions by the URL path or logical page/component (e.g. `/login`, `/dashboard`).
- Create one Page Object class per distinct page or major component.

#### Page Object class structure (TypeScript example)
```typescript
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('...');
    this.passwordInput = page.locator('...');
    this.submitButton = page.locator('...');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```

#### Conversion rules
- **Locators**: Extract every `locator()`, `getByRole()`, `getByLabel()`, `getByPlaceholder()`, `getByText()`, `getByTestId()` call into a named `readonly Locator` property in the constructor. Use descriptive camelCase names.
- **Actions**: Group sequences of locator interactions into meaningful async methods (e.g. `login()`, `search()`, `fillForm()`). Each method should represent one user intent.
- **Navigations**: If `page.goto()` appears, add a `goto()` method to the relevant page class.
- **Assertions**: Leave `expect()` calls in the test file, not in page objects.
- **Hard-coded values**: Replace literal strings used as input data with method parameters.

#### Sensitive credentials — `.env` file

Scan the recorded script for hardcoded sensitive values: **email addresses, passwords, usernames, API keys, tokens, phone numbers, or any other personal/secret data** passed to `.fill()` or `.type()` calls.

For every sensitive value found:

1. **Define an `ENV` variable** for it using `SCREAMING_SNAKE_CASE`, e.g. `LOGIN_EMAIL`, `LOGIN_PASSWORD`.
2. **Add it to `.env`** in the project root (create the file if it doesn't exist; append if it does — never overwrite existing lines):
   ```
   LOGIN_EMAIL=user@example.com
   LOGIN_PASSWORD=secret123
   ```
3. **Add `.env` to `.gitignore`** if not already present (check first, then append `/.env` if missing).
4. **In the spec file**, read values via `process.env`:
   ```js
   await loginPage.login(process.env.LOGIN_EMAIL, process.env.LOGIN_PASSWORD);
   ```
5. **In `playwright.config.js`**, ensure dotenv is loaded so `process.env` is populated. Check whether it already loads dotenv; if not, add it at the top:
   ```js
   require('dotenv').config();
   ```
   Also check whether `dotenv` is installed (`package.json` dependencies). If it is missing, tell the user to run:
   ```
   npm install --save-dev dotenv
   ```

Non-sensitive hard-coded strings (e.g. a note title like `"Household"`, a category like `"Personal"`) stay as method parameters in the spec — do not put them in `.env`.

#### Shared / reusable actions — BasePage

Before writing any page class, scan the full recording for actions that appear on **more than one page** (same locator test-id, role, or logical intent — e.g. a persistent nav bar with `logout`, `profile`, or `home` links that is present across all authenticated pages).

- Extract every such shared action into a **`BasePage`** class (file: `./tests/pages/BasePage.js` / `BasePage.ts`).
- Every other page class that needs those actions must **extend `BasePage`** instead of duplicating the methods.
- `BasePage` receives `page` in its constructor and stores it as `this.page`; subclasses call `super(page)`.

Example (JavaScript):
```js
// BasePage.js
class BasePage {
  constructor(page) {
    this.page = page;
    this.logoutButton = page.getByTestId('logout');
    this.profileLink = page.getByTestId('profile');
  }

  async logout() {
    await this.logoutButton.click();
  }

  async navigateToProfile() {
    await this.profileLink.click();
  }
}
module.exports = { BasePage };

// NotesPage.js
const { BasePage } = require('./BasePage');

class NotesPage extends BasePage {
  constructor(page) {
    super(page);
    this.addNewNoteButton = page.getByTestId('add-new-note');
  }

  async addNewNote() {
    await this.addNewNoteButton.click();
  }
}
module.exports = { NotesPage };
```

Only create `BasePage` if there are genuinely shared elements. If every page is truly independent, skip it.

Also check whether a `BasePage` (or equivalent) **already exists** in the pages directory before creating one — if it does, extend it rather than creating a duplicate.

#### Output files to generate

1. **`BasePage` (if shared actions exist)** — `./tests/pages/BasePage.js`

2. **One file per Page Object class** — saved to the output directory (default `./tests/pages/`), e.g.:
   - `./tests/pages/LoginPage.ts`
   - `./tests/pages/DashboardPage.ts`

3. **One test file** — saved to the specs directory (default `./tests/specs/`), e.g. `./tests/specs/recorded-flow.spec.ts`. This file:
   - Imports all page objects
   - Wraps the recorded flow in a single `test()` block
   - Uses the page objects instead of raw Playwright calls
   - Keeps all `expect()` / assertions from the original recording

### 5. Write the files

Use the Write tool to create each file. Create directories if they don't exist.

After writing, print a summary showing:
- Which files were created/updated and their paths
- A brief description of each Page Object class (properties + methods)
- Which credentials were moved to `.env` and what their variable names are
- How to run the test: `npx playwright test <test-file>`

### 6. Clean up

Delete the temporary file `/tmp/pw-recorded-script.ts` using the Bash tool.
