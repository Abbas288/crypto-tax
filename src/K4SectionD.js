/**
 * Section D of annexe K4: gains and losses per crypto asset, summed separately.
 */
export class K4SectionD {
  #rows = new Map()

  /**
   * Adds one divestment to the row of its asset.
   *
   * @param {string} asset Such as 'Bitcoin', the Beteckning.
   * @param {object} divestment A Divestment, or anything with gain and loss in SEK.
   */
  add(asset, divestment) {
    const row = this.#rowFor(asset)
    this.#rows.set(asset, { gain: row.gain + divestment.gain, loss: row.loss + divestment.loss })
  }

  /**
   * Summed gains, never reduced by losses.
   *
   * @param {string} asset Such as 'Bitcoin'.
   * @returns {number} In SEK, 0 for an asset without divestments.
   */
  gainFor(asset) {
    return this.#rowFor(asset).gain
  }

  /**
   * Summed losses, never reduced by gains.
   *
   * @param {string} asset Such as 'Bitcoin'.
   * @returns {number} In SEK as a positive amount, 0 for an asset without divestments.
   */
  lossFor(asset) {
    return this.#rowFor(asset).loss
  }

  /**
   * One row per asset, in the order the assets were first divested.
   *
   * @returns {object[]} Each with asset, gain and loss in SEK,
   *   such as { asset: 'Bitcoin', gain: 15000, loss: 5000 }.
   */
  get rows() {
    const assetRowPairs = [...this.#rows.entries()]

    const rowsWithAsset = assetRowPairs.map((pair) => {
      const [asset, row] = pair
      const rowWithAsset = { asset, ...row }
      return rowWithAsset
    })

    return rowsWithAsset
  }

  /**
   * The summed row of an asset, without storing anything.
   *
   * @param {string} asset Such as 'Bitcoin'.
   * @returns {object} Gain and loss in SEK, both 0 for an asset without divestments.
   */
  #rowFor(asset) {
    return this.#rows.get(asset) ?? { gain: 0, loss: 0 }
  }
}
