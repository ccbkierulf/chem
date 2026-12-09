/* ANSWER ALONG · settings for the GitHub Pages site
 *
 * Leave API_URL empty  -> PRACTICE mode: students work through every question at their own pace
 *                         with instant feedback. Everything runs in the browser; progress is kept
 *                         on each phone. No Google account or server needed.
 *
 * Put your Apps Script web-app URL here -> LIVE mode with the Google Sheet (Off / Live / Review,
 *                         teacher dashboard, all answers saved in the Sheet).
 *                         See apps-script/SETUP.txt, step 6.
 *   e.g. API_URL = 'https://script.google.com/macros/s/AKfy.../exec';
 */
var API_URL = 'https://script.google.com/macros/s/AKfycbzvUytU6-sMXGJe3qPncKh8ckXvbtIoYpIJP6mhH46oiQOzAVjfY-siVJYrc__8AVPLmQ/exec';

/* Teacher dashboard passcode (practice mode; in Live mode apps-script/Code.gs checks the same passcode).
 * Only a fingerprint (SHA-256 of "answer-along:" + passcode) is stored here, so the passcode itself
 * is not visible in this public file. To change it, ask Claude, or open teacher.html, press F12, and run
 *   AnswerAlong.hash('your new passcode')
 * then paste the result between the quotes. Leave it empty to remove the passcode. */
var TEACHER_PASSCODE_SHA256 = 'e91e51922438dfbb4353d9962371ebc48d694155aca1d00a2618b68b2207e4e6';
