import { describe, expect, test } from 'vitest'
import { Divestment } from '../src/Divestment.js'

describe('Divestment', () => {
  test('gain should be the sale price minus the acquisition cost', () => {
    const divestment = new Divestment({ salePrice: 60000, acquisitionCost: 45000 })

    expect(divestment.gain).toBe(15000)
  })

  test('loss should be the acquisition cost minus the sale price', () => {
    const divestment = new Divestment({ salePrice: 15000, acquisitionCost: 20000 })

    expect(divestment.loss).toBe(5000)
  })

  test('gain should be 0 for a divestment at a loss', () => {
    const divestment = new Divestment({ salePrice: 15000, acquisitionCost: 20000 })

    expect(divestment.gain).toBe(0)
  })

  test('loss should be 0 for a divestment at a gain', () => {
    const divestment = new Divestment({ salePrice: 60000, acquisitionCost: 45000 })

    expect(divestment.loss).toBe(0)
  })
})
