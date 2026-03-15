---
allowed-tools: Bash(*), Read(*), Write(*), Edit(*), Glob(*)
description: Record API traffic as a HAR file for every user interaction on a website using Playwright, and save to the hars/ folder
---

Record browser network traffic (HTTP Archive / HAR) while the user interacts with a website, then save the resulting `.har` file under the `hars/` folder.

## Steps

### 1. Gather inputs

Parse the user's arguments `$ARGUMENTS`:
- First argument (optional): URL to open in the browser (e.g. `https://example.com`). If not provided, ask the user.
- Second argument (optional): a short label used in the HAR filename (e.g. `login-flow`). Defaults to `recording`.

If no arguments were given, ask the user:
1. "What URL would you like to record? (required)"
2. "Optional label for the HAR filename? (default: recording)"

### 2. Prepare the output path

1. Ensure the `hars/` directory exists:
   ```bash
   mkdir -p hars
   ```
2. Build a timestamped filename:
   - Format: `hars/<label>-<YYYYMMDD-HHmmss>.har`
   - Example: `hars/login-flow-20240315-143022.har`
   - Use the current date/time from the shell:
     ```bash
     date +%Y%m%d-%H%M%S
     ```

### 3. Start Playwright HAR recording

Run the following command with the Bash tool:
```bash
npx playwright open --save-har=<output-path> --save-har-glob="**" <URL>
```

- `--save-har` tells Playwright to write a HAR file when the browser closes.
- `--save-har-glob="**"` captures all network requests (not just XHR/fetch).
- Omit `--save-har-glob` if the user only wants to capture a specific domain.

**Important — tell the user clearly before running:**
> "Playwright is opening a browser. Interact with the website as you normally would. Every network request will be captured. When you are done, **close the browser window** and I will confirm the HAR file was saved."

Wait for the command to exit (it exits automatically when the user closes the browser).

### 4. Validate the output

After the command exits:
1. Check that the HAR file exists and is non-empty:
   ```bash
   ls -lh <output-path>
   ```
2. If the file is missing or empty, inform the user:
   > "No HAR file was produced. This can happen if the browser was closed before any network requests were made, or if Playwright exited with an error. Please try again."
   Then stop.

### 5. Show a summary

Read the first 60 lines of the HAR file to extract a quick summary without loading the whole file (HAR files can be large). Report to the user:
- The full path of the saved file
- Approximate file size
- The number of captured entries (look for `"entries"` array in the JSON — report the count if easy to parse, otherwise skip)
- A reminder of how to inspect it:
  > "You can open this file in browser DevTools (Network > Import), or view it at https://toolbox.googleapps.com/apps/har_analyzer/ (paste the file contents)"

### 6. (Optional) Filter by URL pattern

If the user asked to capture only specific requests (e.g. only API calls), suggest running again with a tighter glob:
```bash
npx playwright open --save-har=hars/<label>-<timestamp>.har --save-har-glob="**/api/**" <URL>
```
