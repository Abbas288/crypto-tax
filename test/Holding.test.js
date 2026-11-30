import { describe, expect, test } from 'vitest'
import { Holding } from '../src/Holding.js'

describe('Holding', () => {
  test('quantity should be 0 for a new holding', () => {
    const holding = new Holding()

    expect(holding.quantity).toBe(0)
  })

  test('quantity should be the bought units after one buy', () => {
    const holding = new Holding()

    holding.buy(2, 1000)

    expect(holding.quantity).toBe(2)
  })

  test('averageCost should be the acquisition cost per unit after two buys', () => {
    const holding = new Holding()

    holding.buy(10, 10000)
    holding.buy(10, 50000)

    expect(holding.averageCost).toBe(3000)
  })

  test('divest should return the capital gain on the divested units', () => {
    const holding = new Holding()
    holding.buy(10, 10000)
    holding.buy(10, 50000)

    const gain = holding.divest(15, 60000)

    expect(gain).toBe(15000)
  })

  test('quantity should be reduced by the divested units', () => {
    const holding = new Holding()
    holding.buy(10, 10000)
    holding.buy(10, 50000)

    holding.divest(15, 60000)

    expect(holding.quantity).toBe(5)
  })
})
