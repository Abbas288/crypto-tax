import Big from 'big.js'
import { Divestment } from './Divestment.js'

/**
 * The units of one crypto asset and what they cost.
 */
export class Holding {
  #quantity = new Big(0)
  #acquisitionCost = 0

  /**
   * Units currently held.
   *
   * @returns {number} Can be a fraction, such as 0.5 BTC.
   */
  get quantity() {
    return this.#quantity.toNumber()
  }

  /**
   * Acquisition cost per unit, by the average cost method.
   *
   * @returns {number} In SEK, recalculated after every buy. NaN without units, since Skatteverket
   *   (the Swedish Tax Agency) defines the average only for units held.
   */
  get averageCost() {
    return this.#acquisitionCost / this.quantity
  }

  /**
   * Adds the units and their cost to the holding.
   *
   * @param {number} quantity Units bought, can be a fraction such as 0.5.
   * @param {number} acquisitionCost Paid for the units, in SEK.
   */
  buy(quantity, acquisitionCost) {
    this.#quantity = this.#quantity.plus(quantity)
    this.#acquisitionCost += acquisitionCost
  }

  /**
   * A sale, swap or payment, costed at the average cost per unit.
   *
   * @param {number} quantity Units divested, can be a fraction.
   * @param {number} salePrice Received in SEK, or the market value for a swap or payment.
   * @returns {Divestment} The amounts for K4 section D.
   * @throws {RangeError} If quantity is more than the units held.
   */
  divest(quantity, salePrice) {
    if (this.#quantity.lt(quantity)) {
      throw new RangeError('Cannot divest more units than held.')
    }

    const acquisitionCost = this.averageCost * quantity
    this.#quantity = this.#quantity.minus(quantity)
    this.#acquisitionCost -= acquisitionCost
    return new Divestment({ salePrice, acquisitionCost })
  }
}
