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

  test('buy should create one holding per asset', () => {
    const mockFactory = { create: vi.fn(() => ({ buy: vi.fn() })) }
    const portfolio = new Portfolio(mockFactory)

    portfolio.buy('Bitcoin', 0.5, 20000)
    portfolio.buy('Ethereum', 2, 30000)
    portfolio.buy('Bitcoin', 0.2, 10000)

    expect(mockFactory.create).toHaveBeenCalledTimes(2)
  })
})
