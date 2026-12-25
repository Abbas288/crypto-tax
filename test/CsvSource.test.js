import { describe, expect, test } from 'vitest'
import { CsvSource } from '../src/CsvSource.js'

describe('CsvSource', () => {
  test('useFile should clear the chosen example', () => {
    const mockExampleSelect = { value: 'two-assets.csv' }
    const source = new CsvSource({ exampleSelect: mockExampleSelect })

    source.useFile()

    expect(mockExampleSelect.value).toBe('')
  })
})
