/**
 * The units of one crypto asset and what they cost.
 */
export class Holding {
  #quantity = 0

  /**
   * Units currently held.
   *
   * @returns {number} Can be a fraction, such as 0.5 BTC.
   */
  get quantity() {
    return this.#quantity
  }

  /**
   * Records bought units.
   *
   * @param {number} quantity Units bought, can be a fraction such as 0.5.
   */
  buy(quantity) {
    this.#quantity = quantity
  }
}
