import { beforeEach, describe, expect, test } from 'vitest'
import { Divestment } from '../src/Divestment.js'

describe('Divestment', () => {
  describe('at a gain, sold for 60000 with acquisition cost 45000', () => {
    let divestment

    beforeEach(() => {
      divestment = new Divestment({ salePrice: 60000, acquisitionCost: 45000 })
    })

    test('gain should be the sale price minus the acquisition cost', () => {
      expect(divestment.gain).toBe(15000)
    })

    test('loss should be 0', () => {
      expect(divestment.loss).toBe(0)
    })

    test('acquisitionCost should be the amount it was created with', () => {
      expect(divestment.acquisitionCost).toBe(45000)
    })
  })

  describe('at a loss, sold for 15000 with acquisition cost 20000', () => {
    let divestment

    beforeEach(() => {
      divestment = new Divestment({ salePrice: 15000, acquisitionCost: 20000 })
    })

    test('loss should be the acquisition cost minus the sale price', () => {
      expect(divestment.loss).toBe(5000)
    })

    test('gain should be 0', () => {
      expect(divestment.gain).toBe(0)
    })
  })
})
