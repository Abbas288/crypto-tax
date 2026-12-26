# Crypto tax calculator

Swedish crypto tax with the average cost method (genomsnittsmetoden), reported as section D of annexe K4. Rules and
terms follow Skatteverket (the Swedish Tax Agency). Built test-first (TDD) for assignment A1.a2 in 1DV609 Software
Testing, Linnaeus University.

## Run it

Node.js 22 or later.

```sh
npm install
npm run dev              # page on http://localhost:5173
npm run build            # published page
npm test
npm run test:coverage    # coverage of src/
npm run ready            # format, lint fix, tests
```

## Examples

The files in `ui/examples/` seed the page, one scenario each. Expected results in kronor, rounded to whole kronor
as on the page:

| File                     | Scenario                                                                       | Expected result                                                   |
| ------------------------ | ------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `skatteverket-anela.csv` | Two buys, one sale                                                             | Bitcoin: gain 22 857, loss 0                                      |
| `skatteverket-eva.csv`   | Buys, sales and a payment with crypto, one sale at a loss                      | Bitcoin: gain 15 620, loss 5 000                                  |
| `two-assets.csv`         | Bitcoin and Ethereum mixed, one K4 row per asset                               | Ethereum: gain 10 000, loss 20 000; Bitcoin: gain 100 000, loss 0 |
| `many-small-sales.csv`   | One buy of 2 bitcoin, ten sales of 0.01 at 640 kronor each in acquisition cost | Bitcoin: gain 190, loss 140                                       |
| `error-oversell.csv`     | Sells 2 bitcoin with 1 held                                                    | Error: Cannot divest more units than held.                        |
| `error-unknown-type.csv` | `sel` instead of `divest`                                                      | Error: Unknown type "sel", expected buy or divest.                |

### Where the expected results come from

**Skatteverket is our oracle.** The expected results for the two `skatteverket-` files are Skatteverket's own figures
from its worked examples, not output from this code. The Anela example is on Skatteverket's
[crypto page](https://www.skatteverket.se/privat/skatter/vardepapper/andratillgangar/kryptovalutor.4.15532c7b1442f256bae11b60.html),
under the heading "Om du säljer all kryptovaluta av samma slag vid samma tillfälle" (If you sell all crypto of the same
kind at the same time). The same figures are the expected values in the tests.

The other expected results are worked out by hand with the average cost method, independently of the code.
`many-small-sales.csv` uses the purchase from Skatteverket's example for Eddie (2 bitcoin for 128 000 kronor) with our
own sale prices.

## CSV format

```csv
type,asset,quantity,amount
buy,Bitcoin,0.5,20000
divest,Bitcoin,0.4,40000
```

`type` is `buy` or `divest` (sale, swap or payment). `amount` is in SEK: the acquisition cost for a buy, the sale
price or market value for a divestment.

## Design

| Class               | Responsibility                            | Depends on                      |
| ------------------- | ----------------------------------------- | ------------------------------- |
| `TransactionReader` | Parses the CSV, rejects unknown types     |                                 |
| `Holding`           | One asset: quantity and average cost      | creates `Divestment`            |
| `Divestment`        | Sale price, acquisition cost, gain, loss  |                                 |
| `HoldingFactory`    | Creates a `Holding`                       | creates `Holding`               |
| `Portfolio`         | One `Holding` per asset                   | holding factory, injected       |
| `K4SectionD`        | Gains and losses per asset, no offsetting |                                 |
| `TaxCalculator`     | Transactions to portfolio to K4           | reader, portfolio, K4, injected |
| `CsvSource`         | Clears the example when a file is chosen  | example list, injected          |

`Holding` counts units with [big.js](https://github.com/MikeMcl/big.js), since 0.7 + 0.1 is not exactly 0.8 in
JavaScript. Without it, selling everything could be refused.

`ui/` only wires the classes to the page and holds no tax rules, so it is neither unit tested nor measured.

## Tests

- Unit tests in `test/`, one file per class. Dependencies are replaced by stubs, mocks (`vi.fn`), a spy
  (`vi.spyOn`) and a dummy, so only a bug in the class under test fails its tests.
- Integration test in `test/TaxCalculator.integration.test.js`: the real classes against Skatteverket's Anela example.
- Oracle: see [Where the expected results come from](#where-the-expected-results-come-from).

## TDD history

One pushed commit per step: `red:`, `green:`, `refactor:`, `coverage:`, and `test:` for a test that passed at once
(reason in the message). The CI job `test-red` checks that a `red:` commit has a failing test. Coverage reports are in
`coverage-reports/`.

## Known limitations

- Negative numbers give wrong figures without an error.
- Decimal comma is not supported: `0,5` is read as two columns.
- Text as quantity gives the unclear error "[big.js] Invalid number", as amount `NaN`.
- `averageCost` can be `Infinity` instead of `NaN` after selling everything, but is never shown on the page.

## Not covered

Fees, DeFi, staking and mining.
