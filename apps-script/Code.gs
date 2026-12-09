/**
 * Answer along: the server for the GitHub Pages website (ccbkierulf.github.io/chem).
 * Set up ONCE (see SETUP.txt). It serves every LG:
 *   - the website's teacher dashboard sends the current LG's questions here when it opens;
 *   - the first time a new LG arrives, a new Google Sheet "Chem 3 LG x.y" is made in the Drive
 *     folder "Chem 3 answer along", and that LG's answers are saved there.
 * C. C. B. Kierulf · PSHS-NMC
 */

var SHEET_ANSWERS = 'Answers', SHEET_ROSTER = 'Roster', SHEET_SUMMARY = 'Summary', SHEET_DECK = 'Questions (do not edit)';
var ANSWER_HEAD = ['Time', 'Class section', 'Mode', 'Student key', 'Name', 'Question', 'Part', 'Answer', 'Correct', 'SMILES', 'Detail'];
var FOLDER_NAME = 'Chem 3 answer along';
var POLL_SECONDS = 4; // how often phones check for the next question
// fingerprint of the teacher passcode: SHA-256 of "answer-along:" + passcode (same as config.js on the website)
var TEACHER_PASSCODE_SHA256 = 'e91e51922438dfbb4353d9962371ebc48d694155aca1d00a2618b68b2207e4e6';

function props_() { return PropertiesService.getScriptProperties(); }

/* ---------------- setup (run once from the editor: it asks for permission) ---------------- */
function setup() {
  var f = folder_();
  if (!props_().getProperty('STATE')) setState_({ mode: 'off', section: '', qid: '', open: false, revealed: false });
  Logger.log('Setup done. Your LG sheets will appear in this Drive folder: ' + f.getUrl());
  return 'Setup done.';
}

function folder_() {
  var id = props_().getProperty('FOLDER_ID');
  if (id) { try { var f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  var it = DriveApp.getFoldersByName(FOLDER_NAME), folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
  props_().setProperty('FOLDER_ID', folder.getId());
  return folder;
}

/* ---------------- one Google Sheet per LG ---------------- */
function activeId_() { return props_().getProperty('ACTIVE_DECK') || ''; }
function lgName_(deck) {
  var lg = String(deck.title || deck.id).split('·')[0].trim();
  return (deck.course || 'Chem 3') + ' ' + lg;                      // e.g. "Chem 3 LG 3.3–3.6"
}
function lgSheetId_(deckId) {
  var id = props_().getProperty('SS_' + deckId);
  if (id) { try { if (!DriveApp.getFileById(id).isTrashed()) return id; } catch (e) {} }
  return '';
}
function makeLgSheet_(deck) {
  var ss = SpreadsheetApp.create(lgName_(deck));
  DriveApp.getFileById(ss.getId()).moveTo(folder_());
  var first = ss.getSheets()[0];
  first.setName(SHEET_ANSWERS);
  first.getRange(1, 1, 1, ANSWER_HEAD.length).setValues([ANSWER_HEAD]).setFontWeight('bold');
  first.setFrozenRows(1);
  props_().setProperty('SS_' + deck.id, ss.getId());
  return ss.getId();
}
var SS_MEMO = null;
function ss_() {
  if (SS_MEMO) return SS_MEMO;
  var id = activeId_() && lgSheetId_(activeId_());
  if (!id) throw new Error('No lesson is open yet. Ask your teacher to open the dashboard.');
  return (SS_MEMO = SpreadsheetApp.openById(id));
}
function sheet_(name, head) {
  var ss = ss_(), sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (head) { sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold'); sh.setFrozenRows(1); }
  }
  return sh;
}

/* the LG's questions are kept in a hidden tab of its sheet (and cached) */
var DECK_MEMO = null;
function activeDeck_() {
  if (DECK_MEMO) return DECK_MEMO;
  var id = activeId_();
  if (!id) throw new Error('No lesson is open yet. Ask your teacher to open the dashboard.');
  var c = CacheService.getScriptCache(), s = c.get('DECK_' + id);
  if (!s) {
    var sh = ss_().getSheetByName(SHEET_DECK);
    if (!sh || sh.getLastRow() < 1) throw new Error('This lesson has no questions yet. Ask your teacher to open the dashboard.');
    s = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(function (r) { return String(r[0]).slice(1); }).join('');
    try { c.put('DECK_' + id, s, 21600); } catch (e) {}
  }
  return (DECK_MEMO = JSON.parse(s));
}
function saveDeck_(upload) {
  var deck = upload && upload.deck, qs = upload && upload.questions;
  if (!deck || !/^[\w.\-]{1,60}$/.test(String(deck.id || '')) || !Array.isArray(qs) || !qs.length) throw new Error('The website sent no questions.');
  var json = JSON.stringify({ deck: deck, questions: qs });
  var hash = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, json, Utilities.Charset.UTF_8));
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ssId = lgSheetId_(deck.id) || makeLgSheet_(deck);
    if (props_().getProperty('HASH_' + deck.id) !== hash) {
      var ss = SpreadsheetApp.openById(ssId), sh = ss.getSheetByName(SHEET_DECK) || ss.insertSheet(SHEET_DECK);
      sh.clear();
      var rows = [];
      // each cell holds a piece; the leading ~ keeps Sheets from reading a piece as a formula or a number
      for (var i = 0; i < json.length; i += 40000) rows.push(['~' + json.substr(i, 40000)]);
      sh.getRange(1, 1, rows.length, 1).setNumberFormat('@').setValues(rows);
      sh.hideSheet();
      props_().setProperty('HASH_' + deck.id, hash);
      CacheService.getScriptCache().remove('DECK_' + deck.id);
    }
    if (activeId_() !== deck.id) {
      props_().setProperty('ACTIVE_DECK', deck.id);
      setState_({ mode: 'off', section: getState_().section || '', qid: '', open: false, revealed: false });
    }
  } finally { lock.releaseLock(); }
  SS_MEMO = null; DECK_MEMO = null;
}

/* ---------------- web app ---------------- */
function doGet(e) {
  return ContentService.createTextOutput('Answer along server is running. Students and teacher: use https://ccbkierulf.github.io/chem/');
}

/* JSON API for the GitHub Pages site (config.js > API_URL). Only these calls are allowed. */
function doPost(e) {
  var fns = { studentBoot: studentBoot, setMyName: setMyName, getState: getState, getQuestion: getQuestion,
    getReview: getReview, submitAnswer: submitAnswer, teacherBoot: teacherBoot, teacherSet: teacherSet,
    teacherResults: teacherResults, teacherSummary: teacherSummary };
  var out;
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!fns.hasOwnProperty(req.fn)) throw new Error('Unknown call.');
    out = { ok: true, value: fns[req.fn].apply(null, req.args || []) };
  } catch (err) {
    out = { ok: false, error: String((err && err.message) || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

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
  return { mode: s.mode || 'off', qid: s.qid || '', open: !!s.open, revealed: !!s.revealed, ver: s.ver || 0, opened: s.opened || 0, poll: POLL_SECONDS };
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
  return { me: me_(typedName), state: publicState_(), outline: outline_(), deck: activeDeck_().deck };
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
  return activeDeck_().questions.map(function (q) { return { id: q.id, act: q.act, slide: q.slide, title: q.title }; });
}
function findQ_(qid) {
  var qs = activeDeck_().questions;
  for (var i = 0; i < qs.length; i++) if (qs[i].id === qid) return qs[i];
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
  return { mode: 'review', questions: activeDeck_().questions.map(studentQ_), mine: mine };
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
  CacheService.getScriptCache().remove('ROWS_' + activeId_());
  var out = { ok: true, correct: g.correct };
  if (mode === 'review') out.key = answerKey_(q).filter(function (k) { return k.id === part.id; })[0];
  return out;
}

/* ---------------- teacher calls ---------------- */
function isTeacher_(pin) {
  pin = String(pin || '').trim();
  if (!pin) return false;
  var d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'answer-along:' + pin, Utilities.Charset.UTF_8);
  var hex = d.map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
  return hex === TEACHER_PASSCODE_SHA256;
}
function guard_(pin) { if (!isTeacher_(pin)) throw new Error('Wrong teacher passcode.'); }

/* upload: {deck, questions} from the website; a new LG gets its own Google Sheet here */
function teacherBoot(pin, upload) {
  if (!isTeacher_(pin)) return { needPin: true };
  if (upload) saveDeck_(upload);
  var d = activeDeck_();
  return { state: getState_(), deck: d.deck, questions: d.questions, sections: sections_(), url: '',
    sheetUrl: ss_().getUrl(), sheetName: ss_().getName() };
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
  var c = CacheService.getScriptCache(), cached = c.get('ROWS_' + activeId_());
  if (cached) { try { return JSON.parse(cached); } catch (e) {} }
  var sh = ss_().getSheetByName(SHEET_ANSWERS);
  if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getRange(2, 1, sh.getLastRow() - 1, ANSWER_HEAD.length).getValues().map(function (r) {
    r[0] = r[0] instanceof Date ? r[0].getTime() : r[0];
    r[8] = r[8] === true || r[8] === 'TRUE' ? 'TRUE' : (r[8] === false || r[8] === 'FALSE' ? 'FALSE' : '');
    return r;
  });
  var s = JSON.stringify(v);
  if (s.length < 90000) c.put('ROWS_' + activeId_(), s, 3);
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


/* ---------------- molecule toolkit (same code runs in the pages) ---------------- */
/* Chem: tiny molecule toolkit shared by the server (Apps Script) and the pages.
   Molecule (drawing) format: {atoms:[{el:'C', x:0, y:0, chg:0}], bonds:[{a:0, b:1, o:1}]}
   Coordinates are in bond-length units, y pointing down. */
var Chem = (function () {
  var BASE = { C: 4, N: 3, O: 2, S: 2, P: 3, B: 3, F: 1, Cl: 1, Br: 1, I: 1, H: 1 };
  var ORGANIC = { B: 1, C: 1, N: 1, O: 1, P: 1, S: 1, F: 1, Cl: 1, Br: 1, I: 1 };

  function valence(el, chg) {
    var b = BASE[el];
    if (b === undefined) return 0;
    chg = chg || 0;
    if (el === 'C' || el === 'B') return b - Math.abs(chg);
    return b + chg;
  }

  /* ---------- graph helpers ---------- */
  // graph: {atoms:[{el, chg, arom, h}], bonds:[{a,b,o}]}, o is 1,2,3 or 'a' (aromatic)
  function bondVal(o) { return o === 'a' ? 1.5 : o; }

  function adjacency(g) {
    var adj = g.atoms.map(function () { return []; });
    g.bonds.forEach(function (bd, i) {
      adj[bd.a].push({ n: bd.b, o: bd.o, i: i });
      adj[bd.b].push({ n: bd.a, o: bd.o, i: i });
    });
    return adj;
  }

  /* simple cycles of length 5 or 6 (molecules here are small) */
  function smallRings(g, adj) {
    var rings = [], seen = {};
    function dfs(start, cur, path, inPath) {
      if (path.length > 6) return;
      adj[cur].forEach(function (e) {
        if (e.n === start && path.length >= 5) {
          var key = path.slice().sort(function (x, y) { return x - y; }).join(',');
          if (!seen[key]) { seen[key] = 1; rings.push(path.slice()); }
        } else if (!inPath[e.n] && e.n > start) {
          inPath[e.n] = 1; path.push(e.n);
          dfs(start, e.n, path, inPath);
          path.pop(); inPath[e.n] = 0;
        }
      });
    }
    for (var s = 0; s < g.atoms.length; s++) { var ip = {}; ip[s] = 1; dfs(s, s, [s], ip); }
    return rings;
  }

  /* Kekulé benzene rings (alternating 1/2 in a 6-ring of C/N) become aromatic */
  function perceiveAromatic(g) {
    var adj = adjacency(g);
    smallRings(g, adj).forEach(function (ring) {
      if (ring.length !== 6) return;
      var idx = [], ok = true;
      for (var k = 0; k < 6; k++) {
        var a = ring[k], b = ring[(k + 1) % 6], found = -1;
        adj[a].forEach(function (e) { if (e.n === b) found = e.i; });
        if (found < 0) { ok = false; break; }
        idx.push(found);
      }
      if (!ok) return;
      var ords = idx.map(function (i) { return g.bonds[i].o; });
      var allArom = ords.every(function (o) { return o === 'a'; });
      var alt = ords.every(function (o, k) { return o === (k % 2 ? ords[1] : ords[0]); }) &&
        ((ords[0] === 1 && ords[1] === 2) || (ords[0] === 2 && ords[1] === 1));
      var cn = ring.every(function (a) { return g.atoms[a].el === 'C' || g.atoms[a].el === 'N'; });
      if ((alt && cn) || allArom) {
        idx.forEach(function (i) { g.bonds[i].o = 'a'; });
        ring.forEach(function (a) { g.atoms[a].arom = true; });
      }
    });
    return g;
  }

  function fillHydrogens(g) {
    var sums = g.atoms.map(function () { return 0; });
    g.bonds.forEach(function (bd) { sums[bd.a] += bondVal(bd.o); sums[bd.b] += bondVal(bd.o); });
    var problems = [];
    g.atoms.forEach(function (at, i) {
      var v = valence(at.el, at.chg);
      var s = Math.floor(sums[i] + 1e-9);
      if (at.hFixed === undefined) at.h = Math.max(0, v - s);
      else at.h = at.hFixed;
      if (sums[i] - 1e-9 > v) problems.push(i);
    });
    g.problems = problems;
    return g;
  }

  /* ---------- drawing -> graph ---------- */
  function fromDrawing(mol) {
    var atoms = (mol && mol.atoms) || [], bonds = (mol && mol.bonds) || [];
    // drop explicit H atoms that hang on one heavy atom by a single bond
    var keep = [], map = {};
    var deg = atoms.map(function () { return 0; });
    bonds.forEach(function (bd) { deg[bd.a]++; deg[bd.b]++; });
    atoms.forEach(function (at, i) {
      if (at.el === 'H' && !at.chg && deg[i] === 1) return;
      map[i] = keep.length; keep.push({ el: at.el, chg: at.chg || 0, arom: false });
    });
    var gb = [];
    bonds.forEach(function (bd) {
      if (map[bd.a] === undefined || map[bd.b] === undefined) return;
      if (bd.a === bd.b) return;
      gb.push({ a: map[bd.a], b: map[bd.b], o: bd.o });
    });
    var g = { atoms: keep, bonds: gb };
    perceiveAromatic(g);
    fillHydrogens(g);
    return g;
  }

  /* ---------- SMILES parser (organic subset) ---------- */
  function parseSmiles(s) {
    var atoms = [], bonds = [], stack = [], prev = -1, pendingBond = null, rings = {};
    var i = 0;
    function addAtom(el, arom, chg, hFixed) {
      var idx = atoms.length;
      var at = { el: el, chg: chg || 0, arom: !!arom };
      if (hFixed !== undefined) at.hFixed = hFixed;
      atoms.push(at);
      if (prev >= 0) {
        var o = pendingBond;
        if (o === null) o = (arom && atoms[prev].arom) ? 'a' : 1;
        bonds.push({ a: prev, b: idx, o: o });
      }
      pendingBond = null; prev = idx;
    }
    while (i < s.length) {
      var c = s[i];
      if (c === '(') { stack.push(prev); i++; continue; }
      if (c === ')') { prev = stack.pop(); i++; continue; }
      if (c === '-') { pendingBond = 1; i++; continue; }
      if (c === '=') { pendingBond = 2; i++; continue; }
      if (c === '#') { pendingBond = 3; i++; continue; }
      if (c === ':') { pendingBond = 'a'; i++; continue; }
      if (c === '.') { prev = -1; i++; continue; }
      if (c === '/' || c === '\\') { i++; continue; }
      if (/[0-9%]/.test(c)) {
        var num;
        if (c === '%') { num = s.substr(i + 1, 2); i += 3; } else { num = c; i++; }
        if (rings[num]) {
          var r = rings[num], o2 = pendingBond !== null ? pendingBond : (r.o !== null ? r.o : ((atoms[r.atom].arom && atoms[prev].arom) ? 'a' : 1));
          bonds.push({ a: r.atom, b: prev, o: o2 });
          delete rings[num]; pendingBond = null;
        } else { rings[num] = { atom: prev, o: pendingBond }; pendingBond = null; }
        continue;
      }
      if (c === '[') {
        var j = s.indexOf(']', i), body = s.substring(i + 1, j);
        var m = /^(\d*)([A-Z][a-z]?|[a-z][a-z]?)(@*)(H(\d*))?([+-]+\d*)?/.exec(body);
        var el = m[2], arom = el[0] === el[0].toLowerCase();
        if (arom) el = el[0].toUpperCase() + el.substr(1);
        var h = m[4] ? (m[5] ? parseInt(m[5], 10) : 1) : 0;
        var chg = 0;
        if (m[6]) {
          var sign = m[6][0] === '+' ? 1 : -1, rest = m[6].substr(1);
          chg = /^\d+$/.test(rest) ? sign * parseInt(rest, 10) : sign * m[6].length;
        }
        addAtom(el, arom, chg, h);
        i = j + 1; continue;
      }
      var two = s.substr(i, 2);
      if (two === 'Cl' || two === 'Br') { addAtom(two, false, 0); i += 2; continue; }
      if (/[BCNOPSFI]/.test(c)) { addAtom(c, false, 0); i++; continue; }
      if (/[bcnops]/.test(c)) { addAtom(c.toUpperCase(), true, 0); i++; continue; }
      throw new Error('Cannot read SMILES at "' + s.substr(i) + '"');
    }
    var g = { atoms: atoms, bonds: bonds };
    perceiveAromatic(g);
    fillHydrogens(g);
    return g;
  }

  /* ---------- isomorphism ---------- */
  function invariants(g, adj) {
    var inv = g.atoms.map(function (a, i) {
      return [a.el, a.chg, a.arom ? 1 : 0, a.h, adj[i].length].join('|');
    });
    for (var round = 0; round < 4; round++) {
      inv = inv.map(function (v, i) {
        var nb = adj[i].map(function (e) { return e.o + ':' + inv[e.n]; }).sort().join(',');
        return hash(v + '>' + nb);
      });
    }
    return inv;
  }
  function hash(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) { h = ((h << 5) + h + str.charCodeAt(i)) | 0; }
    return String(h);
  }

  function same(g1, g2) {
    if (!g1 || !g2) return false;
    if (g1.atoms.length !== g2.atoms.length || g1.bonds.length !== g2.bonds.length) return false;
    if ((g1.problems && g1.problems.length) || (g2.problems && g2.problems.length)) return false;
    var a1 = adjacency(g1), a2 = adjacency(g2);
    var i1 = invariants(g1, a1), i2 = invariants(g2, a2);
    if (i1.slice().sort().join() !== i2.slice().sort().join()) return false;
    var n = g1.atoms.length, map = new Array(n), used = new Array(n);
    var order = []; // BFS order over g1 for good pruning
    var vis = new Array(n);
    for (var s = 0; s < n; s++) {
      if (vis[s]) continue;
      var q = [s]; vis[s] = true;
      while (q.length) { var x = q.shift(); order.push(x); a1[x].forEach(function (e) { if (!vis[e.n]) { vis[e.n] = true; q.push(e.n); } }); }
    }
    function bondOrder(adj, x, y) {
      for (var k = 0; k < adj[x].length; k++) if (adj[x][k].n === y) return adj[x][k].o;
      return null;
    }
    function ok(x, y) {
      if (i1[x] !== i2[y]) return false;
      for (var k = 0; k < a1[x].length; k++) {
        var nb = a1[x][k].n;
        if (map[nb] !== undefined) { if (bondOrder(a2, y, map[nb]) !== a1[x][k].o) return false; }
      }
      return true;
    }
    function rec(d) {
      if (d === n) return true;
      var x = order[d];
      for (var y = 0; y < n; y++) {
        if (used[y] || !ok(x, y)) continue;
        map[x] = y; used[y] = true;
        if (rec(d + 1)) return true;
        map[x] = undefined; used[y] = false;
      }
      return false;
    }
    return rec(0);
  }

  /* ---------- SMILES writer (for display, not canonical) ---------- */
  function toSmiles(g) {
    if (!g.atoms.length) return '';
    var adj = adjacency(g), n = g.atoms.length, visited = new Array(n), ringNum = 0;
    var closures = {}; // bondIndex -> number
    var treeEdge = {};
    // first pass: find ring-closure bonds via DFS
    var vis2 = new Array(n);
    function mark(x, parentBond) {
      vis2[x] = true;
      adj[x].forEach(function (e) {
        if (e.i === parentBond) return;
        if (vis2[e.n]) { if (!treeEdge[e.i] && closures[e.i] === undefined) closures[e.i] = ++ringNum; }
        else { treeEdge[e.i] = true; mark(e.n, e.i); }
      });
    }
    var parts = [];
    for (var s = 0; s < n; s++) {
      if (vis2[s]) continue;
      mark(s, -1);
      parts.push(s);
    }
    function atomStr(i) {
      var a = g.atoms[i], el = a.arom ? a.el.toLowerCase() : a.el;
      if (a.chg || !ORGANIC[a.el]) {
        var hs = a.h ? 'H' + (a.h > 1 ? a.h : '') : '';
        var cs = a.chg ? (a.chg > 0 ? '+' : '-') + (Math.abs(a.chg) > 1 ? Math.abs(a.chg) : '') : '';
        return '[' + el + hs + cs + ']';
      }
      return el;
    }
    function bondStr(o, x, y) {
      if (o === 2) return '=';
      if (o === 3) return '#';
      if (o === 'a' && !(g.atoms[x].arom && g.atoms[y].arom)) return ':';
      return '';
    }
    function walk(x, parentBond) {
      visited[x] = true;
      var out = atomStr(x);
      adj[x].forEach(function (e) {
        if (closures[e.i] !== undefined) out += bondStr(e.o, x, e.n) + closures[e.i];
      });
      var kids = adj[x].filter(function (e) { return e.i !== parentBond && treeEdge[e.i] && !visited[e.n]; });
      kids.forEach(function (e, k) {
        if (visited[e.n]) return;
        var sub = bondStr(e.o, x, e.n) + walk(e.n, e.i);
        out += (k < kids.length - 1) ? '(' + sub + ')' : sub;
      });
      return out;
    }
    return parts.map(function (p) { return walk(p, -1); }).join('.');
  }

  /* ---------- names ---------- */
  function normName(s) {
    return String(s || '').toLowerCase().replace(/[’'‘`]/g, '').replace(/[^a-z0-9]/g, '');
  }
  function nameMatches(answer, names) {
    var n = normName(answer);
    if (!n) return false;
    return (names || []).some(function (x) { return normName(x) === n; });
  }

  function isEmptyDrawing(mol) { return !mol || !mol.atoms || !mol.atoms.length; }

  return {
    valence: valence, fromDrawing: fromDrawing, parseSmiles: parseSmiles, same: same,
    toSmiles: toSmiles, normName: normName, nameMatches: nameMatches, isEmptyDrawing: isEmptyDrawing,
    perceiveAromatic: perceiveAromatic, fillHydrogens: fillHydrogens
  };
})();
if (typeof module !== 'undefined') module.exports = Chem;
