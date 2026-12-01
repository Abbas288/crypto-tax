import { describe, expect, test, vi } from 'vitest'
import { K4SectionD } from '../src/K4SectionD.js'
import { TaxCalculator } from '../src/TaxCalculator.js'

describe('TaxCalculator', () => {
  test('calculate should add each divestment in the csv to K4 under its asset', () => {
    const csv = 'the csv'
    const stubReader = {
      parse: (text) => (text === csv ? [{ type: 'divest', asset: 'Bitcoin', quantity: 0.4, amount: 40000 }] : []),
    }
    const stubDivestment = { gain: 22857, loss: 0 }
    const stubPortfolio = { divest: () => stubDivestment }
    const k4 = new K4SectionD()
    const spyAdd = vi.spyOn(k4, 'add')
    const calculator = new TaxCalculator({ reader: stubReader, portfolio: stubPortfolio, k4 })

    calculator.calculate(csv)

    expect(spyAdd).toHaveBeenCalledWith('Bitcoin', stubDivestment)
  })

  test('calculate should pass each buy in the csv to the portfolio', () => {
    const stubReader = { parse: () => [{ type: 'buy', asset: 'Bitcoin', quantity: 0.5, amount: 20000 }] }
    const mockPortfolio = { buy: vi.fn(), divest: vi.fn() }
    const stubK4 = { add: () => {} }
    const calculator = new TaxCalculator({ reader: stubReader, portfolio: mockPortfolio, k4: stubK4 })

    calculator.calculate('type,asset,quantity,amount')

    expect(mockPortfolio.buy).toHaveBeenCalledWith('Bitcoin', 0.5, 20000)
  })
})
