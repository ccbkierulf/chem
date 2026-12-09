/**
 * Answer along: live and review answers for the non-graded items of a lesson deck.
 * The questions live in Questions.gs (DECK and QUESTIONS); swap that file for each new deck.
 * Answers are saved in this spreadsheet.
 * C. C. B. Kierulf · PSHS-NMC
 */

var SHEET_ANSWERS = 'Answers', SHEET_ROSTER = 'Roster', SHEET_SETTINGS = 'Settings', SHEET_SUMMARY = 'Summary';
var ANSWER_HEAD = ['Time', 'Class section', 'Mode', 'Student key', 'Name', 'Question', 'Part', 'Answer', 'Correct', 'SMILES', 'Detail'];

/* ---------------- setup (run once from the editor) ---------------- */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('SS_ID', ss.getId());
  sheet_(SHEET_ANSWERS, ANSWER_HEAD);
  sheet_(SHEET_ROSTER, ['Email', 'Name']);
  var st = sheet_(SHEET_SETTINGS, ['Setting', 'Value', 'Notes']);
  if (st.getLastRow() < 2) {
    st.getRange(2, 1, 2, 3).setValues([
      ['Teacher PIN', String(Math.floor(1000 + Math.random() * 9000)), 'Needed on the dashboard only if it cannot recognise your account. Change it any time.'],
      ['Poll seconds', 4, 'How often phones check for the next question (3 to 8).']
    ]);
  }
  setState_({ mode: 'off', section: '', qid: '', open: false, revealed: false });
  return 'Setup done.';
}

function ss_() {
  var id = PropertiesService.getScriptProperties().getProperty('SS_ID');
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}
function sheet_(name, head) {
  var ss = ss_(), sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (head) { sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold'); sh.setFrozenRows(1); }
  }
  return sh;
}
function setting_(label, fallback) {
  var sh = ss_().getSheetByName(SHEET_SETTINGS);
  if (!sh || sh.getLastRow() < 2) return fallback;
  var v = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues();
  for (var i = 0; i < v.length; i++) if (String(v[i][0]).trim() === label) return v[i][1];
  return fallback;
}

/* ---------------- web app ---------------- */
function doGet(e) {
  var page = (e && e.parameter && e.parameter.page) === 'teacher' ? 'Teacher' : 'Student';
  return HtmlService.createTemplateFromFile(page).evaluate()
    .setTitle((DECK.course || 'Chem') + (page === 'Teacher' ? ' · class responses' : ' · answer along'))
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}
function include(name) { return HtmlService.createHtmlOutputFromFile(name).getContent(); }

/* ---------------- live state ---------------- */
function getState_() {
  var c = CacheService.getScriptCache(), s = c.get('STATE');
  if (s) return JSON.parse(s);
  s = PropertiesService.getScriptProperties().getProperty('STATE') || '{"mode":"off"}';
  c.put('STATE', s, 21600);
  return JSON.parse(s);
}
function setState_(st) {
  st.ver = Date.now();
  var s = JSON.stringify(st);
  PropertiesService.getScriptProperties().setProperty('STATE', s);
  CacheService.getScriptCache().put('STATE', s, 21600);
  return st;
}
function publicState_() {
  var s = getState_();
  return { mode: s.mode || 'off', qid: s.qid || '', open: !!s.open, revealed: !!s.revealed, ver: s.ver || 0, opened: s.opened || 0, poll: Number(setting_('Poll seconds', 4)) || 4 };
}

/* ---------------- who is this ---------------- */
function viewerEmail_() {
  try { return String(Session.getActiveUser().getEmail() || '').toLowerCase(); } catch (e) { return ''; }
}
function rosterName_(email) {
  var sh = ss_().getSheetByName(SHEET_ROSTER);
  if (!sh || sh.getLastRow() < 2) return '';
  var v = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues();
  for (var i = 0; i < v.length; i++) if (String(v[i][0]).toLowerCase().trim() === email) return String(v[i][1]).trim();
  return '';
}
function me_(typedName) {
  var email = viewerEmail_();
  if (email) {
    var name = rosterName_(email);
    return { key: email, email: email, name: name, typed: false, needsName: !name, suggest: suggestName_(email) };
  }
  typedName = String(typedName || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  if (!typedName) return { key: '', email: '', name: '', typed: true, needsName: true };
  return { key: 'typed:' + typedName.toLowerCase(), email: '', name: typedName, typed: true, needsName: false };
}
function suggestName_(email) {
  var local = email.split('@')[0].replace(/[._\d]+/g, ' ').trim();
  return local.replace(/\b\w/g, function (c) { return c.toUpperCase(); });
}

/* ---------------- student calls ---------------- */
function studentBoot(typedName) {
  return { me: me_(typedName), state: publicState_(), outline: outline_(), deck: DECK };
}
function setMyName(name) {
  var email = viewerEmail_();
  name = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  if (!name) throw new Error('Please type your name.');
  if (!email) return me_(name);
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_(SHEET_ROSTER, ['Email', 'Name']);
    var last = sh.getLastRow(), v = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues() : [];
    for (var i = 0; i < v.length; i++) {
      if (String(v[i][0]).toLowerCase().trim() === email) { sh.getRange(i + 2, 2).setValue(name); return me_(); }
    }
    sh.appendRow([email, name]);
  } finally { lock.releaseLock(); }
  return me_();
}
function getState() { return publicState_(); }

function outline_() {
  return QUESTIONS.map(function (q) { return { id: q.id, act: q.act, slide: q.slide, title: q.title }; });
}
function findQ_(qid) {
  for (var i = 0; i < QUESTIONS.length; i++) if (QUESTIONS[i].id === qid) return QUESTIONS[i];
  return null;
}
/* the question without its answers */
function studentQ_(q) {
  var c = JSON.parse(JSON.stringify(q));
  c.parts.forEach(function (p) {
    delete p.answer; delete p.explain; delete p.model;
  });
  return c;
}
function answerKey_(q) {
  return q.parts.map(function (p) {
    var a = { id: p.id, explain: p.explain || '', model: p.model || '' };
    if (p.type === 'structure') a.answer = p.answer.none ? { none: true, name: 'no reaction' } : { name: p.answer.name, mol: p.answer.mol, smiles: p.answer.smiles };
    else a.answer = p.answer;
    return a;
  });
}
function getQuestion(qid) {
  var st = getState_(), q = findQ_(qid);
  if (!q) throw new Error('Unknown question.');
  var out = { q: studentQ_(q) };
  if (st.mode === 'live' && st.qid === qid && st.revealed) out.key = answerKey_(q);
  return out;
}
function getReview(typedName) {
  var st = getState_();
  if (st.mode !== 'review') return { mode: st.mode, questions: [] };
  var me = me_(typedName), mine = {};
  if (me.key) {
    rows_().forEach(function (r) {
      if (r[2] === 'review' && r[3] === me.key) mine[r[6]] = { correct: r[8], answer: r[7] };
    });
  }
  return { mode: 'review', questions: QUESTIONS.map(studentQ_), mine: mine };
}

/* grade one part; returns {correct: true|false|'', text, smiles} */
function grade_(p, r) {
  r = r || {};
  if (p.type === 'choice') {
    var opt = (p.options || []).filter(function (o) { return o.key === r.key; })[0];
    return { correct: r.key === p.answer, text: r.key ? r.key + ' · ' + (opt ? opt.label : '') : '' };
  }
  if (p.type === 'structure') {
    if (r.kind === 'none') return { correct: !!p.answer.none, text: 'no reaction' };
    if (r.kind === 'name') return { correct: !p.answer.none && Chem.nameMatches(r.text, p.answer.names), text: String(r.text || '').slice(0, 120) };
    if (r.kind === 'draw') {
      var g = Chem.fromDrawing(r.mol), smi = Chem.toSmiles(g);
      var ok = !p.answer.none && Chem.same(g, Chem.parseSmiles(p.answer.smiles));
      return { correct: ok, text: smi ? 'drawn: ' + smi : '(empty drawing)', smiles: smi };
    }
    return { correct: false, text: '' };
  }
  if (p.type === 'tests') {
    var signs = (r.signs || []).map(function (s) { return s === '+' ? '+' : (s === '-' ? '-' : '?'); });
    return { correct: signs.join('') === p.answer.join(''), text: signs.join(' ') };
  }
  if (p.type === 'match') {
    var all = true, parts = [];
    p.items.forEach(function (it) { var v = (r.map || {})[it.key] || ''; parts.push(it.key + ': ' + v); if (v !== p.answer[it.key]) all = false; });
    return { correct: all, text: parts.join(' · ') };
  }
  if (p.type === 'text') return { correct: '', text: String(r.text || '').slice(0, 500) };
  return { correct: '', text: '' };
}

function submitAnswer(payload) {
  payload = payload || {};
  var st = getState_(), me = me_(payload.typedName);
  if (!me.key || me.needsName) throw new Error('Please enter your name first.');
  var q = findQ_(payload.qid);
  if (!q) throw new Error('Unknown question.');
  var part = q.parts.filter(function (p) { return p.id === payload.partId; })[0];
  if (!part) throw new Error('Unknown part.');
  var mode;
  if (st.mode === 'live') {
    if (st.qid !== q.id || !st.open) throw new Error('This question is closed.');
    mode = 'live';
  } else if (st.mode === 'review') mode = 'review';
  else throw new Error('No activity is open right now.');
  var g = grade_(part, payload.response);
  var detail = JSON.stringify(payload.response || {}).slice(0, 45000);
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    sheet_(SHEET_ANSWERS, ANSWER_HEAD).appendRow([new Date(), mode === 'live' ? (st.section || '') : 'review', mode, me.key, me.name,
      q.id, part.id, g.text, g.correct === '' ? '' : (g.correct ? 'TRUE' : 'FALSE'), g.smiles || '', detail]);
  } finally { lock.releaseLock(); }
  CacheService.getScriptCache().remove('ROWS');
  var out = { ok: true, correct: g.correct };
  if (mode === 'review') out.key = answerKey_(q).filter(function (k) { return k.id === part.id; })[0];
  return out;
}

/* ---------------- teacher calls ---------------- */
function isTeacher_(pin) {
  var email = viewerEmail_(), owner = '';
  try { owner = String(Session.getEffectiveUser().getEmail() || '').toLowerCase(); } catch (e) {}
  if (email && owner && email === owner) return true;
  var real = String(setting_('Teacher PIN', '') || '').trim();
  return !!real && String(pin || '').trim() === real;
}
function guard_(pin) { if (!isTeacher_(pin)) throw new Error('PIN needed: open the Settings sheet to see the Teacher PIN.'); }

function teacherBoot(pin) {
  if (!isTeacher_(pin)) return { needPin: true };
  var st = getState_();
  var url = '';
  try { url = ScriptApp.getService().getUrl(); } catch (e) {}
  return { state: st, deck: DECK, questions: QUESTIONS, sections: sections_(), rosterCount: Math.max(0, sheet_(SHEET_ROSTER).getLastRow() - 1), url: url };
}
function teacherSet(pin, patch) {
  guard_(pin);
  var st = getState_();
  var before = { qid: st.qid, open: st.open };
  ['mode', 'section', 'qid', 'open', 'revealed'].forEach(function (k) { if (patch && patch.hasOwnProperty(k)) st[k] = patch[k]; });
  if (st.qid !== before.qid || (st.open && !before.open)) st.opened = Date.now();
  if (st.mode !== 'live') { st.open = false; }
  return setState_(st);
}

function rows_() {
  var c = CacheService.getScriptCache(), cached = c.get('ROWS');
  if (cached) { try { return JSON.parse(cached); } catch (e) {} }
  var sh = ss_().getSheetByName(SHEET_ANSWERS);
  if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getRange(2, 1, sh.getLastRow() - 1, ANSWER_HEAD.length).getValues().map(function (r) {
    r[0] = r[0] instanceof Date ? r[0].getTime() : r[0];
    r[8] = r[8] === true || r[8] === 'TRUE' ? 'TRUE' : (r[8] === false || r[8] === 'FALSE' ? 'FALSE' : '');
    return r;
  });
  var s = JSON.stringify(v);
  if (s.length < 90000) c.put('ROWS', s, 3);
  return v;
}
function sections_() {
  var seen = {};
  rows_().forEach(function (r) { if (r[2] === 'live' && r[1]) seen[r[1]] = 1; });
  return Object.keys(seen).sort();
}

/* latest answer per student per part for one question */
function teacherResults(pin, qid, section, mode) {
  guard_(pin);
  var q = findQ_(qid);
  if (!q) throw new Error('Unknown question.');
  mode = mode || 'live';
  var latest = {};
  rows_().forEach(function (r) {
    if (r[5] !== qid || r[2] !== mode) return;
    if (mode === 'live' && section && r[1] !== section) return;
    latest[r[3] + '|' + r[6]] = r;
  });
  var parts = q.parts.map(function (p) {
    var list = [], counts = {}, right = 0, wrong = 0;
    Object.keys(latest).forEach(function (k) {
      var r = latest[k];
      if (r[6] !== p.id) return;
      var det = {};
      try { det = JSON.parse(r[10] || '{}'); } catch (e) {}
      if (r[8] === 'TRUE') right++; else if (r[8] === 'FALSE') wrong++;
      if (p.type === 'choice' && det.key) counts[det.key] = (counts[det.key] || 0) + 1;
      list.push({ name: r[4], key: r[3], typed: String(r[3]).indexOf('typed:') === 0, answer: r[7], correct: r[8], smiles: r[9],
        mol: det.kind === 'draw' ? det.mol : null, time: r[0] });
    });
    list.sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
    return { id: p.id, type: p.type, counts: counts, right: right, wrong: wrong, list: list };
  });
  var people = {};
  Object.keys(latest).forEach(function (k) { people[latest[k][3]] = 1; });
  return { qid: qid, parts: parts, answered: Object.keys(people).length, state: getState_() };
}

/* per-student summary for a class section (or for review), also written to the Summary sheet */
function teacherSummary(pin, section, mode) {
  guard_(pin);
  mode = mode || 'live';
  var latest = {};
  rows_().forEach(function (r) {
    if (r[2] !== mode) return;
    if (mode === 'live' && section && r[1] !== section) return;
    latest[r[3] + '|' + r[6]] = r;
  });
  var per = {};
  Object.keys(latest).forEach(function (k) {
    var r = latest[k], s = per[r[3]] || (per[r[3]] = { name: r[4], key: r[3], answered: 0, right: 0, wrong: 0 });
    s.answered++; if (r[8] === 'TRUE') s.right++; else if (r[8] === 'FALSE') s.wrong++;
    s.name = r[4];
  });
  var list = Object.keys(per).map(function (k) { return per[k]; }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
  var sh = sheet_(SHEET_SUMMARY);
  sh.clear();
  var head = [['Name', 'Student key', 'Parts answered', 'Right', 'Wrong', 'Section / mode: ' + (mode === 'live' ? (section || 'all sections') : 'review')]];
  sh.getRange(1, 1, 1, 6).setValues(head).setFontWeight('bold');
  if (list.length) sh.getRange(2, 1, list.length, 5).setValues(list.map(function (s) { return [s.name, s.key, s.answered, s.right, s.wrong]; }));
  return list;
}


