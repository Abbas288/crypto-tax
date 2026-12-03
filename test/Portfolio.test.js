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
    function createStubHolding() {
      return { buy: vi.fn() }
    }
    const mockFactory = { create: vi.fn(createStubHolding) }
    const portfolio = new Portfolio(mockFactory)

    portfolio.buy('Bitcoin', 0.5, 20000)
    portfolio.buy('Ethereum', 2, 30000)
    portfolio.buy('Bitcoin', 0.2, 10000)

    expect(mockFactory.create).toHaveBeenCalledTimes(2)
  })

  test('divest should return the divestment from the holding of that asset', () => {
    const bitcoinDivestment = {}
    const ethereumDivestment = {}

    const stubBitcoinHolding = { buy: vi.fn(), divest: () => bitcoinDivestment }
    const stubEthereumHolding = { buy: vi.fn(), divest: () => ethereumDivestment }

    const stubFactory = {
      create: vi.fn().mockReturnValueOnce(stubBitcoinHolding).mockReturnValueOnce(stubEthereumHolding),
    }

    const portfolio = new Portfolio(stubFactory)
    portfolio.buy('Bitcoin', 0.5, 20000)
    portfolio.buy('Ethereum', 2, 30000)

    const divestment = portfolio.divest('Ethereum', 1, 25000)

    expect(divestment).toBe(ethereumDivestment)
  })

  test('divest should throw for an asset that was never bought', () => {
    const dummyFactory = {}
    const portfolio = new Portfolio(dummyFactory)

    const divestNeverBought = () => portfolio.divest('Ethereum', 1, 25000)

    expect(divestNeverBought).toThrow('No holding of "Ethereum"')
  })
})
