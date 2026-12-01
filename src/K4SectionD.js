/**
 * Section D of annexe K4: gains and losses per crypto asset, summed separately.
 */
export class K4SectionD {
  #gains = new Map()
  #losses = new Map()

  /**
   * Adds one divestment to the row of its asset.
   *
   * @param {string} asset Such as 'Bitcoin', the Beteckning.
   * @param {object} divestment A Divestment, or anything with gain and loss in SEK.
   */
  add(asset, divestment) {
    this.#gains.set(asset, this.gainFor(asset) + divestment.gain)
    this.#losses.set(asset, this.lossFor(asset) + divestment.loss)
  }

  /**
   * Summed gains, never reduced by losses.
   *
   * @param {string} asset Such as 'Bitcoin'.
   * @returns {number} In SEK, 0 for an asset without divestments.
   */
  gainFor(asset) {
    return this.#gains.get(asset) ?? 0
  }

  /**
   * Summed losses, never reduced by gains.
   *
   * @param {string} asset Such as 'Bitcoin'.
   * @returns {number} In SEK as a positive amount, 0 for an asset without divestments.
   */
  lossFor(asset) {
    return this.#losses.get(asset) ?? 0
  }
}
