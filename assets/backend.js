/* Makes google.script.run work on a static site.
 * - API_URL set (config.js): every call is sent to the Apps Script web app (doPost in Code.gs).
 * - API_URL empty: the server code (server.js) runs right here in the browser, with the
 *   spreadsheet, cache and properties kept in localStorage. Students always get review mode.
 * Load order: config.js, chem-draw.js, backend.js, then the page script. */
(function () {
  var REMOTE = typeof API_URL === 'string' && /^https:\/\//.test(API_URL.trim());
  var PAGE = window.ANSWER_ALONG_PAGE || 'student';
  window.ANSWER_ALONG_MODE = REMOTE ? 'remote' : 'local';

  function runner(invoke) {
    function make(ok, fail) {
      var r = {
        withSuccessHandler: function (f) { return make(f, fail); },
        withFailureHandler: function (f) { return make(ok, f); }
      };
      return new Proxy(r, { get: function (t, k) {
        if (k in t) return t[k];
        return function () {
          var args = JSON.parse(JSON.stringify(Array.prototype.slice.call(arguments)));
          invoke(k, args).then(function (v) { ok && ok(v); }, function (e) { fail && fail(e instanceof Error ? e : new Error(String(e))); });
        };
      } });
    }
    return make(null, null);
  }

  if (REMOTE) {
    var url = API_URL.trim();
    window.google = { script: { run: runner(function (fn, args) {
      return fetch(url, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args }) })
        .then(function (r) { if (!r.ok) throw new Error('Server error ' + r.status); return r.json(); })
        .then(function (j) { if (!j.ok) throw new Error(j.error || 'Server error'); return j.value; });
    }) } };
    // the dashboard sends this LG's questions to the server (which makes the LG's Google Sheet)
    if (PAGE === 'teacher') document.write('<script src="assets/questions.js"><\/script>');
    return;
  }

  /* ---------- local mode: stand-ins for the Google services ---------- */
  var NS = 'aa_' + (location.pathname.replace(/[^a-z0-9]/gi, '').slice(0, 20)) + '_';
  function load() { try { return JSON.parse(localStorage.getItem(NS + 'ss') || '{}'); } catch (e) { return {}; } }
  function save(d) { localStorage.setItem(NS + 'ss', JSON.stringify(d)); }
  function plain(x) { return x instanceof Date ? x.getTime() : x; }
  function Range(sheet, r, c, nr, nc) {
    nr = nr || 1; nc = nc || 1;
    return {
      setValues: function (v) { var d = load(), s = d[sheet]; for (var i = 0; i < nr; i++) { s[r - 1 + i] = s[r - 1 + i] || []; for (var j = 0; j < nc; j++) s[r - 1 + i][c - 1 + j] = plain(v[i][j]); } save(d); return this; },
      setValue: function (v) { return this.setValues([[v]]); },
      getValues: function () { var s = load()[sheet] || [], out = []; for (var i = 0; i < nr; i++) { var row = []; for (var j = 0; j < nc; j++) { var x = (s[r - 1 + i] || [])[c - 1 + j]; row.push(x === undefined || x === null ? '' : x); } out.push(row); } return out; },
      setFontWeight: function () { return this; }
    };
  }
  function Sheet(name) {
    return {
      getRange: function (r, c, nr, nc) { return Range(name, r, c, nr, nc); },
      getLastRow: function () { return (load()[name] || []).length; },
      appendRow: function (row) { var d = load(); (d[name] = d[name] || []).push(row.map(plain)); save(d); },
      setFrozenRows: function () {},
      clear: function () { var d = load(); d[name] = []; save(d); }
    };
  }
  var SS = {
    getId: function () { return 'local'; },
    getSheetByName: function (n) { return load()[n] ? Sheet(n) : null; },
    insertSheet: function (n) { var d = load(); d[n] = []; save(d); return Sheet(n); }
  };
  var TEACHER = 'teacher@local';
  window.SpreadsheetApp = { getActiveSpreadsheet: function () { return SS; }, openById: function () { return SS; } };
  window.PropertiesService = { getScriptProperties: function () { return {
    getProperty: function (k) { return localStorage.getItem(NS + 'p_' + k); },
    setProperty: function (k, v) { localStorage.setItem(NS + 'p_' + k, v); } }; } };
  var memCache = {};
  window.CacheService = { getScriptCache: function () { return {
    get: function (k) { var x = memCache[k]; return x && x.t > Date.now() ? x.v : null; },
    put: function (k, v, sec) { memCache[k] = { v: v, t: Date.now() + sec * 1000 }; },
    remove: function (k) { delete memCache[k]; } }; } };
  window.LockService = { getScriptLock: function () { return { waitLock: function () {}, releaseLock: function () {} }; } };
  // on this device the teacher page is the owner (no PIN); students are "typed name" users
  window.Session = { getActiveUser: function () { return { getEmail: function () { return PAGE === 'teacher' ? TEACHER : ''; } }; },
                     getEffectiveUser: function () { return { getEmail: function () { return TEACHER; } }; } };
  window.ScriptApp = { getService: function () { return { getUrl: function () { return ''; } }; } };

  window.google = { script: { run: runner(function (fn, args) {
    return new Promise(function (res, rej) {
      setTimeout(function () {
        try {
          if (typeof window[fn] !== 'function') throw new Error('Unknown call: ' + fn);
          var v = window[fn].apply(null, args);
          res(v === undefined ? v : JSON.parse(JSON.stringify(v)));
        } catch (e) { console.error(e); rej(e); }
      }, 30);
    });
  }) } };

  // load the questions and the server code (synchronously, before the page script runs)
  document.write('<script src="assets/questions.js"><\/script><script src="assets/server.js"><\/script><script src="assets/local-init.js"><\/script>');
})();
