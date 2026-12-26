import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeBrandName,
  parseTrademarkClass,
  validateNoticeInput,
  generateBothNotices,
} from './noticeGenerator';

test('normalizeBrandName trims, collapses spaces, strips outer quotes, and uppercases by default', () => {
  assert.equal(normalizeBrandName('  eyvo  '), 'EYVO');
  assert.equal(normalizeBrandName('“seedthrive”'), 'SEEDTHRIVE');
  assert.equal(normalizeBrandName(' "nova   labs" '), 'NOVA LABS');
  assert.equal(normalizeBrandName('SeedThrive', true), 'SeedThrive');
  assert.equal(normalizeBrandName('""'), '');
});

test('parseTrademarkClass validates strict range 1-45 and accepts optional Class prefix', () => {
  assert.equal(parseTrademarkClass('1'), 1);
  assert.equal(parseTrademarkClass('25'), 25);
  assert.equal(parseTrademarkClass('45'), 45);
  assert.equal(parseTrademarkClass('Class 5'), 5);
  assert.equal(parseTrademarkClass('class 35'), 35);
  assert.equal(parseTrademarkClass('0'), null);
  assert.equal(parseTrademarkClass('46'), null);
  assert.equal(parseTrademarkClass('-5'), null);
  assert.equal(parseTrademarkClass('5.5'), null);
  assert.equal(parseTrademarkClass('abc'), null);
  assert.equal(parseTrademarkClass(''), null);
});

test('validateNoticeInput reports errors cleanly for invalid inputs without silent fallback', () => {
  const empty = validateNoticeInput({ brandName: '', classInput: '' });
  assert.equal(empty.isValid, false);
  assert.equal(empty.errors.brandName, undefined);
  assert.equal(empty.errors.classInput, undefined);

  const badClass = validateNoticeInput({ brandName: 'EYVO', classInput: '99' });
  assert.equal(badClass.isValid, false);
  assert.ok(badClass.errors.classInput);

  const valid = validateNoticeInput({ brandName: 'eyvo', classInput: '25' });
  assert.equal(valid.isValid, true);
  assert.equal(valid.brandName, 'EYVO');
  assert.equal(valid.classNumber, 25);
});

test('generateBothNotices emits spelling-corrected Unique notice for EYVO Class 25', () => {
  const result = generateBothNotices({ brandName: 'eyvo', classInput: '25' });
  assert.equal(result.isValid, true);
  assert.equal(
    result.unique.plainText,
    'This is to inform you that, as we intend to file a trademark application in Class 25 for the brand name "EYVO", declared to be a unique name and true and correct to the best of our knowledge, the applicant needs to complete the TM-C verification to obtain the Authorization Letter and Acceptance Letter of ownership confirmation in order to proceed with the remaining trademark formalities. For this purpose, the required nominal government fee needs to be submitted through the registered Attorney Code as per the prescribed procedure. A preliminary similarity and risk assessment has been requested under the said class to identify any identical or deceptively similar trademarks that may already be applied for or registered.'
  );
  assert.ok(result.unique.wordCount > 80);
});

test('generateBothNotices emits spelling-corrected Common notice for SEEDTHRIVE Class 5', () => {
  const result = generateBothNotices({ brandName: 'SEEDTHRIVE', classInput: '5' });
  assert.equal(result.isValid, true);
  assert.equal(
    result.common.plainText,
    'This is to inform you that, as we intend to file a trademark application in Class 5 for the brand name "SEEDTHRIVE", declared to be a common name and true and correct to the best of our knowledge, we are required to submit logo evidence to clear the TM-C verification for the same. A preliminary similarity and risk assessment has been requested to identify any identical or deceptively similar trademarks already applied for or registered under the said class. If any conflicting or prior applications or registrations are found, the same may affect the registrability and acceptance of the proposed mark.'
  );
  assert.ok(result.common.plainText.includes('applications or registrations'));
  assert.ok(!result.common.plainText.includes('applications registrations'));
});
