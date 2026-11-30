/**
 * One sale, swap or payment, as reported in K4 section D.
 */
export class Divestment {
  #salePrice
  #acquisitionCost

  /**
   * Keeps the amounts of the divestment.
   *
   * @param {object} amounts In SEK.
   * @param {number} amounts.salePrice Received, or the market value for a swap or payment.
   * @param {number} amounts.acquisitionCost Average cost times the divested units.
   */
  constructor({ salePrice, acquisitionCost }) {
    this.#salePrice = salePrice
    this.#acquisitionCost = acquisitionCost
  }

  /**
   * Average cost times the divested units.
   *
   * @returns {number} In SEK.
   */
  get acquisitionCost() {
    return this.#acquisitionCost
  }

  /**
   * Sale price minus acquisition cost.
   *
   * @returns {number} Capital gain in SEK, 0 for a loss.
   */
  get gain() {
    return Math.max(0, this.#salePrice - this.#acquisitionCost)
  }

  /**
   * Acquisition cost minus sale price.
   *
   * @returns {number} Capital loss in SEK, as a positive amount, 0 for a gain.
   */
  get loss() {
    return Math.max(0, this.#acquisitionCost - this.#salePrice)
  }
}
