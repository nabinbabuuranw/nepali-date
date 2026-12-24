# Contributing to nepali-date

Thanks for helping improve this Bikram Sambat (BS) ↔ Gregorian (AD)
date converter! Contributions of all sizes are welcome — bug reports,
calendar-data corrections, docs, and code.

## Getting started

```bash
git clone https://github.com/nabinbabuuranw/nepali-date.git
cd nepali-date
npm test          # Node >= 18, zero dependencies, nothing to install
```

To try the web app, serve the folder with any static server:

```bash
npx serve .
```

## Project layout

- `src/nepali-date.js` — the library (single ES module, zero dependencies)
- `src/nepali-date.d.ts` — TypeScript declarations (keep in sync with the API)
- `test/` — Node built-in test runner suite + calendar source fixtures
- `app/`, `index.html` — the demo web app
- `DATA_SOURCES.md` — where the calendar table came from

## Rules that keep this library trustworthy

1. **Zero runtime dependencies.** Please don't add any.
2. **Calendar data changes need a source.** BS month lengths come from
   the Nepal Panchanga Nirnayak Samiti's published calendar. If you
   believe a month length is wrong, open a *Calendar data* issue (or PR)
   with a link to the official Patro or another verifiable source, and
   update `DATA_SOURCES.md`. The test suite cross-checks the table
   against four independent sources — it must stay green.
3. **Tests for every change.** New functions need tests; bug fixes need
   a regression test. Run `npm test` before opening a PR.
4. **Keep the API small and documented.** Update the README API table
   and `src/nepali-date.d.ts` in the same PR.
5. **Supported range** is 2000–2090 BS. Extending it needs sourced
   month-length data for the new years (see rule 2).

## Pull requests

- One logical change per PR; describe *what* and *why*.
- Link the related issue if there is one.
- Make sure `npm test` passes.

## Good first issues

Issues labelled `good first issue` are a friendly starting point.
Comment on the issue before starting so work isn't duplicated.

## License

By contributing, you agree your contributions are licensed under the
[MIT License](LICENSE).
