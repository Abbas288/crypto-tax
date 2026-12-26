import { CsvSource } from '../src/CsvSource.js'
import { HoldingFactory } from '../src/HoldingFactory.js'
import { K4SectionD } from '../src/K4SectionD.js'
import { Portfolio } from '../src/Portfolio.js'
import { TaxCalculator } from '../src/TaxCalculator.js'
import { TransactionReader } from '../src/TransactionReader.js'

const exampleSelect = document.querySelector('#example')
const fileInput = document.querySelector('#csv-file')
const rowsBody = document.querySelector('#k4-rows')
const errorBox = document.querySelector('#error')
const csvBox = document.querySelector('#csv-box')
const csvTitle = document.querySelector('#csv-title')
const csvText = document.querySelector('#csv-text')
const kronor = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 0 })
const source = new CsvSource({ exampleSelect })

exampleSelect.addEventListener('change', async () => {
  if (exampleSelect.value) {
    const response = await fetch(new URL(`./examples/${exampleSelect.value}`, import.meta.url))
    show(await response.text(), exampleSelect.value)
  }
})

fileInput.addEventListener('change', async () => {
  const [file] = fileInput.files
  if (file) {
    source.useFile()
    show(await file.text(), file.name)
  }
})

/**
 * Runs the CSV through the calculator and shows K4 section D, or the error, and the file it came from.
 *
 * @param {string} csv With the header type,asset,quantity,amount.
 * @param {string} fileName Shown above the file content, such as 'skatteverket-eva.csv'.
 */
function show(csv, fileName) {
  const k4 = new K4SectionD()
  const calculator = new TaxCalculator({
    reader: new TransactionReader(),
    portfolio: new Portfolio(new HoldingFactory()),
    k4,
  })
  csvTitle.textContent = `CSV-fil: ${fileName}`
  csvText.textContent = csv
  csvBox.classList.remove('d-none')

  try {
    calculator.calculate(csv)
    rowsBody.replaceChildren(...k4.rows.map(toTableRow))
    errorBox.classList.add('d-none')
  } catch (error) {
    rowsBody.replaceChildren()
    errorBox.textContent = error.message
    errorBox.classList.remove('d-none')
  }
}

/**
 * One K4 row as a table row, amounts rounded to whole kronor.
 *
 * @param {object} row One of K4SectionD.rows.
 * @param {string} row.asset Such as 'Bitcoin'.
 * @param {number} row.gain In SEK.
 * @param {number} row.loss In SEK.
 * @returns {HTMLTableRowElement} Ready to put in the table body.
 */
function toTableRow({ asset, gain, loss }) {
  const tableRow = document.createElement('tr')
  tableRow.append(cell(asset), cell(kronor.format(gain), 'text-end'), cell(kronor.format(loss), 'text-end'))
  return tableRow
}

/**
 * A table cell with plain text, never HTML.
 *
 * @param {string} text Shown as it is.
 * @param {string} [className] Bootstrap classes, such as 'text-end'.
 * @returns {HTMLTableCellElement} The cell.
 */
function cell(text, className = '') {
  const tableCell = document.createElement('td')
  tableCell.textContent = text
  tableCell.className = className
  return tableCell
}
