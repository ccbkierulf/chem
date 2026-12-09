# Chem 3 · answer along

Students answer the non-graded activities of a lesson deck on their phones, with a molecule maker
for drawing structures.

- **Students:** `student.html` (or the home page › I'm a student)
- **Teacher:** `teacher.html`. In practice mode it asks for a passcode (stored only as a hash in `config.js`, `TEACHER_PASSCODE_SHA256`); in Live mode the server checks the same passcode (`TEACHER_PASSCODE_SHA256` in `apps-script/Code.gs`).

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
2. **Live mode with Google Sheets.** Set up `apps-script/Code.gs` once (see `apps-script/SETUP.txt`), then put
   its web-app URL in `config.js`. The dashboard then has Off / Live / Review. Each LG gets its own Google
   Sheet ("Chem 3 LG 3.3–3.6", ...) in the Drive folder "Chem 3 answer along", made automatically the first
   time the dashboard opens that LG.

## New LG

Replace `assets/questions.js` (the same `DECK` + `QUESTIONS` as the answer-along skill's `Questions.gs`).
Nothing to change in Apps Script: the dashboard sends the new questions to the server, which makes the
LG's Sheet. `DECK.title` should start with the LG number ("LG 4.1 · ..."), since the Sheet is named from it.

## Files

- `index.html`, `student.html`, `teacher.html` – the pages
- `config.js` – settings (`API_URL`, teacher passcode fingerprint)
- `assets/` – style, molecule toolkit and editor, questions, server code that runs in the browser (practice mode)
- `apps-script/Code.gs` – the Live-mode server (one file, set up once for all LGs); `SETUP.txt` – how
