/**
 * Reads buys and divestments from CSV text with the header type,asset,quantity,amount.
 */
export class TransactionReader {
  /**
   * One transaction per row after the header; empty rows are skipped.
   *
   * @param {string} csv Comma separated, decimal point, amounts in SEK.
   * @returns {object[]} Each with type ('buy' or 'divest'), asset, quantity and amount.
   */
  parse(csv) {
    return csv
      .split('\n')
      .slice(1)
      .filter((row) => row.trim() !== '')
      .map((row) => {
        const [type, asset, quantity, amount] = row.split(',')
        return { type, asset, quantity: Number(quantity), amount: Number(amount) }
      })
  }
}
