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

/* Draw: renders molecules as SVG and provides a small touch-friendly molecule editor.
   Needs Chem (chem.js). Drawing format: {atoms:[{el,x,y,chg}], bonds:[{a,b,o}]} in bond-length units. */
var Draw = (function () {
  var COL = { O: '#C0392B', N: '#2456A6', Cl: '#2E7D4F', Br: '#8A4B14', I: '#6A2C91', S: '#B08A10', F: '#2E7D4F', H: '#555555', C: '#2B2B2B' };
  var SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* implicit H and valence problems computed on the drawing itself */
  function analyse(mol) {
    var n = mol.atoms.length, sums = [], deg = [], nbs = [];
    for (var i = 0; i < n; i++) { sums.push(0); deg.push(0); nbs.push([]); }
    mol.bonds.forEach(function (b) { sums[b.a] += b.o; sums[b.b] += b.o; deg[b.a]++; deg[b.b]++; nbs[b.a].push(b.b); nbs[b.b].push(b.a); });
    return mol.atoms.map(function (a, i) {
      var v = Chem.valence(a.el, a.chg || 0);
      return { h: Math.max(0, v - sums[i]), bad: sums[i] > v, deg: deg[i], nbs: nbs[i] };
    });
  }

  function showLabel(a, info) { return a.el !== 'C' || info.deg === 0 || (a.chg || 0) !== 0; }

  function labelParts(a, info, mol) {
    // e.g. OH, HO, NH2, O-, CH3 (isolated)
    var h = info.h, el = a.el, chg = a.chg || 0;
    var hs = h ? 'H' + (h > 1 ? String(h) : '') : '';
    var cs = chg ? (Math.abs(chg) > 1 ? Math.abs(chg) : '') + (chg > 0 ? '+' : '−') : '';
    var left = false;
    if (hs && info.nbs.length) {
      var sx = 0;
      info.nbs.forEach(function (j) { sx += mol.atoms[j].x - a.x; });
      left = sx > 0.2; // neighbours on the right: write HO
    }
    return { el: el, hs: hs, cs: cs, left: left };
  }

  function bbox(mol) {
    if (!mol.atoms.length) return { x0: -1, y0: -1, x1: 1, y1: 1 };
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    mol.atoms.forEach(function (a) { x0 = Math.min(x0, a.x); y0 = Math.min(y0, a.y); x1 = Math.max(x1, a.x); y1 = Math.max(y1, a.y); });
    return { x0: x0, y0: y0, x1: x1, y1: y1 };
  }

  /* the SVG body, in model units (font sizes in units too) */
  function body(mol, opt) {
    opt = opt || {};
    var info = analyse(mol), out = [];
    var fs = 0.5, lw = opt.lw || 0.075;
    mol.bonds.forEach(function (b, bi) {
      var A = mol.atoms[b.a], B = mol.atoms[b.b];
      var dx = B.x - A.x, dy = B.y - A.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
      var s1 = showLabel(A, info[b.a]) ? 0.3 : 0, s2 = showLabel(B, info[b.b]) ? 0.3 : 0;
      var ax = A.x + ux * s1, ay = A.y + uy * s1, bx = B.x - ux * s2, by = B.y - uy * s2;
      var nx = -uy, ny = ux, col = opt.bondColor ? opt.bondColor(bi) : '#2B2B2B';
      function L(x1, y1, x2, y2) { return '<line x1="' + x1.toFixed(3) + '" y1="' + y1.toFixed(3) + '" x2="' + x2.toFixed(3) + '" y2="' + y2.toFixed(3) + '" stroke="' + col + '" stroke-width="' + lw + '" stroke-linecap="round"/>'; }
      if (b.o === 1) out.push(L(ax, ay, bx, by));
      else if (b.o === 2) { var g = 0.09; out.push(L(ax + nx * g, ay + ny * g, bx + nx * g, by + ny * g), L(ax - nx * g, ay - ny * g, bx - nx * g, by - ny * g)); }
      else { var g3 = 0.13; out.push(L(ax, ay, bx, by), L(ax + nx * g3, ay + ny * g3, bx + nx * g3, by + ny * g3), L(ax - nx * g3, ay - ny * g3, bx - nx * g3, by - ny * g3)); }
      if (opt.hitBonds) out.push('<line data-bond="' + bi + '" x1="' + A.x + '" y1="' + A.y + '" x2="' + B.x + '" y2="' + B.y + '" stroke="transparent" stroke-width="0.4"/>');
    });
    mol.atoms.forEach(function (a, i) {
      var inf = info[i];
      if (inf.bad) out.push('<circle cx="' + a.x + '" cy="' + a.y + '" r="0.36" fill="#FDE3E0" stroke="#B3261E" stroke-width="0.05"/>');
      if (opt.selected === i) out.push('<circle cx="' + a.x + '" cy="' + a.y + '" r="0.33" fill="#DCEAF5"/>');
      if (showLabel(a, inf)) {
        var p = labelParts(a, inf, mol), col = inf.bad ? '#B3261E' : (COL[a.el] || '#2B2B2B');
        out.push('<circle cx="' + a.x + '" cy="' + a.y + '" r="0.27" fill="' + (opt.bg || '#FFFFFF') + '"/>');
        var hsT = p.hs ? 'H' + (p.hs.length > 1 ? '<tspan font-size="' + (fs * 0.7) + '" dy="0.12">' + p.hs.substr(1) + '<\/tspan><tspan dy="-0.12"><\/tspan>' : '') : '';
        var csT = p.cs ? '<tspan font-size="' + (fs * 0.75) + '" dy="-0.2">' + p.cs + '<\/tspan>' : '';
        var main = esc(p.el), txt, anchor = 'middle', x = a.x;
        // keep the element letter centred on the atom; put H on the side away from the bonds
        if (p.hs && p.left) {
          out.push('<text x="' + (a.x - 0.17 * p.el.length) + '" y="' + (a.y + fs * 0.36) + '" font-size="' + fs + '" font-family="Inter, Arial, sans-serif" font-weight="700" fill="' + col + '" text-anchor="end">' + hsT + '<\/text>');
          txt = main + csT;
        } else if (p.hs) {
          txt = main;
          out.push('<text x="' + (a.x + 0.17 * p.el.length) + '" y="' + (a.y + fs * 0.36) + '" font-size="' + fs + '" font-family="Inter, Arial, sans-serif" font-weight="700" fill="' + col + '" text-anchor="start">' + hsT + csT + '<\/text>');
        } else txt = main + csT;
        out.push('<text x="' + x + '" y="' + (a.y + fs * 0.36) + '" font-size="' + fs + '" font-family="Inter, Arial, sans-serif" font-weight="700" fill="' + col + '" text-anchor="' + anchor + '">' + txt + '<\/text>');
      } else if (opt.dots) {
        out.push('<circle cx="' + a.x + '" cy="' + a.y + '" r="0.06" fill="#9A9A9A"/>');
      }
      if (opt.hitAtoms) out.push('<circle data-atom="' + i + '" cx="' + a.x + '" cy="' + a.y + '" r="0.38" fill="transparent"/>');
    });
    return out.join('');
  }

  /* a static picture: returns an <svg> string sized to fit `maxW` x `maxH` px */
  function svg(mol, maxW, maxH, opt) {
    if (!mol || !mol.atoms || !mol.atoms.length) return '<svg width="' + (maxW || 60) + '" height="' + (maxH || 30) + '"><\/svg>';
    var b = bbox(mol), pad = 0.6;
    var w = b.x1 - b.x0 + 2 * pad, h = b.y1 - b.y0 + 2 * pad;
    var scale = Math.min((maxW || 240) / w, (maxH || 140) / h, (opt && opt.maxScale) || 34);
    return '<svg role="img" aria-label="' + esc((opt && opt.label) || 'structure') + '" viewBox="' + (b.x0 - pad) + ' ' + (b.y0 - pad) + ' ' + w + ' ' + h + '" width="' + Math.round(w * scale) + '" height="' + Math.round(h * scale) + '" xmlns="http://www.w3.org/2000/svg">' + body(mol, opt) + '<\/svg>';
  }

  /* ---------------- editor ---------------- */
  function Editor(host, opts) {
    opts = opts || {};
    var self = this;
    var mol = { atoms: [], bonds: [] }, undo = [];
    var el = 'C', tool = 'draw';
    host.innerHTML =
      '<div class="ed">' +
      '<div class="ed-bar ed-els">' + ['C', 'O', 'N', 'H', 'Cl', 'Br', 'I'].map(function (e) { return '<button type="button" data-el="' + e + '" style="color:' + (COL[e] || '#2B2B2B') + '">' + e + '<\/button>'; }).join('') + '<\/div>' +
      '<div class="ed-bar ed-tools">' +
      '<button type="button" data-tool="ring6a" title="benzene ring">' + svg(ringPreview(6, true), 26, 26, { lw: 0.12 }) + '<\/button>' +
      '<button type="button" data-tool="ring6" title="6-ring">' + svg(ringPreview(6, false), 26, 26, { lw: 0.12 }) + '<\/button>' +
      '<button type="button" data-tool="ring5" title="5-ring">' + svg(ringPreview(5, false), 26, 26, { lw: 0.12 }) + '<\/button>' +
      '<button type="button" data-tool="charge" title="charge">±<\/button>' +
      '<button type="button" data-tool="erase" title="eraser">⌫<\/button>' +
      '<button type="button" data-act="undo" title="undo">↶<\/button>' +
      '<button type="button" data-act="clear" title="clear">✕<\/button>' +
      '<\/div>' +
      '<svg class="ed-canvas" xmlns="http://www.w3.org/2000/svg"><\/svg>' +
      '<div class="ed-msg"><\/div>' +
      '<\/div>';
    var canvas = host.querySelector('.ed-canvas'), msg = host.querySelector('.ed-msg');
    var view = { x: -4, y: -2.6, w: 8, h: 5.2 };

    function ringPreview(n, arom) {
      var r = 1 / (2 * Math.sin(Math.PI / n)), m = { atoms: [], bonds: [] };
      for (var k = 0; k < n; k++) m.atoms.push({ el: 'C', x: r * Math.cos(2 * Math.PI * k / n - Math.PI / 2), y: r * Math.sin(2 * Math.PI * k / n - Math.PI / 2), chg: 0 });
      for (k = 0; k < n; k++) m.bonds.push({ a: k, b: (k + 1) % n, o: arom && k % 2 === 0 ? 2 : 1 });
      return m;
    }
    function snapshot() { undo.push(JSON.stringify(mol)); if (undo.length > 60) undo.shift(); }
    function setButtons() {
      host.querySelectorAll('[data-el]').forEach(function (b) { b.classList.toggle('on', tool === 'draw' && b.getAttribute('data-el') === el); });
      host.querySelectorAll('[data-tool]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tool') === tool); });
    }
    function fitView() {
      var W = canvas.clientWidth || 320, H = canvas.clientHeight || 220;
      var unit = Math.max(26, Math.min(40, W / 9));
      var w = W / unit, h = H / unit;
      var b = bbox(mol);
      if (mol.atoms.length) {
        var cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
        var needW = b.x1 - b.x0 + 2, needH = b.y1 - b.y0 + 2;
        var k = Math.max(1, needW / w, needH / h);
        w *= k; h *= k;
        // keep the old view if everything already fits in it (so things don't jump while drawing)
        var fits = b.x0 - 0.7 >= view.x && b.x1 + 0.7 <= view.x + view.w && b.y0 - 0.7 >= view.y && b.y1 + 0.7 <= view.y + view.h && Math.abs(view.w - w) < 0.01;
        if (!fits) view = { x: cx - w / 2, y: cy - h / 2, w: w, h: h };
      } else view = { x: -w / 2, y: -h / 2, w: w, h: h };
      canvas.setAttribute('viewBox', view.x + ' ' + view.y + ' ' + view.w + ' ' + view.h);
    }
    var preview = '';
    function render() {
      fitView();
      canvas.innerHTML = body(mol, { hitAtoms: true, hitBonds: true, dots: true }) + preview;
      var info = analyse(mol), bad = info.filter(function (x) { return x.bad; }).length;
      msg.textContent = bad ? 'An atom in red has too many bonds.' : (mol.atoms.length ? '' : 'Tap to place an atom. Drag from an atom to draw a bond. Tap a bond to make it double or triple.');
      msg.className = 'ed-msg' + (bad ? ' warn' : '');
      if (opts.onChange) opts.onChange();
    }
    function pt(ev) {
      var r = canvas.getBoundingClientRect();
      return { x: view.x + (ev.clientX - r.left) / r.width * view.w, y: view.y + (ev.clientY - r.top) / r.height * view.h };
    }
    function nearestAtom(p, maxd, skip) {
      var best = -1, bd = maxd;
      mol.atoms.forEach(function (a, i) { if (i === skip) return; var d = Math.hypot(a.x - p.x, a.y - p.y); if (d < bd) { bd = d; best = i; } });
      return best;
    }
    function nearestBond(p, maxd) {
      var best = -1, bd = maxd;
      mol.bonds.forEach(function (b, i) {
        var A = mol.atoms[b.a], B = mol.atoms[b.b], dx = B.x - A.x, dy = B.y - A.y, L2 = dx * dx + dy * dy;
        var t = Math.max(0, Math.min(1, ((p.x - A.x) * dx + (p.y - A.y) * dy) / L2));
        var d = Math.hypot(A.x + t * dx - p.x, A.y + t * dy - p.y);
        if (d < bd && t > 0.15 && t < 0.85) { bd = d; best = i; }
      });
      return best;
    }
    function neighbours(i) { var r = []; mol.bonds.forEach(function (b) { if (b.a === i) r.push(b.b); if (b.b === i) r.push(b.a); }); return r; }
    function hasBond(i, j) { return mol.bonds.some(function (b) { return (b.a === i && b.b === j) || (b.a === j && b.b === i); }); }
    function freeAngle(i) {
      var a = mol.atoms[i], nb = neighbours(i).map(function (j) { return Math.atan2(mol.atoms[j].y - a.y, mol.atoms[j].x - a.x); });
      if (!nb.length) return -Math.PI / 6;
      if (nb.length === 1) {
        var t = nb[0], c1 = t + 2 * Math.PI / 3, c2 = t - 2 * Math.PI / 3;
        // zig-zag: prefer the candidate that points rightwards, then the one with opposite vertical sense
        var s1 = Math.cos(c1) - 0.3 * Math.sin(c1) * Math.sign(Math.sin(t) || 1);
        var s2 = Math.cos(c2) - 0.3 * Math.sin(c2) * Math.sign(Math.sin(t) || 1);
        return s1 >= s2 ? c1 : c2;
      }
      nb.sort(function (x, y) { return x - y; });
      var best = 0, gap = -1;
      for (var k = 0; k < nb.length; k++) {
        var x0 = nb[k], x1 = k + 1 < nb.length ? nb[k + 1] : nb[0] + 2 * Math.PI, g = x1 - x0;
        if (g > gap) { gap = g; best = x0 + g / 2; }
      }
      return best;
    }
    function addAtom(x, y, e) { mol.atoms.push({ el: e || 'C', x: x, y: y, chg: 0 }); return mol.atoms.length - 1; }
    function bondTo(i, x, y, e) {
      var j = nearestAtom({ x: x, y: y }, 0.32, i);
      if (j < 0) j = addAtom(x, y, e);
      if (j !== i && !hasBond(i, j)) mol.bonds.push({ a: i, b: j, o: 1 });
      return j;
    }
    function snapEnd(a, p) {
      var ang = Math.atan2(p.y - a.y, p.x - a.x), step = Math.PI / 6;
      ang = Math.round(ang / step) * step;
      var x = a.x + Math.cos(ang), y = a.y + Math.sin(ang);
      var j = nearestAtom(p, 0.4, -1);
      return j >= 0 ? { x: mol.atoms[j].x, y: mol.atoms[j].y, j: j } : { x: x, y: y, j: -1 };
    }
    function placeRing(n, arom, p, atomIdx) {
      var r = 1 / (2 * Math.sin(Math.PI / n)), cx, cy, start, ids = [];
      if (atomIdx >= 0) {
        var a = mol.atoms[atomIdx], ang = freeAngle(atomIdx);
        cx = a.x + r * Math.cos(ang); cy = a.y + r * Math.sin(ang); start = ang + Math.PI;
      } else { cx = p.x; cy = p.y; start = -Math.PI / 2; }
      for (var k = 0; k < n; k++) {
        var x = cx + r * Math.cos(start + 2 * Math.PI * k / n), y = cy + r * Math.sin(start + 2 * Math.PI * k / n);
        if (k === 0 && atomIdx >= 0) { ids.push(atomIdx); continue; }
        var j = nearestAtom({ x: x, y: y }, 0.3, -1);
        ids.push(j >= 0 ? j : addAtom(x, y, 'C'));
      }
      for (k = 0; k < n; k++) {
        var i1 = ids[k], i2 = ids[(k + 1) % n];
        if (!hasBond(i1, i2)) mol.bonds.push({ a: i1, b: i2, o: arom && k % 2 === 1 ? 2 : 1 });
      }
    }
    function eraseAtom(i) {
      mol.bonds = mol.bonds.filter(function (b) { return b.a !== i && b.b !== i; })
        .map(function (b) { return { a: b.a > i ? b.a - 1 : b.a, b: b.b > i ? b.b - 1 : b.b, o: b.o }; });
      mol.atoms.splice(i, 1);
    }
    function cleanup() { // remove isolated carbons left by erasing bonds? keep: students may want them
    }

    var drag = null;
    canvas.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      canvas.setPointerCapture(ev.pointerId);
      var p = pt(ev), ai = nearestAtom(p, 0.38, -1), bi = ai < 0 ? nearestBond(p, 0.25) : -1;
      drag = { p0: p, ai: ai, bi: bi, moved: false };
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (!drag) return;
      var p = pt(ev);
      if (Math.hypot(p.x - drag.p0.x, p.y - drag.p0.y) > 0.35) drag.moved = true;
      if (drag.moved && tool === 'draw') {
        var from = drag.ai >= 0 ? mol.atoms[drag.ai] : drag.p0, end = snapEnd(from, p);
        preview = '<line x1="' + from.x + '" y1="' + from.y + '" x2="' + end.x + '" y2="' + end.y + '" stroke="#2456A6" stroke-width="0.07" stroke-dasharray="0.15 0.1"/>';
        canvas.innerHTML = body(mol, { hitAtoms: true, hitBonds: true, dots: true }) + preview;
      }
    });
    function finish(ev) {
      if (!drag) return;
      var d = drag; drag = null; preview = '';
      var p = pt(ev);
      snapshot();
      var changed = true;
      if (tool === 'erase') {
        if (d.ai >= 0) eraseAtom(d.ai); else if (d.bi >= 0) mol.bonds.splice(d.bi, 1); else changed = false;
      } else if (tool === 'charge') {
        if (d.ai >= 0) { var a = mol.atoms[d.ai]; a.chg = a.chg === 0 ? -1 : (a.chg === -1 ? 1 : 0); } else changed = false;
      } else if (tool.indexOf('ring') === 0) {
        placeRing(tool === 'ring5' ? 5 : 6, tool === 'ring6a', d.p0, d.ai);
      } else if (d.moved) {
        var start = d.ai;
        if (start < 0) start = addAtom(d.p0.x, d.p0.y, el);
        var end = snapEnd(mol.atoms[start], p);
        if (end.j >= 0 && end.j !== start) { if (!hasBond(start, end.j)) mol.bonds.push({ a: start, b: end.j, o: 1 }); }
        else if (end.j !== start) bondTo(start, end.x, end.y, el);
      } else if (d.ai >= 0) {
        var at = mol.atoms[d.ai];
        if (at.el !== el) at.el = el;
        else { var ang = freeAngle(d.ai); bondTo(d.ai, at.x + Math.cos(ang), at.y + Math.sin(ang), 'C'); }
      } else if (d.bi >= 0) {
        var b = mol.bonds[d.bi]; b.o = b.o === 3 ? 1 : b.o + 1;
      } else {
        addAtom(d.p0.x, d.p0.y, el);
      }
      if (!changed) undo.pop();
      render();
    }
    canvas.addEventListener('pointerup', finish);
    canvas.addEventListener('pointercancel', function () { drag = null; preview = ''; render(); });
    host.querySelectorAll('[data-el]').forEach(function (b) { b.addEventListener('click', function () { el = b.getAttribute('data-el'); tool = 'draw'; setButtons(); }); });
    host.querySelectorAll('[data-tool]').forEach(function (b) { b.addEventListener('click', function () { var t = b.getAttribute('data-tool'); tool = tool === t ? 'draw' : t; setButtons(); }); });
    host.querySelector('[data-act="undo"]').addEventListener('click', function () { if (undo.length) { mol = JSON.parse(undo.pop()); render(); } });
    host.querySelector('[data-act="clear"]').addEventListener('click', function () { if (mol.atoms.length) { snapshot(); mol = { atoms: [], bonds: [] }; render(); } });
    setButtons();
    setTimeout(render, 0);
    window.addEventListener('resize', function () { render(); });

    self.getMol = function () { return JSON.parse(JSON.stringify(mol)); };
    self.setMol = function (m) { mol = JSON.parse(JSON.stringify(m || { atoms: [], bonds: [] })); undo = []; render(); };
    self.isEmpty = function () { return !mol.atoms.length; };
    self.hasProblems = function () { return analyse(mol).some(function (x) { return x.bad; }); };
    self.smiles = function () { return Chem.toSmiles(Chem.fromDrawing(mol)); };
  }

  return { svg: svg, Editor: Editor, analyse: analyse, esc: esc };
})();

