# Crypto tax calculator

Calculates the Swedish tax figures for crypto assets with the average cost method (genomsnittsmetoden) and prepares
section D of annexe K4, the form for crypto assets in the Swedish income tax return. The rules and words follow
Skatteverket (the Swedish Tax Agency). Built with test-driven development (TDD) for assignment A1.a2 in 1DV609
Software Testing at Linnaeus University.

## Run it

Requires Node.js 22 or later.

```sh
npm install
npm run dev              # the web page on http://localhost:5173
npm test                 # all tests
npm run test:coverage    # tests with coverage of src/
npm run ready            # format, lint fix and tests
```

On the page, choose a CSV file. `ui/example.csv` holds Skatteverket's example for Eva, and the page should show
Bitcoin with a gain of 15 620 and a loss of 5 000 kronor.

## CSV format

```csv
type,asset,quantity,amount
buy,Bitcoin,0.5,20000
divest,Bitcoin,0.4,40000
```

- `type`: `buy`, or `divest` for a sale, swap or payment (all are divestments for Skatteverket).
- `asset`: the name reported on K4, such as `Bitcoin`.
- `quantity`: units, decimal point, can be a fraction.
- `amount`: in SEK; the acquisition cost for a buy, the sale price (or market value for a swap or payment) for a
  divestment.

## Design

| Class               | Responsibility                                                                   | Depends on                             |
| ------------------- | -------------------------------------------------------------------------------- | -------------------------------------- |
| `TransactionReader` | Parses the CSV and rejects unknown types.                                        |                                        |
| `Holding`           | One asset: quantity, average cost, divestments costed at the average.            | `Divestment` (creates it)              |
| `Divestment`        | One divestment: sale price, acquisition cost, gain and loss as separate amounts. |                                        |
| `HoldingFactory`    | Creates a new `Holding`.                                                         | `Holding` (creates it)                 |
| `Portfolio`         | One `Holding` per asset.                                                         | a holding factory, injected            |
| `K4SectionD`        | Sums gains and losses per asset, without offsetting one against the other.       |                                        |
| `TaxCalculator`     | Runs the transactions through the portfolio and adds the divestments to K4.      | reader, portfolio and K4, all injected |

The page in `ui/` only connects these classes to the browser and rounds the amounts to whole kronor for display. It
holds no tax rules, so it is not unit tested and not part of the coverage.

## Tests

- **Unit tests** in `test/`, one file per class. Dependencies are replaced with test doubles so that only a bug in the
  class under test fails its tests: stubs, mocks (`vi.fn`), a spy (`vi.spyOn`) and a dummy.
- **Integration test** in `test/TaxCalculator.integration.test.js`: the real classes together, checked against
  Skatteverket's example for Anela.
- **Oracles:** expected values come from Skatteverket's worked examples where possible.

## TDD history and coverage

Every step is a commit pushed to GitLab, with the step first in the message: `red:` (a failing test), `green:` (the
code that makes it pass), `refactor:` (cleanup without new behaviour) and `coverage:` (a saved measurement). A
`test:` commit is a test that passed at once, with the reason in the message. The CI job `test-red` checks that a
`red:` commit really has a failing test.

Coverage reports are in `coverage-reports/`, where `README.md` explains each report and its name.

## Not covered

Fees, rounding rules beyond whole kronor on the page, DeFi, staking, mining and other special cases on Skatteverket's
crypto page.
