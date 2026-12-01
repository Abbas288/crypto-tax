/**
 * Section D of annexe K4: gains and losses per crypto asset, summed separately.
 */
export class K4SectionD {
  #gain = 0

  /**
   * Adds one divestment to the row of its asset.
   *
   * @param {string} _asset Such as 'Bitcoin', the Beteckning. Not used yet.
   * @param {object} divestment A Divestment, or anything with gain in SEK.
   */
  add(_asset, divestment) {
    this.#gain += divestment.gain
  }

  /**
   * Summed gains, never reduced by losses.
   *
   * @param {string} _asset Such as 'Bitcoin'. Not used yet.
   * @returns {number} In SEK.
   */
  gainFor(_asset) {
    return this.#gain
  }
}
