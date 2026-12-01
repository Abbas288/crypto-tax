/**
 * Holdings of several crypto assets, each with its own average cost.
 */
export class Portfolio {
  #holdingFactory
  #holdings = new Map()

  /**
   * Takes the factory that creates the holdings.
   *
   * @param {object} holdingFactory Has create(), which returns a new Holding.
   */
  constructor(holdingFactory) {
    this.#holdingFactory = holdingFactory
  }

  /**
   * Records bought units of an asset.
   *
   * @param {string} asset Such as 'Bitcoin', the Beteckning on K4.
   * @param {number} quantity Units bought, can be a fraction.
   * @param {number} acquisitionCost Paid for the units, in SEK.
   */
  buy(asset, quantity, acquisitionCost) {
    if (!this.#holdings.has(asset)) {
      this.#holdings.set(asset, this.#holdingFactory.create())
    }

    this.#holdings.get(asset).buy(quantity, acquisitionCost)
  }

  /**
   * A sale, swap or payment with units of an asset.
   *
   * @param {string} asset Such as 'Bitcoin', the Beteckning on K4.
   * @param {number} quantity Units divested, can be a fraction.
   * @param {number} salePrice Received in SEK, or the market value for a swap or payment.
   * @returns {import('./Divestment.js').Divestment} The amounts for K4 section D.
   * @throws {RangeError} If the asset was never bought.
   */
  divest(asset, quantity, salePrice) {
    if (!this.#holdings.has(asset)) {
      throw new RangeError(`No holding of "${asset}" to divest.`)
    }

    return this.#holdings.get(asset).divest(quantity, salePrice)
  }
}
