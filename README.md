# Chem 3 · answer along

Students answer the non-graded activities of a lesson deck on their phones, with a molecule maker
for drawing structures.

- **Students:** `student.html` (or the home page › I'm a student)
- **Teacher:** `teacher.html`. In practice mode it asks for a passcode (stored only as a hash in `config.js`, `TEACHER_PASSCODE_SHA256`); in Live mode it asks for the Teacher PIN from the Sheet.

## Molecule editor

Elements C H N O S P F Cl Br I; single/double/triple bonds; drag-out carbon chains; benzene and
3- to 6-membered rings (tap a bond to fuse a ring on); move tool (drag an atom, or a bond to move the
whole molecule; drop an atom on another to join them); charge +/−; tap-or-swipe eraser; undo/redo.
On a computer: hover highlight and keys (C H N O S P F, L = Cl, B = Br, I; 1/2/3 bond order;
+/− charge; Delete; E eraser, M move, T chain, R benzene; Ctrl+Z / Ctrl+Y). Over an atom or bond a key acts on it.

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
