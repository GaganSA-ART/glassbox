/* Practice: the spaced-review schedule, tested on its own (no browser, no network).
   Run with: npm run test:practice
   Every expectation here can fail: each one pins a rule the Practice view depends on. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const P = createRequire(import.meta.url)('../../js/practice.js');

let ok = 0; const t = (name, fn) => { fn(); ok++; console.log('  ✓', name); };
const T0 = 20430;                       // a day number; any will do
const NOW = 1_765_000_000_000;          // a clock time in ms, only used to order edits
const deep = o => JSON.parse(JSON.stringify(o));
const card = (p, k) => p.cards[k];      // [box, due day, times answered, last changed]

t('day numbers: one per calendar day, and back again', () => {
  assert.equal(P.dayOf(new Date(2026, 11, 7, 0, 5)), P.dayOf(new Date(2026, 11, 7, 23, 55)), 'early and late on the same day');
  assert.equal(P.dayOf(new Date(2026, 11, 8, 0, 5)) - P.dayOf(new Date(2026, 11, 7, 23, 55)), 1, 'midnight starts a new day');
  assert.equal(P.dayOf(new Date(2027, 0, 1)) - P.dayOf(new Date(2026, 11, 31)), 1, 'across a new year');
  assert.equal(P.dayOf(new Date(2026, 2, 30)) - P.dayOf(new Date(2026, 2, 28)), 2, 'across a clock change');
  const d = P.dateOf(P.dayOf(new Date(2026, 11, 7)));
  assert.deepEqual([d.y, d.m, d.d, d.wd], [2026, 12, 7, 1], 'Monday 7 December 2026');
});

t('adding: new cards start in box 1, due today; adding again keeps progress', () => {
  let p = P.add(P.empty(), ['backprop:1', 'backprop:2'], T0, NOW);
  assert.deepEqual(card(p, 'backprop:1'), [1, T0, 0, NOW]);
  assert.deepEqual(P.queue(p, T0), ['backprop:1', 'backprop:2']);
  p = P.answer(p, 'backprop:1', true, T0, NOW + 1);
  const again = P.add(p, ['backprop:1', 'backprop:3'], T0, NOW + 2);
  assert.deepEqual(card(again, 'backprop:1'), card(p, 'backprop:1'), 'an existing card is not reset');
  assert.deepEqual(card(again, 'backprop:3'), [1, T0, 0, NOW + 2]);
});

t('a right answer moves a card up one box and further out: 2, 4, 8, 16 days', () => {
  let p = P.add(P.empty(), ['k:1'], T0, NOW), day = T0;
  for (const [box, gap] of [[2, 2], [3, 4], [4, 8], [5, 16]]){
    p = P.answer(p, 'k:1', true, day, NOW);
    assert.equal(card(p, 'k:1')[0], box, `box ${box}`);
    assert.equal(card(p, 'k:1')[1], day + gap, `due ${gap} days later`);
    day += gap;
  }
  p = P.answer(p, 'k:1', true, day, NOW);
  assert.deepEqual(card(p, 'k:1').slice(0, 3), [5, day + 16, 5], 'box 5 is the top: it stays there, 16 days out');
});

t('a wrong answer sends a card back to box 1, due tomorrow, from any box', () => {
  let p = P.add(P.empty(), ['k:1'], T0, NOW), day = T0;
  for (let i = 0; i < 3; i++){ p = P.answer(p, 'k:1', true, day, NOW); day = card(p, 'k:1')[1]; }
  assert.equal(card(p, 'k:1')[0], 4);
  p = P.answer(p, 'k:1', false, day, NOW);
  assert.deepEqual(card(p, 'k:1').slice(0, 2), [1, day + 1]);
  p = P.answer(p, 'k:1', false, day + 1, NOW);
  assert.deepEqual(card(p, 'k:1').slice(0, 2), [1, day + 2], 'still box 1 after a second miss');
});

t('what is due: nothing early, overdue first, reviews before new, at most ten', () => {
  assert.deepEqual(P.queue(P.empty(), T0), [], 'an empty deck has an empty queue');
  let p = P.add(P.empty(), ['a:1'], T0 - 10, NOW);
  p = P.answer(p, 'a:1', true, T0 - 10, NOW);                 // box 2, due T0 - 8
  assert.deepEqual(P.queue(p, T0 - 9), [], 'not due yet, so nothing to do');
  assert.deepEqual(P.queue(p, T0 - 8), ['a:1'], 'due on its day');
  p = P.add(p, ['b:1', 'b:2'], T0, NOW + 1);                  // new today
  p = P.add(p, ['c:1'], T0 - 3, NOW + 2); p = P.answer(p, 'c:1', false, T0 - 3, NOW + 3); // box 1, due T0 - 2
  assert.deepEqual(P.queue(p, T0), ['a:1', 'c:1', 'b:1', 'b:2'], 'most overdue review first, new cards last');
  const many = P.add(P.empty(), Array.from({length: 25}, (_, i) => `x${String(i).padStart(2, '0')}:1`), T0, NOW);
  assert.equal(P.queue(many, T0).length, P.DAILY);
  assert.equal(P.DAILY, 10);
  assert.equal(P.due(many, T0).length, 25, 'all 25 are due; the queue shows ten at a time');
  assert.deepEqual(P.queue(many, T0, 3), ['x00:1', 'x01:1', 'x02:1']);
});

t('answering moves a card out of today’s queue', () => {
  let p = P.add(P.empty(), ['a:1', 'a:2'], T0, NOW);
  p = P.answer(p, 'a:1', false, T0, NOW);
  assert.deepEqual(P.queue(p, T0), ['a:2'], 'even a wrong answer waits for tomorrow');
  assert.deepEqual(P.queue(p, T0 + 1), ['a:1', 'a:2'], 'tomorrow the miss comes back, with the one left undone');
});

t('unknown cards and bad input change nothing; inputs are never mutated', () => {
  const p = P.add(P.empty(), ['a:1'], T0, NOW), before = deep(p);
  assert.deepEqual(P.answer(p, 'nope:1', true, T0, NOW), p);
  P.answer(p, 'a:1', true, T0, NOW); P.add(p, ['b:1'], T0, NOW); P.remove(p, ['a:1'], NOW);
  assert.deepEqual(p, before, 'the record passed in is left as it was');
  assert.deepEqual(P.queue(null, T0), []);
  assert.deepEqual(P.stats(undefined, T0).total, 0);
  assert.deepEqual(P.queue({cards: {'a:1': 'junk', 'b:1': [1, T0, 0, NOW]}}, T0), ['b:1'], 'a damaged card is skipped');
});

t('removing an idea’s cards leaves a dated note so another device cannot bring them back', () => {
  let p = P.add(P.empty(), ['a:1', 'a:2', 'b:1'], T0, NOW);
  p = P.remove(p, P.keysOf(p, 'a'), NOW + 5);
  assert.deepEqual(Object.keys(p.cards), ['b:1']);
  assert.deepEqual(p.gone, {'a:1': NOW + 5, 'a:2': NOW + 5});
  assert.deepEqual(P.ideas(p), ['b']);
  p = P.add(p, ['a:1'], T0, NOW + 6);
  assert.ok(p.cards['a:1'] && !p.gone['a:1'], 'adding it again later works');
});

t('progress you can trust: due, learned, boxes, done today, next day', () => {
  let p = P.add(P.empty(), ['a:1', 'a:2', 'a:3'], T0, NOW);
  let day = T0;
  for (let i = 0; i < 3; i++){ p = P.answer(p, 'a:1', true, day, NOW); day = p.cards['a:1'][1]; }
  assert.deepEqual([P.stats(p, T0).boxes[3], P.stats(p, T0).learned], [1, 0], 'box 4 is not learned yet');
  p = P.answer(p, 'a:1', true, day, NOW);
  const s = P.stats(p, T0);
  assert.equal(s.total, 3); assert.equal(s.learned, 1, 'only a card in box 5 counts as learned');
  assert.deepEqual(s.boxes, [2, 0, 0, 0, 1]);
  assert.equal(s.due, 2); assert.equal(s.today, 1, 'one question answered on day T0');
  p = P.answer(P.answer(p, 'a:2', true, T0, NOW), 'a:3', true, T0, NOW);
  const s2 = P.stats(p, T0);
  assert.equal(s2.due, 0); assert.equal(s2.next, T0 + 2, 'the next questions come back in two days');
  assert.equal(P.stats(P.empty(), T0).next, null);
});

t('streak: days practised in a row; a day with nothing due never breaks it', () => {
  const deck = P.add(P.empty(), ['a:1', 'b:1'], T0, NOW);
  assert.equal(P.stats(deck, T0).streak, 0, 'no practice yet');
  let p = P.answer(deck, 'a:1', true, T0, NOW);
  assert.equal(P.stats(p, T0).streak, 1, 'practised today');
  // b:1 is still due, so tomorrow matters
  assert.equal(P.stats(p, T0 + 1).streak, 1, 'the morning after, before practising, the streak still stands');
  assert.equal(P.stats(p, T0 + 2).streak, 0, 'a whole day with something due went by: it is gone');
  p = P.answer(p, 'b:1', true, T0 + 1, NOW);
  assert.equal(P.stats(p, T0 + 1).streak, 2);
  // now a:1 is due T0 + 2 and b:1 due T0 + 3; practise a:1 on its day, then nothing is due until T0 + 3
  p = P.answer(p, 'a:1', true, T0 + 2, NOW);                  // a:1 to box 3, due T0 + 6
  assert.equal(P.stats(p, T0 + 3).streak, 3, 'nothing missed yet');
  p = P.answer(p, 'b:1', true, T0 + 3, NOW);                  // b:1 to box 3, due T0 + 7
  assert.equal(P.stats(p, T0 + 6).streak, 4, 'two quiet days with nothing due do not break it');
  p = P.answer(p, 'a:1', true, T0 + 6, NOW);
  assert.equal(P.stats(p, T0 + 6).streak, 5);
  assert.equal(P.stats(p, T0 + 9).streak, 0, 'b:1 was due on T0 + 7 and was missed');
});

t('two devices: the newer edit of each card wins, and removals hold', () => {
  const base = P.add(P.empty(), ['a:1', 'b:1', 'c:1'], T0, NOW);
  const phone = P.answer(P.remove(base, ['c:1'], NOW + 10), 'a:1', true, T0, NOW + 20);
  const laptop = P.answer(base, 'b:1', false, T0, NOW + 30);
  const m = P.merge(phone, laptop);
  assert.deepEqual(m.cards['a:1'], phone.cards['a:1']);
  assert.deepEqual(m.cards['b:1'], laptop.cards['b:1']);
  assert.equal(m.cards['c:1'], undefined, 'removed on the phone after the laptop last touched it');
  assert.deepEqual(P.merge(laptop, phone), m, 'the order of merging does not matter');
  const readd = P.add(m, ['c:1'], T0 + 1, NOW + 40);
  assert.ok(P.merge(readd, phone).cards['c:1'], 'added again after the removal, so it stays');
  assert.equal(m.log[T0][0], 1, 'one answer each on the same day: the larger count is kept, not added twice');
  assert.deepEqual(P.merge(null, undefined), P.empty());
});

t('options are shuffled per card and per review, and the right answer moves with them', () => {
  const pos = [0, 0, 0, 0];
  for (let i = 0; i < 800; i++){
    const order = P.order(4, `idea${i}:2`, 0);
    assert.deepEqual([...order].sort(), [0, 1, 2, 3], 'a true reordering');
    pos[order.indexOf(1)]++;                                  // where the original answer B lands
  }
  pos.forEach((n, i) => assert.ok(n > 120, `the right answer lands in place ${'ABCD'[i]} often enough (${n} of 800)`));
  assert.deepEqual(P.order(4, 'x:1', 3), P.order(4, 'x:1', 3), 'the same review always shows the same order');
  assert.ok([1, 2, 3, 4, 5].some(n => P.order(4, 'x:1', n).join() !== P.order(4, 'x:1', 0).join()), 'a later review can show a new order');
  assert.deepEqual([...P.order(3, 'y:1', 0)].sort(), [0, 1, 2], 'three options work too');
});

console.log(`practice: ${ok} checks pass`);
