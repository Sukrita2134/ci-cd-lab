const test = require('node:test');
const assert = require('node:assert');
const { findClashes } = require('../src/findClashes');

test('no sessions returns an empty list', () => {
  assert.deepStrictEqual(findClashes([]), []);
});

test('two overlapping sessions in the same room give exactly one pair', () => {
  const a = { room: '301', day: 'Mon', start: 540, end: 600 };
  const b = { room: '301', day: 'Mon', start: 570, end: 630 };
  const result = findClashes([a, b]);
  assert.strictEqual(result.length, 1);
});

test('back-to-back sessions (09:00-10:00 and 10:00-11:00) give no pair', () => {
  const a = { room: '301', day: 'Mon', start: 540, end: 600 };
  const b = { room: '301', day: 'Mon', start: 600, end: 660 };
  assert.deepStrictEqual(findClashes([a, b]), []);
});

test('each clashing pair appears only once (A-B, not also B-A)', () => {
  const a = { room: '301', day: 'Mon', start: 540, end: 600 };
  const b = { room: '301', day: 'Mon', start: 570, end: 630 };
  const result = findClashes([a, b]);
  assert.strictEqual(result.length, 1);
  assert.deepStrictEqual(result[0], [a, b]);
});
