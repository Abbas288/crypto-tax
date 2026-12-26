import { beforeEach, describe, expect, test } from 'vitest'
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

  test('divest should allow all units held despite the rounding error in 0.7 + 0.1', () => {
    const allUnits = 0.8
    const holding = new Holding()
    holding.buy(0.7, 70000)
    holding.buy(0.1, 10000)

    expect(() => holding.divest(allUnits, 80000)).not.toThrow()
  })

  describe('after buying 10 units for 10000 and 10 more for 50000', () => {
    let holding

    beforeEach(() => {
      holding = new Holding()
      holding.buy(10, 10000)
      holding.buy(10, 50000)
    })

    test('averageCost should be the acquisition cost per unit', () => {
      expect(holding.averageCost).toBe(3000)
    })

    test('divest should return a divestment costed at the average cost', () => {
      const divestment = holding.divest(15, 60000)

      expect(divestment.acquisitionCost).toBe(45000)
    })

    test('quantity should be reduced by the divested units', () => {
      holding.divest(15, 60000)

      expect(holding.quantity).toBe(5)
    })

    test('averageCost should use the remaining cost when buying after a divest', () => {
      holding.divest(15, 60000)
      holding.buy(5, 25000)

      expect(holding.averageCost).toBe(4000)
    })

    test('divest should throw a RangeError for more units than held', () => {
      expect(() => holding.divest(21, 60000)).toThrow(RangeError)
    })

    test('divest should not throw for exactly the units held', () => {
      expect(() => holding.divest(20, 80000)).not.toThrow()
    })
  })
})
