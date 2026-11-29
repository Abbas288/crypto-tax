/**
 * The units of one crypto asset and what they cost.
 */
export class Holding {
  #quantity = 0
  #acquisitionCost = 0

  /**
   * Units currently held.
   *
   * @returns {number} Can be a fraction, such as 0.5 BTC.
   */
  get quantity() {
    return this.#quantity
  }

  /**
   * Acquisition cost per unit, by the average cost method.
   *
   * @returns {number} In SEK, recalculated after every buy.
   */
  get averageCost() {
    return this.#acquisitionCost / this.#quantity
  }

  /**
   * Adds the units and their cost to the holding.
   *
   * @param {number} quantity Units bought, can be a fraction such as 0.5.
   * @param {number} acquisitionCost Paid for the units, in SEK.
   */
  buy(quantity, acquisitionCost) {
    this.#quantity += quantity
    this.#acquisitionCost += acquisitionCost
  }
}
