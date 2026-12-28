import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAsciiDogFrame,
  formatLagosTime,
  getDogTailSequenceStep,
  getThemeById,
  resolveVisibleProjects,
  validateQuickNote,
} from './portfolio';
import { MORE_WORK, WORK } from '../data/portfolio';

test('formatLagosTime converts UTC timestamps to Africa/Lagos (UTC+1)', () => {
  // 2026-06-15 13:05 UTC is 2:05pm in Lagos
  const sample = new Date('2026-06-15T13:05:00.000Z');
  const formatted = formatLagosTime(sample);
  assert.match(formatted, /2:05\s*pm in Lagos, Nigeria/i);
});

test('getThemeById resolves known themes and falls back to dark', () => {
  assert.equal(getThemeById('paper').id, 'paper');
  assert.equal(getThemeById('midnight').id, 'midnight');
  assert.equal(getThemeById('dark').id, 'dark');
  assert.equal(getThemeById('nonexistent').id, 'dark');
  assert.equal(getThemeById(null).id, 'dark');
});

test('getDogTailSequenceStep cycles smoothly left -> center -> right -> center', () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4, 5].map((s) => getDogTailSequenceStep(s)),
    [0, 1, 2, 1, 0, 1]
  );
});

test('buildAsciiDogFrame switches eye and tail characters without changing line width', () => {
  const openLeft = buildAsciiDogFrame(0, false);
  const blinkRight = buildAsciiDogFrame(2, true);
  const center = buildAsciiDogFrame(1, false);

  assert.equal(openLeft.eye, '•');
  assert.equal(blinkRight.eye, '-');
  assert.equal(openLeft.tailBase, '\\');
  assert.equal(center.tailBase, '|');
  assert.equal(blinkRight.tailBase, '/');

  const row1OpenLen =
    openLeft.row1Prefix.length +
    openLeft.eye.length +
    openLeft.row1Body.length +
    openLeft.tailBase.length;
  const row1BlinkLen =
    blinkRight.row1Prefix.length +
    blinkRight.eye.length +
    blinkRight.row1Body.length +
    blinkRight.tailBase.length;
  assert.equal(row1OpenLen, row1BlinkLen);
});

test('resolveVisibleProjects toggles extra work list', () => {
  assert.equal(resolveVisibleProjects(WORK, MORE_WORK, false).length, WORK.length);
  assert.equal(
    resolveVisibleProjects(WORK, MORE_WORK, true).length,
    WORK.length + MORE_WORK.length
  );
});

test('validateQuickNote enforces non-empty message and sanitizes fields', () => {
  const empty = validateQuickNote({ name: '  ', contact: '', message: '   ' });
  assert.equal(empty.valid, false);
  assert.ok(empty.error);

  const tooShort = validateQuickNote({ name: 'Ada', contact: '', message: 'hi' });
  assert.equal(tooShort.valid, false);

  const ok = validateQuickNote(
    { name: '  Ada  ', contact: '  @ada  ', message: '  Love your backend work!  ' },
    '2026-12-28T12:00:00.000Z'
  );
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.sanitized, {
    name: 'Ada',
    contact: '@ada',
    message: 'Love your backend work!',
    createdAt: '2026-12-28T12:00:00.000Z',
  });
});
