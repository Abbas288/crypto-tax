import { describe, expect, test, vi } from 'vitest'
import { Portfolio } from '../src/Portfolio.js'

describe('Portfolio', () => {
  test('buy should pass units and acquisition cost to the holding of the asset', () => {
    const mockHolding = { buy: vi.fn() }
    const stubFactory = { create: () => mockHolding }
    const portfolio = new Portfolio(stubFactory)

    portfolio.buy('Bitcoin', 0.5, 20000)

    expect(mockHolding.buy).toHaveBeenCalledWith(0.5, 20000)
  })
})
