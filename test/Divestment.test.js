import { describe, expect, test } from 'vitest'
import { Divestment } from '../src/Divestment.js'

describe('Divestment', () => {
  // One sale at a gain and one at a loss; K4 reports gain and loss in separate columns.
  const outcomes = [
    { salePrice: 60000, acquisitionCost: 45000, gain: 15000, loss: 0 },
    { salePrice: 15000, acquisitionCost: 20000, gain: 0, loss: 5000 },
  ]

  test.each(outcomes)(
    'gain should be $gain for sale price $salePrice and acquisition cost $acquisitionCost',
    ({ salePrice, acquisitionCost, gain }) => {
      const divestment = new Divestment({ salePrice, acquisitionCost })

      expect(divestment.gain).toBe(gain)
    }
  )

  test.each(outcomes)(
    'loss should be $loss for sale price $salePrice and acquisition cost $acquisitionCost',
    ({ salePrice, acquisitionCost, loss }) => {
      const divestment = new Divestment({ salePrice, acquisitionCost })

      expect(divestment.loss).toBe(loss)
    }
  )

  test('acquisitionCost should be the amount it was created with', () => {
    const divestment = new Divestment({ salePrice: 60000, acquisitionCost: 45000 })

    expect(divestment.acquisitionCost).toBe(45000)
  })
})
