/**
 * Holdings of several crypto assets, each with its own average cost.
 */
export class Portfolio {
  #holdingFactory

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
   * @param {string} _asset Such as 'Bitcoin', the Beteckning on K4. Not used yet.
   * @param {number} quantity Units bought, can be a fraction.
   * @param {number} acquisitionCost Paid for the units, in SEK.
   */
  buy(_asset, quantity, acquisitionCost) {
    this.#holdingFactory.create().buy(quantity, acquisitionCost)
  }
}
