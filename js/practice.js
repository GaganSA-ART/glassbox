/* glassbox · Practice: spaced review of the check questions, on a simple Leitner schedule.

   A card is one check question: "<idea id>:<depth>". Each card sits in one of five boxes.
     right answer  the card moves up a box and comes back later: 2, 4, 8, then 16 days
     wrong answer  the card goes back to box 1 and comes back tomorrow
   A card in box 5 counts as learned. New cards start in box 1, due the day they are added.

   The record, kept small because it lives in the browser (and may one day travel to a server):
     cards  {key: [box, due day, times answered, last changed (ms)]}
     gone   {key: when removed (ms)}, so a removal on one device is not undone by another
     log    {day: [answered, right, next day something is due]}, for the streak
   Days are whole local calendar days, numbered from 1 January 1970.

   Every function here is pure: it returns a new record and never changes the one passed in.
   Used by the site (window.GBP), the account merge on the server, and tools/test/practice.test.mjs.
   MIT licence. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GBP = factory();
}(typeof self !== 'undefined' ? self : this, function () {
'use strict';

const BOXES = 5;
const INTERVAL = [0, 1, 2, 4, 8, 16];   // days until a card in box b comes back
const DAILY = 10;                       // questions in one day's set

const dayOf = (date = new Date()) => Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
const dateOf = day => { const d = new Date(day * 864e5); return {y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay()}; };

const empty = () => ({cards: {}, gone: {}, log: {}});
const isCard = c => Array.isArray(c) && c.length >= 4 && c[0] >= 1 && c[0] <= BOXES && Number.isFinite(c[1]);
/* A clean copy of whatever was stored, dropping anything damaged. */
function clean(p){
  const out = empty(); if (!p || typeof p !== 'object') return out;
  for (const [k, c] of Object.entries(p.cards || {})) if (isCard(c)) out.cards[k] = [+c[0], +c[1], +c[2] || 0, +c[3] || 0];
  for (const [k, t] of Object.entries(p.gone || {})) if (+t > 0) out.gone[k] = +t;
  for (const [d, l] of Object.entries(p.log || {})) if (Array.isArray(l) && l[0] > 0) out.log[d] = [+l[0], +l[1] || 0, +l[2] || 0];
  return out;
}
const ideaOf = key => key.slice(0, key.lastIndexOf(':'));
const depthOf = key => +key.slice(key.lastIndexOf(':') + 1);
const keysOf = (p, id) => Object.keys(clean(p).cards).filter(k => ideaOf(k) === id).sort();
const ideas = p => [...new Set(Object.keys(clean(p).cards).map(ideaOf))].sort();

function add(p, keys, today, now){
  const out = clean(p);
  for (const k of keys) if (!out.cards[k]){ out.cards[k] = [1, today, 0, now]; delete out.gone[k]; }
  return out;
}
function remove(p, keys, now){
  const out = clean(p);
  for (const k of keys) if (out.cards[k]){ delete out.cards[k]; out.gone[k] = now; }
  return out;
}
/* The earliest day, after today, on which something will be due. */
const nextAfter = (cards, today) => { const ds = Object.values(cards).map(c => c[1]); return Math.max(today + 1, ds.length ? Math.min(...ds) : today + 1); };
function answer(p, key, right, today, now){
  const out = clean(p), c = out.cards[key];
  if (!c) return p;
  const box = right ? Math.min(BOXES, c[0] + 1) : 1;
  out.cards[key] = [box, today + INTERVAL[box], c[2] + 1, now];
  const l = out.log[today] || [0, 0, 0];
  out.log[today] = [l[0] + 1, l[1] + (right ? 1 : 0), nextAfter(out.cards, today)];
  return out;
}

/* Everything due today: reviews first, most overdue first (then lower boxes), new cards last in the order they were added. */
function due(p, today){
  const cards = clean(p).cards;
  return Object.keys(cards).filter(k => cards[k][1] <= today).sort((a, b) => {
    const A = cards[a], B = cards[b], newA = A[2] === 0, newB = B[2] === 0;
    if (newA !== newB) return newA ? 1 : -1;
    if (newA) return A[3] - B[3] || (a < b ? -1 : a > b ? 1 : 0);
    return A[1] - B[1] || A[0] - B[0] || (a < b ? -1 : a > b ? 1 : 0);
  });
}
const queue = (p, today, limit = DAILY) => due(p, today).slice(0, limit);

/* Days practised in a row. A run is only broken by a day on which something was due and nothing was answered. */
function streak(p, today){
  const log = clean(p).log, days = Object.keys(log).map(Number).filter(d => d <= today).sort((a, b) => a - b);
  if (!days.length) return 0;
  const last = days[days.length - 1];
  if (last < today && log[last][2] < today) return 0;
  let n = 1;
  for (let i = days.length - 2; i >= 0; i--){ if (log[days[i]][2] >= days[i + 1]) n++; else break; }
  return n;
}
function stats(p, today){
  const q = clean(p), cs = Object.values(q.cards), boxes = Array(BOXES).fill(0);
  cs.forEach(c => boxes[c[0] - 1]++);
  const later = cs.map(c => c[1]).filter(d => d > today);
  return {total: cs.length, due: cs.filter(c => c[1] <= today).length, learned: boxes[BOXES - 1], boxes,
    today: (q.log[today] || [0])[0], right: (q.log[today] || [0, 0])[1], streak: streak(q, today), next: later.length ? Math.min(...later) : null};
}

/* Two copies of the record (two devices): for each card the newer edit wins, a removal newer than the card holds,
   and for each day the fuller log entry is kept. The order of the two arguments does not matter. */
function merge(a, b){
  const A = clean(a), B = clean(b), out = empty();
  const keys = new Set([...Object.keys(A.cards), ...Object.keys(B.cards), ...Object.keys(A.gone), ...Object.keys(B.gone)]);
  const later = (x, y) => !x ? y : !y ? x : (x[3] !== y[3] ? (x[3] > y[3] ? x : y) : (x.join() >= y.join() ? x : y));
  for (const k of keys){
    const c = later(A.cards[k], B.cards[k]), g = Math.max(A.gone[k] || 0, B.gone[k] || 0);
    if (c && c[3] >= g) out.cards[k] = c.slice();
    else if (g) out.gone[k] = g;
  }
  const bigger = (x, y) => { for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i] ? x : y; return x; };
  for (const d of new Set([...Object.keys(A.log), ...Object.keys(B.log)])){
    const x = A.log[d], y = B.log[d];
    out.log[d] = (x && y ? bigger(x, y) : x || y).slice();
  }
  return out;
}

/* The order to show a question's options in. Most check questions were written with the right answer
   second, so practice shuffles them: the same card and review always give the same order, the next
   review may give another. Returns display position → original option index. */
function order(n, key, rep){
  let h = 2166136261;
  for (const ch of `${key}#${rep}`){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rnd = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const o = Array.from({length: n}, (_, i) => i);
  for (let i = n - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return o;
}

return {BOXES, INTERVAL, DAILY, dayOf, dateOf, empty, clean, ideaOf, depthOf, keysOf, ideas, add, remove, answer, due, queue, streak, stats, merge, order};
}));
