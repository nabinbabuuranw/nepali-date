# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/);
versioning follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0] - 2026-12-24

### Added
- `adToBs` / `bsToAd` conversion for 2000-01-01 BS to 2090-12-30 BS,
  accepting `Date`, `'YYYY-MM-DD'` strings, or `(year, month, day)`.
- `todayBs`, `formatBs` (English + Nepali/Devanagari), `daysInBsMonth`,
  `daysInBsYear`, `isValidBs`, `toNepaliDigits`, `fromNepaliDigits`.
- Month/weekday name constants and `MIN_BS_YEAR` / `MAX_BS_YEAR`.
- TypeScript declarations (`src/nepali-date.d.ts`).
- Demo web app: converter, monthly patro view, EN/NE toggle, dark mode.
- Test suite round-tripping every day in range, cross-checked against
  four independent calendar tables (see `DATA_SOURCES.md`).
