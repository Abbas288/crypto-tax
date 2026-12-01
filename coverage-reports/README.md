# Coverage reports

Coverage measurements saved during the TDD work, one file per COVERAGE commit. Each file is the output of
`npm run test:coverage` (Vitest 5.1.2 with `@vitest/coverage-v8`, files in `src/` only; the page in `ui/` is not
measured). The only edit is that the local path on the `RUN` line is removed.

## Why the files are named as they are

Pattern: `<order>-after-<milestone>-<commit>.txt`

| Part                | Example                 | Why                                                                                                                     |
| ------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `<order>`           | `01`                    | Keeps the reports in the order they were measured. Two digits, so `10` sorts after `09`.                                |
| `after-<milestone>` | `after-holding-factory` | Tells where in the TDD work the measurement was taken: the last part built before it.                                   |
| `<commit>`          | `104c576`               | Traces the report to the exact code. `git checkout 104c576` followed by `npm run test:coverage` gives the same numbers. |

Lowercase with hyphens and no spaces, so the names work in every shell and URL. Details that would make a name long,
such as the date and the number of tests, are in the table below instead.

## Reports

| File                                   | Measured commit                                       | Date       | Classes under test                                                         | Tests | Statements    | Branches    | Functions     | Lines         |
| -------------------------------------- | ----------------------------------------------------- | ---------- | -------------------------------------------------------------------------- | ----- | ------------- | ----------- | ------------- | ------------- |
| `01-after-holding-factory-104c576.txt` | `104c576` green: factory returns new holding          | 2026-12-01 | 4: `Holding`, `Divestment`, `Portfolio`, `HoldingFactory`                  | 16    | 100 % (24/24) | 100 % (4/4) | 100 % (12/12) | 100 % (24/24) |
| `02-after-tax-calculator-df6bd24.txt`  | `df6bd24` refactor: divestment outcomes as test table | 2026-12-01 | 7: the four above, plus `K4SectionD`, `TransactionReader`, `TaxCalculator` | 26    | 100 % (43/43) | 100 % (8/8) | 100 % (23/23) | 100 % (42/42) |

When every file is fully covered, Vitest prints only the summary and no table per file. A file with uncovered code
would be listed with its uncovered line numbers.
