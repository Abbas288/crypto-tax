/**
 * Reads buys and divestments from CSV text with the header type,asset,quantity,amount.
 */
export class TransactionReader {
  static #TYPES = ['buy', 'divest']

  /**
   * One transaction per row after the header; empty rows are skipped.
   *
   * @param {string} csv Comma separated, decimal point, amounts in SEK.
   * @returns {object[]} Each with type ('buy' or 'divest'), asset, quantity and amount.
   * @throws {Error} If a row has another type than buy or divest.
   */
  parse(csv) {
    const rows = this.#transactionRows(csv)
    const transactions = rows.map((row) => this.#toTransaction(row))
    return transactions
  }

  /**
   * The rows below the header, without empty ones.
   *
   * @param {string} csv The whole file.
   * @returns {string[]} One row of text per transaction.
   */
  #transactionRows(csv) {
    const allRows = csv.split('\n')
    const rowsAfterHeader = allRows.slice(1)
    const nonEmptyRows = rowsAfterHeader.filter((row) => row.trim() !== '')
    return nonEmptyRows
  }

  /**
   * One row of text as a transaction.
   *
   * @param {string} row Such as 'buy,Bitcoin,0.5,20000'.
   * @returns {object} With type, asset, quantity and amount, the last two as numbers.
   * @throws {Error} If the type is not buy or divest.
   */
  #toTransaction(row) {
    const [type, asset, quantity, amount] = row.split(',')
    if (!TransactionReader.#TYPES.includes(type)) {
      throw new Error(`Unknown type "${type}", expected buy or divest.`)
    }

    return { type, asset, quantity: Number(quantity), amount: Number(amount) }
  }
}
