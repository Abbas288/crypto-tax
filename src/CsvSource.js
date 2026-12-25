/**
 * Source of the CSV: an example or an own file.
 */
export class CsvSource {
  #exampleSelect

  /**
   * Takes the controls on the page.
   *
   * @param {object} controls Injected, so tests can replace them.
   * @param {object} controls.exampleSelect Has value, the chosen example or '' for none.
   */
  constructor({ exampleSelect }) {
    this.#exampleSelect = exampleSelect
  }

  /**
   * Clears the chosen example.
   */
  useFile() {
    this.#exampleSelect.value = ''
  }
}
