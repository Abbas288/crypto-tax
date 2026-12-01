import { describe, expect, test } from 'vitest'
import { TransactionReader } from '../src/TransactionReader.js'

describe('TransactionReader', () => {
  test('parse should turn each row after the header into a transaction', () => {
    const csv = 'type,asset,quantity,amount\nbuy,Bitcoin,0.5,20000\ndivest,Bitcoin,0.4,40000'
    const reader = new TransactionReader()

    const transactions = reader.parse(csv)

    expect(transactions).toEqual([
      { type: 'buy', asset: 'Bitcoin', quantity: 0.5, amount: 20000 },
      { type: 'divest', asset: 'Bitcoin', quantity: 0.4, amount: 40000 },
    ])
  })

  test('parse should skip empty rows, such as a line break at the end', () => {
    const reader = new TransactionReader()

    const transactions = reader.parse('type,asset,quantity,amount\nbuy,Bitcoin,0.5,20000\n')

    expect(transactions).toHaveLength(1)
  })
})
