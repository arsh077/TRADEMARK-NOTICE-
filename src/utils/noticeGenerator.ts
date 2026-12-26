export type NoticeType = 'unique' | 'common';

export interface NoticeFormInput {
  brandName: string;
  classInput: string;
  keepOriginalCase?: boolean;
}

export interface ValidationErrors {
  brandName?: string;
  classInput?: string;
}

export interface NoticeSegment {
  text: string;
  highlight?: 'brand' | 'class';
}

export interface GeneratedNotice {
  type: NoticeType;
  label: string;
  subtitle: string;
  plainText: string;
  segments: NoticeSegment[];
  wordCount: number;
  charCount: number;
}

export interface GrammarFix {
  noticeType: 'Both' | 'Unique' | 'Common';
  original: string;
  corrected: string;
  reason: string;
}

export const SAMPLE_PRESETS = [
  { brandName: 'EYVO', classInput: '25', note: 'Unique example' },
  { brandName: 'SEEDTHRIVE', classInput: '5', note: 'Common example' },
] as const;

export const GRAMMAR_CORRECTIONS: GrammarFix[] = [
  {
    noticeType: 'Both',
    original: 'This is to inform that as intends / as intend to file',
    corrected: 'This is to inform you that, as we intend to file',
    reason: 'Added the missing recipient ("you"), subject ("we"), and consistent verb agreement.',
  },
  {
    noticeType: 'Both',
    original: '“SEEDTHRIVE” / "EYVO"',
    corrected: 'Consistent straight quotation marks ("BRAND")',
    reason: 'Prevents formatting artifacts when pasting into WhatsApp, SMS, email, or CRM tools.',
  },
  {
    noticeType: 'Unique',
    original: 'government nominal fee',
    corrected: 'nominal government fee',
    reason: 'Natural English adjective order for formal legal communication.',
  },
  {
    noticeType: 'Unique',
    original: 'Authorization Letter & Acceptance Letter',
    corrected: 'Authorization Letter and Acceptance Letter',
    reason: 'Uses full formal wording instead of an ampersand inside legal prose.',
  },
  {
    noticeType: 'Common',
    original: 'TM-C Verification',
    corrected: 'TM-C verification',
    reason: 'Consistent lowercase capitalization matching the unique notice.',
  },
  {
    noticeType: 'Common',
    original: 'prior applications registrations are found',
    corrected: 'prior applications or registrations are found',
    reason: 'Added the missing conjunction ("or") between "applications" and "registrations".',
  },
];

/**
 * Strips leading/trailing whitespace and accidental wrapping quotes,
 * and collapses repeated internal whitespace into single spaces.
 */
export function normalizeBrandName(raw: string, keepOriginalCase = false): string {
  const collapsed = raw.trim().replace(/\s+/g, ' ');
  const unquoted = collapsed.replace(/^["“”'‘’]+|["“”'‘’]+$/g, '').trim();
  if (!unquoted) {
    return '';
  }
  return keepOriginalCase ? unquoted : unquoted.toUpperCase();
}

/**
 * Parses a Nice Trademark Class string strictly into an integer between 1 and 45.
 */
export function parseTrademarkClass(raw: string): number | null {
  const cleaned = raw.trim().replace(/^class\s*/i, '');
  if (!/^\d+$/.test(cleaned)) {
    return null;
  }
  const num = Number(cleaned);
  if (!Number.isInteger(num) || num < 1 || num > 45) {
    return null;
  }
  return num;
}

export function validateNoticeInput(input: NoticeFormInput): {
  isValid: boolean;
  brandName: string;
  classNumber: number | null;
  errors: ValidationErrors;
} {
  const errors: ValidationErrors = {};
  const brandName = normalizeBrandName(input.brandName, input.keepOriginalCase);
  const rawClass = input.classInput.trim();
  const classNumber = parseTrademarkClass(rawClass);

  if (input.brandName.trim().length > 0 && brandName.length === 0) {
    errors.brandName = 'Enter a valid brand name (letters or numbers).';
  }

  if (rawClass.length > 0 && classNumber === null) {
    errors.classInput = 'Enter a whole number between 1 and 45.';
  }

  const isValid = brandName.length > 0 && classNumber !== null && Object.keys(errors).length === 0;
  return { isValid, brandName, classNumber, errors };
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function buildUniqueNotice(brandName: string, classLabel: string): GeneratedNotice {
  const segments: NoticeSegment[] = [
    { text: 'This is to inform you that, as we intend to file a trademark application in ' },
    { text: `Class ${classLabel}`, highlight: 'class' },
    { text: ' for the brand name ' },
    { text: `"${brandName}"`, highlight: 'brand' },
    {
      text: ', declared to be a unique name and true and correct to the best of our knowledge, the applicant needs to complete the TM-C verification to obtain the Authorization Letter and Acceptance Letter of ownership confirmation in order to proceed with the remaining trademark formalities. For this purpose, the required nominal government fee needs to be submitted through the registered Attorney Code as per the prescribed procedure. A preliminary similarity and risk assessment has been requested under the said class to identify any identical or deceptively similar trademarks that may already be applied for or registered.',
    },
  ];
  const plainText = segments.map((s) => s.text).join('');
  return {
    type: 'unique',
    label: 'Unique Name Notice',
    subtitle: 'TM-C ownership confirmation & nominal government fee',
    plainText,
    segments,
    wordCount: countWords(plainText),
    charCount: plainText.length,
  };
}

export function buildCommonNotice(brandName: string, classLabel: string): GeneratedNotice {
  const segments: NoticeSegment[] = [
    { text: 'This is to inform you that, as we intend to file a trademark application in ' },
    { text: `Class ${classLabel}`, highlight: 'class' },
    { text: ' for the brand name ' },
    { text: `"${brandName}"`, highlight: 'brand' },
    {
      text: ', declared to be a common name and true and correct to the best of our knowledge, we are required to submit logo evidence to clear the TM-C verification for the same. For this purpose, the required nominal government fee needs to be submitted through the registered Attorney Code as per the prescribed procedure. A preliminary similarity and risk assessment has been requested to identify any identical or deceptively similar trademarks already applied for or registered under the said class. If any conflicting or prior applications or registrations are found, the same may affect the registrability and acceptance of the proposed mark.',
    },
  ];
  const plainText = segments.map((s) => s.text).join('');
  return {
    type: 'common',
    label: 'Common Name Notice',
    subtitle: 'TM-C logo evidence & prior conflict assessment',
    plainText,
    segments,
    wordCount: countWords(plainText),
    charCount: plainText.length,
  };
}

export function generateBothNotices(input: NoticeFormInput): {
  isValid: boolean;
  brandDisplay: string;
  classDisplay: string;
  classNumber: number | null;
  errors: ValidationErrors;
  unique: GeneratedNotice;
  common: GeneratedNotice;
} {
  const validated = validateNoticeInput(input);
  const brandDisplay = validated.brandName || 'BRAND NAME';
  const classDisplay = validated.classNumber !== null ? String(validated.classNumber) : 'XX';

  return {
    isValid: validated.isValid,
    brandDisplay,
    classDisplay,
    classNumber: validated.classNumber,
    errors: validated.errors,
    unique: buildUniqueNotice(brandDisplay, classDisplay),
    common: buildCommonNotice(brandDisplay, classDisplay),
  };
}
