/**
 * Turns CSV transactions into K4 section D, by the average cost method.
 */
export class TaxCalculator {
  #reader
  #portfolio
  #k4

  /**
   * Takes the parts it connects.
   *
   * @param {object} dependencies Injected, so tests can replace them.
   * @param {object} dependencies.reader A TransactionReader.
   * @param {object} dependencies.portfolio A Portfolio.
   * @param {object} dependencies.k4 A K4SectionD that receives the divestments.
   */
  constructor({ reader, portfolio, k4 }) {
    this.#reader = reader
    this.#portfolio = portfolio
    this.#k4 = k4
  }

  /**
   * Runs every transaction in the CSV through the portfolio.
   *
   * @param {string} csv With the header type,asset,quantity,amount.
   */
  calculate(csv) {
    for (const { type, asset, quantity, amount } of this.#reader.parse(csv)) {
      if (type === 'buy') {
        this.#portfolio.buy(asset, quantity, amount)
      } else {
        this.#k4.add(asset, this.#portfolio.divest(asset, quantity, amount))
      }
    }
  }
}
