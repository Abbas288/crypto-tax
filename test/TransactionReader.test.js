import { describe, expect, test } from 'vitest'
import { TransactionReader } from '../src/TransactionReader.js'

describe('TransactionReader', () => {
  test('parse should turn each row after the header into a transaction', () => {
    const csv = ['type,asset,quantity,amount', 'buy,Bitcoin,0.5,20000', 'divest,Bitcoin,0.4,40000'].join('\n')
    const reader = new TransactionReader()

    const transactions = reader.parse(csv)

    expect(transactions).toEqual([
      { type: 'buy', asset: 'Bitcoin', quantity: 0.5, amount: 20000 },
      { type: 'divest', asset: 'Bitcoin', quantity: 0.4, amount: 40000 },
    ])
  })

  test('parse should skip empty rows, such as a line break at the end', () => {
    const csv = ['type,asset,quantity,amount', 'buy,Bitcoin,0.5,20000', ''].join('\n')
    const reader = new TransactionReader()

    const transactions = reader.parse(csv)

    expect(transactions).toHaveLength(1)
  })

  test('parse should throw for a row whose type is neither buy nor divest', () => {
    const csv = ['type,asset,quantity,amount', 'sel,Bitcoin,0.4,40000'].join('\n')
    const reader = new TransactionReader()

    expect(() => reader.parse(csv)).toThrow('Unknown type "sel"')
  })
})
