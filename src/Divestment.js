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
   * Sale price minus acquisition cost.
   *
   * @returns {number} Capital gain in SEK.
   */
  get gain() {
    return this.#salePrice - this.#acquisitionCost
  }
}
