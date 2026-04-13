import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  ERRORS,
  CATEGORIES,
  findByCode,
  searchErrors,
  filterByCategory,
} from '../src/errors.js';

// ── Data integrity ─────────────────────────────────────────────────────────

test('ERRORS has 30+ entries', () => {
  assert.ok(ERRORS.length >= 30, `Expected 30+, got ${ERRORS.length}`);
});

test('all error codes start with TS followed by digits', () => {
  for (const e of ERRORS) {
    assert.match(e.code, /^TS\d+$/, `Bad code: ${e.code}`);
  }
});

test('all codes are unique', () => {
  const set = new Set(ERRORS.map((e) => e.code));
  assert.equal(set.size, ERRORS.length, 'Duplicate code found');
});

test('every error has required fields', () => {
  const required = ['code', 'category', 'title', 'description', 'causes', 'example', 'fix', 'relatedFlags'];
  for (const e of ERRORS) {
    for (const field of required) {
      assert.ok(e[field] !== undefined, `${e.code} missing field: ${field}`);
    }
    // bilingual fields
    assert.ok(e.title.en, `${e.code} missing title.en`);
    assert.ok(e.title.ja, `${e.code} missing title.ja`);
    assert.ok(e.description.en, `${e.code} missing description.en`);
    assert.ok(e.description.ja, `${e.code} missing description.ja`);
    assert.ok(Array.isArray(e.causes.en), `${e.code} causes.en must be array`);
    assert.ok(Array.isArray(e.causes.ja), `${e.code} causes.ja must be array`);
    assert.ok(e.causes.en.length > 0, `${e.code} causes.en must not be empty`);
    assert.ok(e.causes.ja.length > 0, `${e.code} causes.ja must not be empty`);
    assert.ok(typeof e.example === 'string' && e.example.length > 0, `${e.code} example must be non-empty string`);
    assert.ok(typeof e.fix === 'string' && e.fix.length > 0, `${e.code} fix must be non-empty string`);
    assert.ok(Array.isArray(e.relatedFlags), `${e.code} relatedFlags must be array`);
  }
});

test('every error has a valid category', () => {
  const validCats = new Set(['type', 'strict', 'missing', 'module', 'misc']);
  for (const e of ERRORS) {
    assert.ok(validCats.has(e.category), `${e.code} has unknown category: ${e.category}`);
  }
});

// ── Known error codes present ───────────────────────────────────────────────

test('known common errors are present', () => {
  const expectedCodes = [
    'TS2322', 'TS2345', 'TS7006', 'TS2307', 'TS2304', 'TS2305',
    'TS2339', 'TS2300', 'TS2393', 'TS2451', 'TS2531', 'TS2532',
    'TS2540', 'TS2551', 'TS2554', 'TS2564', 'TS2571', 'TS2588',
    'TS6133', 'TS7034', 'TS7053',
  ];
  const present = new Set(ERRORS.map((e) => e.code));
  for (const code of expectedCodes) {
    assert.ok(present.has(code), `Expected error ${code} to be present`);
  }
});

// ── findByCode ─────────────────────────────────────────────────────────────

test('findByCode returns the correct error', () => {
  const e = findByCode('TS2322');
  assert.ok(e, 'should find TS2322');
  assert.equal(e.code, 'TS2322');
});

test('findByCode is case-insensitive', () => {
  const e = findByCode('ts2322');
  assert.ok(e, 'should find ts2322 (lowercase)');
  assert.equal(e.code, 'TS2322');
});

test('findByCode mixed case', () => {
  const e = findByCode('Ts7006');
  assert.ok(e, 'should find Ts7006');
  assert.equal(e.code, 'TS7006');
});

test('findByCode returns null for unknown code', () => {
  const e = findByCode('TS9999');
  assert.equal(e, null);
});

// ── searchErrors ───────────────────────────────────────────────────────────

test('searchErrors empty query returns all errors', () => {
  const results = searchErrors('');
  assert.equal(results.length, ERRORS.length);
});

test('searchErrors finds by error code', () => {
  const results = searchErrors('TS2322');
  assert.ok(results.some((e) => e.code === 'TS2322'));
});

test('searchErrors code search is case-insensitive', () => {
  const results = searchErrors('ts2322');
  assert.ok(results.some((e) => e.code === 'TS2322'));
});

test('searchErrors finds by English title keyword', () => {
  const results = searchErrors('implicit any', 'en');
  assert.ok(results.length > 0, 'should find results for "implicit any"');
  assert.ok(results.some((e) => ['TS7006', 'TS7034', 'TS7053'].includes(e.code)));
});

test('searchErrors finds by Japanese keyword', () => {
  const results = searchErrors('代入', 'ja');
  assert.ok(results.length > 0, 'should find results for 代入');
});

test('searchErrors finds by description (ja)', () => {
  const results = searchErrors('null の可能性', 'ja');
  assert.ok(results.length > 0, 'should find null-related errors');
});

test('searchErrors finds by description (en)', () => {
  const results = searchErrors('read-only', 'en');
  assert.ok(results.some((e) => e.code === 'TS2540'));
});

test('searchErrors returns empty array for no match', () => {
  const results = searchErrors('xyzzy_no_match_ever');
  assert.equal(results.length, 0);
});

// ── filterByCategory ──────────────────────────────────────────────────────

test('filterByCategory all returns all errors', () => {
  const results = filterByCategory('all');
  assert.equal(results.length, ERRORS.length);
});

test('filterByCategory type returns only type errors', () => {
  const results = filterByCategory('type');
  assert.ok(results.length > 0);
  assert.ok(results.every((e) => e.category === 'type'));
});

test('filterByCategory strict returns only strict errors', () => {
  const results = filterByCategory('strict');
  assert.ok(results.length > 0);
  assert.ok(results.every((e) => e.category === 'strict'));
});

test('filterByCategory module returns only module errors', () => {
  const results = filterByCategory('module');
  assert.ok(results.length > 0);
  assert.ok(results.every((e) => e.category === 'module'));
});

test('filterByCategory misc returns only misc errors', () => {
  const results = filterByCategory('misc');
  assert.ok(results.length > 0);
  assert.ok(results.every((e) => e.category === 'misc'));
});

test('filterByCategory unknown returns empty array', () => {
  const results = filterByCategory('nonexistent');
  assert.equal(results.length, 0);
});

// ── CATEGORIES ────────────────────────────────────────────────────────────

test('CATEGORIES array has at least 6 entries', () => {
  assert.ok(CATEGORIES.length >= 6, `Expected 6+ categories, got ${CATEGORIES.length}`);
});

test('CATEGORIES first entry is all', () => {
  assert.equal(CATEGORIES[0].id, 'all');
});

test('CATEGORIES all have ja and en labels', () => {
  for (const cat of CATEGORIES) {
    assert.ok(cat.label.ja, `Category ${cat.id} missing label.ja`);
    assert.ok(cat.label.en, `Category ${cat.id} missing label.en`);
  }
});

// ── TS2322 spot-check ─────────────────────────────────────────────────────

test('TS2322 has related flags', () => {
  const e = findByCode('TS2322');
  assert.ok(e.relatedFlags.length > 0, 'TS2322 should have related flags');
});

test('TS7006 category is strict', () => {
  const e = findByCode('TS7006');
  assert.equal(e.category, 'strict');
});

test('TS2307 category is module', () => {
  const e = findByCode('TS2307');
  assert.equal(e.category, 'module');
});
