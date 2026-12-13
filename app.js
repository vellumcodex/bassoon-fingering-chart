/* ファゴット運指表 — Fagottisten Atelier */
const KEYS=[[3, "M31 50.8 A10.5 10.5 0 1 0 31 69.2 Z", ""], [2, "M33 37 C37.5 42 43 50 43 60 Q43 68.5 38 68.5 Q33 68.5 33 62 Z", ""], [1, "M45 37 C49.5 42 55 50 55 60 Q55 68.5 50 68.5 Q45 68.5 45 62 Z", ""], [4, "M21 73 Q21 71.5 23 71.5 L33 71.5 Q35 71.5 35 73.5 L35 118 Q34 121 32.5 118 L20 79 Q19.5 74 21 73 Z", ""], [29, "M42.0 72.0 H43.0 A4.5 4.5 0 0 1 47.5 76.5 V81.5 A4.5 4.5 0 0 1 43.0 86.0 H42.0 A4.5 4.5 0 0 1 37.5 81.5 V76.5 A4.5 4.5 0 0 1 42.0 72.0 Z", ""], [5, "M0 -16.56 Q7.47 -5.85 6.5 0 A6.5 6.5 0 1 1 -6.5 0 Q-7.47 -5.85 0 -16.56 Z", "translate(63 46.5) rotate(28.9)"], [6, "M0 -14.87 Q7.47 -5.85 6.5 0 A6.5 6.5 0 1 1 -6.5 0 Q-7.47 -5.85 0 -14.87 Z", "translate(65.5 61) rotate(47.7)"], [7, "M0 -30.41 Q7.47 -5.85 6.5 0 A6.5 6.5 0 1 1 -6.5 0 Q-7.47 -5.85 0 -30.41 Z", "translate(66 77) rotate(80.5)"], [8, "M0 -16.28 Q6.32 -4.95 5.5 0 A5.5 5.5 0 1 1 -5.5 0 Q-6.32 -4.95 0 -16.28 Z", "translate(63 92) rotate(132.5)"], [9, "M51.5 108.0 A7.5 5.5 0 1 0 66.5 108.0 A7.5 5.5 0 1 0 51.5 108.0 Z", ""], [10, "M0 -14.53 Q6.90 -5.40 6 0 A6 6 0 1 1 -6 0 Q-6.90 -5.40 0 -14.53 Z", "translate(145.5 40.5) rotate(-26.6)"], [11, "M132.0 60.3 A6.7 6.7 0 1 0 145.39999999999998 60.3 A6.7 6.7 0 1 0 132.0 60.3 Z", ""], [12, "M121 81.5 L152 81.5 Q152.5 83 150 86 Q146 90 139 89 Q130 88 121 81.5 Z", ""], [13, "M130.2 106.0 A7.5 7.5 0 1 0 145.2 106.0 A7.5 7.5 0 1 0 130.2 106.0 Z", ""], [14, "M131.2 143.3 A7.5 7.5 0 1 0 146.2 143.3 A7.5 7.5 0 1 0 131.2 143.3 Z", ""], [15, "M187 154.5 C178 153 166 154 162 160 C158.5 166 161 173 166 173.5 L187 163 Z", ""], [16, "M187 167.5 L168 177.5 C164 179.5 163.5 184 166 187.5 C170 193 180 191.5 184 185 Q187 179 187 167.5 Z", ""], [17, "M46 262 L46 252 C46 238 60 223 76 221.5 C84 221 87 226 85 230.5 C83.5 234 79 235.5 73 235.5 C62 236 52 241 49 252 L49 262 Z", ""], [18, "M0 -19.00 Q16.10 -12.60 14 0 A14 14 0 1 1 -14 0 Q-16.10 -12.60 0 -19.00 Z", "translate(67 253.5) rotate(90.0)"], [19, "M62 276 Q62 272.5 65.5 271 L83 263.5 Q86 262.5 87.5 265.5 L90 273 Q91 276 88 277.5 L66 287 Q62 288.5 62 285 Z", ""], [20, "M69 294 Q69 290.5 72.5 289 L89 281 Q93 279.5 96.5 281.5 Q100.5 285 99.5 291 Q98 299 91 299.5 L73 300 Q69 300 69 297 Z", ""], [21, "M0 -13.60 Q5.75 -4.50 5 0 A5 5 0 1 1 -5 0 Q-5.75 -4.50 0 -13.60 Z", "translate(126 222.5) rotate(-54.0)"], [22, "M131.8 243.7 A7.0 7.0 0 1 0 145.8 243.7 A7.0 7.0 0 1 0 131.8 243.7 Z", ""], [23, "M133.7 292.5 A8.0 8.0 0 1 0 149.7 292.5 A8.0 8.0 0 1 0 133.7 292.5 Z", ""], [24, "M0 -28.04 Q6.32 -4.95 5.5 0 A5.5 5.5 0 1 1 -5.5 0 Q-6.32 -4.95 0 -28.04 Z", "translate(134 317) rotate(86.9)"], [25, "M0 -32.69 Q9.20 -7.20 8 0 A8 8 0 1 1 -8 0 Q-9.20 -7.20 0 -32.69 Z", "translate(127.5 331) rotate(96.1)"], [28, "M84 352 Q81 356 83 362 Q87 369.5 98 370 L108 370 Q110 370 110 368 L108 361 L97 353 Q90 349.5 84 352 Z", ""], [26, "M-5.8 -8.0 H5.8 A2.2 2.2 0 0 1 8.0 -5.8 V5.8 A2.2 2.2 0 0 1 5.8 8.0 H-5.8 A2.2 2.2 0 0 1 -8.0 5.8 V-5.8 A2.2 2.2 0 0 1 -5.8 -8.0 Z", "translate(100.5 342.5) rotate(35)"], [27, "M109 356 Q107.5 351 110.5 348 L115 344 Q118 342 120.5 345 L134.5 363 Q136 365.5 135 369 L133.5 374 Q132.5 377 129.5 375 L112 361.5 Q109.5 359.5 109 356 Z", ""]];
const CLEFP={"g_clef": "M 434.0 2.0 Q 464.0 -103.0 464.0 -170.0 Q 464.0 -223.0 427.0 -257.0 Q 390.0 -291.0 337.0 -291.0 Q 287.0 -291.0 250.0 -261.5 Q 213.0 -232.0 213.0 -190.0 Q 213.0 -160.0 233.5 -133.5 Q 254.0 -107.0 283.5 -107.0 Q 313.0 -107.0 331.5 -128.5 Q 350.0 -150.0 350.0 -178.0 Q 350.0 -240.0 280.0 -240.0 Q 298.0 -268.0 338.0 -268.0 Q 353.0 -268.0 368.5 -263.5 Q 384.0 -259.0 401.0 -248.0 Q 418.0 -237.0 428.5 -213.5 Q 439.0 -190.0 439.0 -157.0 Q 439.0 -136.0 411.0 -6.0 Q 389.0 -12.0 356.0 -12.0 Q 259.0 -12.0 189.5 60.0 Q 120.0 132.0 120.0 235.9 Q 120.0 280.7 131.5 326.8 Q 143.0 372.9 157.5 408.1 Q 172.0 443.3 200.5 487.4 Q 229.0 531.6 248.5 557.8 Q 268.0 584.1 303.0 628.9 Q 280.0 733.8 280.0 820.9 Q 280.0 936.1 313.0 1013.5 Q 346.0 1091.0 379.0 1091.0 Q 389.0 1091.0 401.5 1074.3 Q 414.0 1057.7 426.0 1028.2 Q 438.0 998.8 446.5 950.8 Q 455.0 902.8 455.0 847.8 Q 455.0 644.2 342.0 511.1 L 368.0 360.1 Q 384.0 363.9 397.0 363.9 Q 458.0 363.9 500.0 300.6 Q 542.0 237.2 542.0 162.0 Q 542.0 44.0 434.0 2.0 Z M 426.0 893.8 Q 426.0 964.2 394.0 964.2 Q 358.0 964.2 333.0 896.4 Q 308.0 828.6 308.0 745.4 Q 308.0 691.6 321.0 651.9 Q 359.0 681.4 392.5 757.5 Q 426.0 833.7 426.0 893.8 Z M 498.0 128.0 Q 498.0 183.0 466.0 216.0 Q 434.0 257.7 383.0 257.7 L 428.0 23.0 Q 498.0 52.0 498.0 128.0 Z M 407.0 17.0 361.0 255.1 Q 334.0 247.4 311.5 214.0 Q 289.0 187.0 289.0 158.0 Q 289.0 143.0 295.0 128.5 Q 301.0 114.0 309.5 104.0 Q 318.0 94.0 327.0 86.0 Q 336.0 78.0 342.0 74.5 Q 348.0 71.0 348.0 71.0 L 340.0 66.0 Q 307.0 75.0 277.5 106.0 Q 248.0 137.0 248.0 184.0 Q 248.0 234.6 277.5 285.2 Q 307.0 335.8 343.0 352.4 L 325.0 489.4 Q 168.0 321.7 168.0 177.0 Q 168.0 104.0 223.0 55.0 Q 278.0 6.0 348.0 6.0 Q 365.0 6.0 407.0 17.0 Z", "c_clef": "M372 309Q440 309 481.0 267.0Q522 225 522 156Q522 81 473.0 29.5Q424 -22 353 -22Q292 -22 251.0 5.5Q210 33 210 82Q210 102 227.0 119.5Q244 137 266 137Q290 137 306.5 120.5Q323 104 323 82Q323 67 307.5 47.5Q292 28 292 25Q292 7 327 7Q414 7 414 156Q414 196 410.0 220.5Q406 245 396.0 255.0Q386 265 377.0 267.5Q368 270 350 270Q321 270 301.5 247.0Q282 224 263 167Q239 301 174 357V-24H136V764H174V382Q239 438 263 571Q288 469 350 469Q368 469 377.0 471.0Q386 473 396.0 483.0Q406 493 410.0 517.0Q414 541 414 582Q414 732 327 732Q292 732 292 715Q292 711 307.5 691.5Q323 672 323 657Q323 635 306.5 618.5Q290 602 266 602Q244 602 227.0 619.5Q210 637 210 657Q210 706 251.0 733.5Q292 761 353 761Q424 761 473.0 709.5Q522 658 522 582Q522 516 481.5 473.5Q441 431 372 431Q337 431 302 444L269 370L302 295Q339 309 372 309ZM99 -24H0V764H99Z", "f_clef": "M 564.0 704.0 Q 582.0 704.0 594.5 691.0 Q 607.0 678.0 607.0 661.0 Q 607.0 644.0 593.0 631.0 Q 579.0 618.0 563.0 618.0 Q 521.0 618.0 521.0 663.0 Q 521.0 681.0 534.0 692.5 Q 547.0 704.0 564.0 704.0 Z M 607.0 437.6 Q 607.0 412.4 594.0 395.1 Q 581.0 377.8 564.0 377.8 Q 521.0 377.8 521.0 437.6 Q 521.0 458.9 533.5 476.2 Q 546.0 493.5 564.0 493.5 Q 582.0 493.5 594.5 474.9 Q 607.0 456.3 607.0 437.6 Z M 285.0 757.0 Q 366.0 757.0 421.0 701.5 Q 476.0 646.0 476.0 569.0 Q 476.0 520.1 465.5 472.2 Q 455.0 424.4 432.0 381.1 Q 409.0 337.9 386.0 302.0 Q 363.0 266.1 326.0 230.2 Q 289.0 194.3 264.0 169.7 Q 239.0 145.0 196.5 114.5 Q 154.0 83.9 135.5 71.2 Q 117.0 58.6 80.0 34.7 L 75.0 55.9 Q 76.0 57.3 102.0 79.9 Q 128.0 102.5 144.0 116.5 Q 160.0 130.4 191.5 163.7 Q 223.0 196.9 244.0 225.5 Q 265.0 254.1 291.5 297.3 Q 318.0 340.6 334.0 381.8 Q 350.0 423.0 361.5 476.2 Q 373.0 529.4 373.0 578.0 Q 373.0 735.0 262.0 735.0 Q 225.0 735.0 199.0 725.5 Q 173.0 716.0 161.5 702.0 Q 150.0 688.0 145.0 677.5 Q 140.0 667.0 140.0 659.0 Q 140.0 644.0 160.0 644.0 Q 168.0 644.0 179.0 647.5 Q 190.0 651.0 194.0 651.0 Q 221.0 651.0 239.0 634.0 Q 257.0 617.0 257.0 592.0 Q 257.0 562.7 235.0 537.4 Q 213.0 512.1 183.0 512.1 Q 144.0 512.1 119.0 542.7 Q 94.0 571.0 94.0 607.0 Q 94.0 673.0 150.5 715.0 Q 207.0 757.0 285.0 757.0 Z"};

(function () {
  'use strict';
  var L = 'CDEFGAB', PC = [0, 2, 4, 5, 7, 9, 11];
  var NM = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B'];
  var HALF = { 11: [138.7, 60.3, 6.7], 13: [137.7, 106, 7.5] };
  var CLEF = {
    bass:   { bottom: 'G2', from: 'B1', to: 'C4', path: 'f_clef', ref: 564, apos: 6, label: 'ヘ音記号' },
    tenor:  { bottom: 'D3', from: 'C3', to: 'C5', path: 'c_clef', ref: 370, apos: 6, label: 'テノール記号' },
    treble: { bottom: 'E4', from: 'C4', to: 'C6', path: 'g_clef', ref: 218, apos: 2, label: 'ト音記号' }
  };
  var TABS = [['single', '単音'], ['trill', 'トリル・トレモロ'], ['leap', '跳躍・パッセージ']];
  var Y0 = 134, G = 6;
  var SVGNS = 'http://www.w3.org/2000/svg';

  var state = { tab: 'single', clef: 'bass', nat: null, acc: 0 };
  var FING = {}, TRILLS = [];

  function dn(n) { return parseInt(n.slice(1), 10) * 7 + L.indexOf(n[0]); }
  function chrom(n, a) { return parseInt(n.slice(1), 10) * 12 + PC[L.indexOf(n[0])] + a; }
  function canon(c) { return NM[((c % 12) + 12) % 12] + Math.floor(c / 12); }
  var MIN_C = chrom('B1', -1), MAX_C = chrom('C6', 0);
  function nums(t) { return (t || '').trim() ? t.trim().split(/\s+/).map(Number) : []; }
  function el(tag, attrs, parent) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(e);
    return e;
  }
  function sv(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function parseCSV(text) {
    var rows = [], row = [], cur = '', q = false;
    text = text.replace(/^﻿/, '');
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; }
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cur); cur = '';
        if (row.length > 1 || row[0] !== '') rows.push(row);
        row = [];
      } else cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    var head = rows.shift() || [];
    return rows.map(function (r) { var o = {}; head.forEach(function (h, j) { o[h] = r[j] || ''; }); return o; });
  }

  /* ---------- diagram ---------- */
  function diagram(fg, label) {
    var mv = fg.m || [];
    var svg = sv('svg', { viewBox: '12 18 182 362', class: 'dg', role: 'img', 'aria-label': label });
    sv('line', { x1: 100, y1: 85, x2: 100, y2: 268, class: 'dg-center' }, svg);
    sv('line', { x1: 14, y1: 198, x2: 192, y2: 198, class: 'dg-divider' }, svg);
    KEYS.forEach(function (kd) {
      var k = kd[0], pressed = fg.p.indexOf(k) >= 0, moving = mv.indexOf(k) >= 0;
      var cls = 'key';
      if (pressed) cls += ' on';
      if (moving) cls += pressed ? ' mv-on' : ' mv-off';
      if (fg.o.indexOf(k) >= 0) cls += ' opt';
      if (k === 15 || k === 16) cls += ' thick';
      var a = { d: kd[1], class: cls };
      if (kd[2]) a.transform = kd[2];
      sv('path', a, svg);
      if (HALF[k] && fg.h.indexOf(k) >= 0) {
        var h = HALF[k], cx = h[0], cy = h[1], r = h[2];
        sv('path', { d: 'M' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 0 ' + (cx + r) + ' ' + cy + ' Z', class: 'half' }, svg);
      }
    });
    return svg;
  }

  /* ---------- controls ---------- */
  function renderTabs() {
    var nav = document.getElementById('tabs'); nav.textContent = '';
    TABS.forEach(function (t) {
      var b = el('button', { type: 'button', class: 'tab' + (state.tab === t[0] ? ' is-active' : ''), 'aria-pressed': state.tab === t[0] ? 'true' : 'false', text: t[1] }, nav);
      b.addEventListener('click', function () { state.tab = t[0]; render(); });
    });
  }

  function accIcon(a) {
    var svg = sv('svg', { 'aria-hidden': 'true', class: 'acc-ico' });
    if (a === -1) {
      svg.setAttribute('viewBox', '0 0 9 20'); svg.setAttribute('width', '9'); svg.setAttribute('height', '20');
      sv('path', { d: 'M1.5 0.5 V19', 'stroke-width': '1.2' }, svg);
      sv('path', { d: 'M1.5 19 C4.5 17 8 14.5 8 12 C8 9.5 5 9.5 1.5 12.5', 'stroke-width': '1.7' }, svg);
    } else if (a === 0) {
      svg.setAttribute('viewBox', '0 0 8 20'); svg.setAttribute('width', '8'); svg.setAttribute('height', '20');
      sv('path', { d: 'M1.5 0.5 V14.5 M6.5 5.5 V19.5', 'stroke-width': '1.2' }, svg);
      sv('path', { d: 'M1.5 7.5 L6.5 5.5 M1.5 14.5 L6.5 12.5', 'stroke-width': '2.2' }, svg);
    } else {
      svg.setAttribute('viewBox', '0 0 10 20'); svg.setAttribute('width', '10'); svg.setAttribute('height', '20');
      sv('path', { d: 'M3.5 0.5 V19.5 M6.5 0.5 V19.5', 'stroke-width': '1.2' }, svg);
      sv('path', { d: 'M1 8 L9 5.5 M1 14.5 L9 12', 'stroke-width': '2.2' }, svg);
    }
    return svg;
  }

  function renderControls() {
    var cs = document.getElementById('clefs'); cs.textContent = '';
    Object.keys(CLEF).forEach(function (k) {
      var b = el('button', { type: 'button', class: 'seg-btn' + (state.clef === k ? ' is-active' : ''), 'aria-pressed': state.clef === k ? 'true' : 'false', text: CLEF[k].label }, cs);
      b.addEventListener('click', function () {
        var NC = CLEF[k], nn = state.nat;
        if (nn && (dn(nn) < dn(NC.from) || dn(nn) > dn(NC.to))) nn = null;
        state.clef = k; state.nat = nn;
        if (nn) { var c = chrom(nn, state.acc); if (c < MIN_C || c > MAX_C) state.acc = 0; }
        render();
      });
    });
    var as = document.getElementById('accs'); as.textContent = '';
    [[-1, 'フラット'], [0, 'ナチュラル'], [1, 'シャープ']].forEach(function (x) {
      var a = x[0], c = state.nat ? chrom(state.nat, a) : MIN_C, ok = c >= MIN_C && c <= MAX_C;
      var b = el('button', { type: 'button', class: 'seg-btn acc' + (state.acc === a ? ' is-active' : ''), 'aria-label': x[1], 'aria-pressed': state.acc === a ? 'true' : 'false' }, as);
      if (!ok) b.disabled = true;
      b.appendChild(accIcon(a));
      b.addEventListener('click', function () { if (ok) { state.acc = a; render(); } });
    });
  }

  function renderStaff() {
    var box = document.getElementById('staff'); box.textContent = '';
    var C = CLEF[state.clef], b = dn(C.bottom);
    var nats = []; for (var d = dn(C.from); d <= dn(C.to); d++) nats.push(L[d % 7] + Math.floor(d / 7));
    [0, 2, 4, 6, 8].forEach(function (p) { el('div', { class: 'staff-line', style: 'top: calc(' + (Y0 - p * G - 0.5) + ' * var(--u))' }, box); });
    var csvg = sv('svg', { viewBox: '0 0 64 210', class: 'clef', 'aria-hidden': 'true' }, box);
    sv('path', { d: CLEFP[C.path], transform: 'translate(10 ' + (Y0 - C.apos * G) + ') scale(' + (2 * G / 197) + ' ' + (-2 * G / 197) + ') translate(0 ' + (-C.ref) + ')' }, csvg);
    var n = nats.length;
    nats.forEach(function (nn, i) {
      var pos = dn(nn) - b, y = Y0 - pos * G, sel = nn === state.nat;
      var left = 'calc(72 * var(--u) + (100cqw - 124 * var(--u)) * ' + i + ' / ' + (n - 1) + ')';
      var led = [];
      if (pos <= -2) for (var p = -2; p >= pos; p -= 2) led.push(p);
      if (pos >= 10) for (var q = 10; q <= pos; q += 2) led.push(q);
      led.forEach(function (p) { el('div', { class: 'ledger', style: 'left: calc(' + left + ' + 1 * var(--u)); top: calc(' + (Y0 - p * G - 0.5) + ' * var(--u))' }, box); });
      var btn = el('button', { type: 'button', class: 'note' + (sel ? ' is-active' : ''), 'aria-label': nn + ' を選ぶ', 'aria-pressed': sel ? 'true' : 'false', style: 'left: ' + left + '; top: calc(' + (y - 14) + ' * var(--u))' }, box);
      el('span', { class: 'head' }, btn);
      if (sel && state.acc !== 0) {
        var a = sv('svg', { class: 'note-acc ' + (state.acc === 1 ? 'sharp' : 'flat'), 'aria-hidden': 'true' }, btn);
        if (state.acc === 1) {
          a.setAttribute('viewBox', '0 0 9 22');
          sv('path', { d: 'M3 1 V21 M6.5 0 V20', 'stroke-width': '1' }, a);
          sv('path', { d: 'M0.5 9 L8.5 6.5 M0.5 15.5 L8.5 13', 'stroke-width': '2.2' }, a);
        } else {
          a.setAttribute('viewBox', '0 0 8 22');
          sv('path', { d: 'M1 0 V20', 'stroke-width': '1.1' }, a);
          sv('path', { d: 'M1 20 C4 18 7.5 15.5 7.5 13 C7.5 10.5 4.5 10.5 1 13.5', 'stroke-width': '1.6', fill: 'none' }, a);
        }
      }
      btn.addEventListener('click', function () {
        state.nat = nn;
        var c = chrom(nn, state.acc); if (c < MIN_C || c > MAX_C) state.acc = 0;
        render();
      });
    });
  }

  /* ---------- results ---------- */
  function card(fg, label, title, kind) {
    var c = el('article', { class: 'fcard' });
    if (title) {
      var h = el('div', { class: 'fcard-head' }, c);
      el('span', { class: 'fcard-title', text: title }, h);
      el('span', { class: 'fcard-kind', text: kind }, h);
    }
    c.appendChild(diagram(fg, label));
    if (fg.u) {
      var u = el('div', { class: 'fcard-use' }, c);
      el('span', { class: 'lbl', text: '用途' }, u);
      el('span', { text: fg.u }, u);
    }
    return c;
  }

  function renderResults() {
    var nat = state.nat, acc = state.acc;
    var head = document.querySelector('.result-head'), list0 = document.getElementById('cards'), empty0 = document.getElementById('empty');
    head.hidden = !nat;
    if (!nat) { list0.textContent = ''; empty0.hidden = false; empty0.textContent = '五線譜の音符をクリックすると、運指が表示されます。'; return; }
    var selName = nat[0] + (acc === 1 ? '♯' : acc === -1 ? '♭' : '') + nat.slice(1);
    var can = canon(chrom(nat, acc));
    document.getElementById('sel-name').textContent = selName;
    document.getElementById('sel-alt').textContent = can !== selName ? '（' + can + '）' : '';
    var meta = document.getElementById('sel-meta'), list = document.getElementById('cards'), empty = document.getElementById('empty');
    var trillLegend = document.querySelectorAll('.lg-mv');
    list.textContent = '';
    var items;
    if (state.tab === 'single') {
      items = (FING[can] || []).map(function (fg, i) { return card(fg, selName + ' 運指 ' + (i + 1)); });
      meta.textContent = items.length ? '運指 ' + items.length + '件' : '';
      empty.textContent = 'この音の運指はまだ登録されていません。';
    } else {
      items = TRILLS.filter(function (t) { return t.lo === can; }).map(function (t) { return card(t, t.lo + ' と ' + t.hi + ' の' + t.t, t.lo + ' ⇄ ' + t.hi, t.t); });
      meta.textContent = 'から始まるトリル・トレモロ　' + items.length + '件';
      empty.textContent = 'この音から始まるトリル・トレモロはまだ登録されていません。';
    }
    for (var i = 0; i < trillLegend.length; i++) trillLegend[i].hidden = state.tab !== 'trill';
    items.forEach(function (x) { list.appendChild(x); });
    empty.hidden = items.length > 0;
  }

  function render() {
    renderTabs();
    var leap = state.tab === 'leap';
    document.getElementById('picker-area').hidden = leap;
    document.getElementById('leap-area').hidden = !leap;
    if (leap) return;
    renderControls();
    renderStaff();
    renderResults();
  }

  function load(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(url); return r.text(); }).then(parseCSV);
  }

  Promise.all([load('fingerings.csv'), load('trills.csv')]).then(function (res) {
    res[0].forEach(function (r) {
      (FING[r['音名']] = FING[r['音名']] || []).push({ no: r['管理No.'], p: nums(r['押す']), h: nums(r['半分']), o: nums(r['任意']), u: r['用途'] });
    });
    res[1].forEach(function (r) {
      TRILLS.push({ no: r['管理No.'], t: r['種別'], lo: r['下の音'], hi: r['上の音'], p: nums(r['押す']), h: nums(r['半分']), o: nums(r['任意']), m: nums(r['動かす']), u: r['用途'] });
    });
    render();
  }).catch(function () {
    document.getElementById('empty').hidden = false;
    document.getElementById('empty').textContent = 'データを読み込めませんでした。ページを再読み込みしてください。';
    render();
  });
})();
