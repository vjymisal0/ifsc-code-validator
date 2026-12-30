import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { isValidIFSC, parseIFSC, getBankName, normalizeIFSC, BANK_CODES } from '../src/index.js';

test('normalizeIFSC', () => {
  assert.equal(normalizeIFSC(' sbin0000001 '), 'SBIN0000001');
  assert.equal(normalizeIFSC(''), '');
  assert.equal(normalizeIFSC(null), '');
  assert.equal(normalizeIFSC(undefined), '');
});

test('isValidIFSC - Valid codes (strict mode default)', () => {
  assert.equal(isValidIFSC('SBIN0000001'), true);
  assert.equal(isValidIFSC('HDFC0000001'), true);
  assert.equal(isValidIFSC('ICIC0000104'), true);
  assert.equal(isValidIFSC('UTIB0000005'), true);
  assert.equal(isValidIFSC('KKBK0000001'), true);
  assert.equal(isValidIFSC('BARB0000001'), true);
  assert.equal(isValidIFSC('PYTM0123456'), true);
  assert.equal(isValidIFSC('sbin0000001'), true); // auto trimmed & upper-cased
});

test('isValidIFSC - Invalid format', () => {
  assert.equal(isValidIFSC('SBIN000001'), false); // 10 chars
  assert.equal(isValidIFSC('SBIN00000001'), false); // 12 chars
  assert.equal(isValidIFSC('SBI10000001'), false); // 4th char is number
  assert.equal(isValidIFSC('SBIN1000001'), false); // 5th char is '1' instead of '0'
  assert.equal(isValidIFSC('SBIN000000!'), false); // special char
  assert.equal(isValidIFSC(''), false);
  assert.equal(isValidIFSC(null), false);
  assert.equal(isValidIFSC(undefined), false);
  assert.equal(isValidIFSC(12345), false);
});

test('isValidIFSC - Unknown bank prefix', () => {
  // ZZZZ is not a registered RBI bank
  assert.equal(isValidIFSC('ZZZZ0000001'), false);
  // in non-strict mode, only format is checked
  assert.equal(isValidIFSC('ZZZZ0000001', { strict: false }), true);
});

test('parseIFSC - Valid code', () => {
  const res = parseIFSC('HDFC0000001');
  assert.equal(res.valid, true);
  assert.equal(res.bankCode, 'HDFC');
  assert.equal(res.bankName, 'HDFC Bank');
  assert.equal(res.branchCode, '000001');
  assert.equal(res.isKnownBank, true);
});

test('parseIFSC - Invalid code', () => {
  const res = parseIFSC('INVALID');
  assert.equal(res.valid, false);
  assert.equal(res.bankCode, null);
  assert.equal(res.bankName, null);
  assert.ok(res.reason);
});

test('getBankName', () => {
  assert.equal(getBankName('SBIN0001234'), 'State Bank of India');
  assert.equal(getBankName('ICIC'), 'ICICI Bank');
  assert.equal(getBankName('ZZZZ'), null);
  assert.equal(getBankName(''), null);
  assert.equal(getBankName(null), null);
});

test('BANK_CODES contains major banks', () => {
  assert.ok(Object.keys(BANK_CODES).length > 40);
  assert.equal(BANK_CODES['SBIN'], 'State Bank of India');
});

test('bank names match the source list', () => {
  assert.equal(getBankName('UCBA'), 'UCO Bank');
  assert.equal(getBankName('SRCB'), 'Saraswat Co-operative Bank');
  assert.equal(getBankName('MSNU'), 'Mehsana Urban Co-operative Bank');
  assert.equal(getBankName('SBLS'), 'Samarth Sahakari Bank');
  assert.equal(getBankName('USFB'), 'Ujjivan Small Finance Bank');
});

test('banks listed under a wrong code have their real one', () => {
  for (const [wrong, right, name] of [
    ['RBLN', 'RATN', 'RBL Bank'],
    ['EQTX', 'ESFB', 'Equitas Small Finance Bank'],
    ['NSDL', 'NSPB', 'NSDL Payments Bank'],
    ['MUCB', 'BOTM', 'MUFG Bank']
  ]) {
    assert.equal(getBankName(right), name);
    assert.equal(isValidIFSC(`${right}0000001`), true);
    assert.equal(getBankName(wrong), null);
    assert.equal(isValidIFSC(`${wrong}0000001`), false);
    assert.equal(isValidIFSC(`${wrong}0000001`, { strict: false }), true);
  }
});

test('strict mode accepts banks that were missing from the list', () => {
  for (const code of ['ESMF', 'UJVN', 'UNBA', 'SURY', 'CIUB', 'PKGB', 'RBIS']) {
    assert.equal(isValidIFSC(`${code}0000001`), true, code);
  }
});

test('BANK_CODES has no repeated or badly written entry', async () => {
  const source = await readFile(new URL('../src/bankCodes.js', import.meta.url), 'utf8');
  const keys = [...source.matchAll(/^  '?([A-Z]+)'?: /gm)].map((match) => match[1]);
  assert.deepEqual(keys, [...new Set(keys)]);
  assert.equal(keys.length, Object.keys(BANK_CODES).length);
  for (const [code, name] of Object.entries(BANK_CODES)) {
    assert.match(code, /^[A-Z]{4}$/);
    assert.ok(name && name === name.trim(), code);
  }
});

test('isValidIFSC treats null options as no options', () => {
  assert.equal(isValidIFSC('SBIN0000001', null), true);
  assert.equal(isValidIFSC('ZZZZ0000001', null), false);
});
