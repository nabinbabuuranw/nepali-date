/**
 * Type declarations for nepali-date-bs.
 * Bikram Sambat (BS) <-> Gregorian (AD) date converter.
 * Supported range: 2000-01-01 BS (1943-04-14 AD) to 2090-12-30 BS (2034-04-13 AD).
 */

/** First BS year in the table. */
export declare const MIN_BS_YEAR: 2000;
/** Last BS year in the table. */
export declare const MAX_BS_YEAR: 2090;

export declare const BS_MONTHS_EN: string[];
export declare const BS_MONTHS_NE: string[];
export declare const WEEKDAYS_EN: string[];
export declare const WEEKDAYS_NE: string[];

export interface BsDate {
  year: number;
  /** 1-12 (Baishakh = 1) */
  month: number;
  day: number;
  /** 0 = Sunday ... 6 = Saturday */
  weekday: number;
}

export interface AdDate {
  year: number;
  /** 1-12 */
  month: number;
  day: number;
  /** 0 = Sunday ... 6 = Saturday */
  weekday: number;
  /** UTC midnight of the AD date. */
  date: Date;
}

/** Number of days in a BS month (month is 1-12). Throws RangeError outside 2000-2090 BS. */
export declare function daysInBsMonth(year: number, month: number): number;

/** Total days in a BS year. */
export declare function daysInBsYear(year: number): number;

/** True when year/month/day is a real BS date inside the supported range. */
export declare function isValidBs(year: number, month: number, day: number): boolean;

/**
 * Convert a Gregorian (AD) date to BS.
 * Accepts a Date (local calendar day), a 'YYYY-MM-DD' string, or (year, month, day).
 */
export declare function adToBs(input: Date | string): BsDate;
export declare function adToBs(year: number, month: number, day: number): BsDate;

/**
 * Convert a BS date to Gregorian (AD).
 * Accepts a 'YYYY-MM-DD' (or 'YYYY/MM/DD') string, or (year, month, day).
 */
export declare function bsToAd(input: string): AdDate;
export declare function bsToAd(year: number, month: number, day: number): AdDate;

/** Today's date in BS (device local calendar day). */
export declare function todayBs(now?: Date): BsDate;

/** Convert ASCII digits to Devanagari digits: 2083 -> २०८३ */
export declare function toNepaliDigits(value: string | number): string;

/** Convert Devanagari digits back to ASCII digits: २०८३ -> 2083 */
export declare function fromNepaliDigits(value: string | number): string;

/**
 * Format a BS date. Tokens: YYYY, MM, M, DD, D, MMMM (month name),
 * dddd (weekday name). lang 'ne' gives Nepali names + Devanagari digits.
 */
export declare function formatBs(
  bs: { year: number; month: number; day: number; weekday?: number },
  pattern?: string,
  lang?: 'en' | 'ne',
): string;

declare const _default: {
  adToBs: typeof adToBs;
  bsToAd: typeof bsToAd;
  todayBs: typeof todayBs;
  daysInBsMonth: typeof daysInBsMonth;
  daysInBsYear: typeof daysInBsYear;
  isValidBs: typeof isValidBs;
  formatBs: typeof formatBs;
  toNepaliDigits: typeof toNepaliDigits;
  fromNepaliDigits: typeof fromNepaliDigits;
  BS_MONTHS_EN: string[];
  BS_MONTHS_NE: string[];
  WEEKDAYS_EN: string[];
  WEEKDAYS_NE: string[];
  MIN_BS_YEAR: 2000;
  MAX_BS_YEAR: 2090;
};

export default _default;
