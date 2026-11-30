import { Holding } from './Holding.js'

/**
 * Creates the holdings that a Portfolio keeps, one per asset.
 */
export class HoldingFactory {
  /**
   * A holding with no units, for an asset bought for the first time.
   *
   * @returns {Holding} Empty, with quantity 0.
   */
  create() {
    return new Holding()
  }
}
