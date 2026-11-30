import { describe, expect, test } from 'vitest'
import { Divestment } from '../src/Divestment.js'

describe('Divestment', () => {
  test('gain should be the sale price minus the acquisition cost', () => {
    const divestment = new Divestment({ salePrice: 60000, acquisitionCost: 45000 })

    expect(divestment.gain).toBe(15000)
  })
})
