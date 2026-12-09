# Chem 3 · answer along

Students answer the non-graded activities of a lesson deck on their phones, with a molecule maker
for drawing structures.

- **Students:** `student.html` (or the home page › I'm a student)
- **Teacher:** `teacher.html`

## Two ways to run it

1. **Practice mode (default, nothing to set up).** `config.js` has `API_URL = ''`. Students go through every
   question at their own pace and get instant feedback. Everything runs in the browser; progress is
   kept on each phone.
2. **Live mode with the Google Sheet.** Set up the Apps Script in `apps-script/` (see `apps-script/SETUP.txt`),
   then paste its web-app URL into `config.js`. The dashboard then has Off / Live / Review, and every
   answer is saved in the Sheet.

## New deck

Replace `assets/questions.js` (and `apps-script/Questions.gs` if you use the Sheet) with the new
`Questions.gs`. Same content, just renamed.

## Files

- `index.html`, `student.html`, `teacher.html` – the pages
- `config.js` – the one setting (`API_URL`)
- `assets/` – style, molecule toolkit and editor, questions, server code that runs in the browser
- `apps-script/` – the Google Apps Script version (Code.gs has the extra `doPost` for this website)
