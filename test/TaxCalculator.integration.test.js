import { describe, expect, test } from 'vitest'
import { HoldingFactory } from '../src/HoldingFactory.js'
import { K4SectionD } from '../src/K4SectionD.js'
import { Portfolio } from '../src/Portfolio.js'
import { TaxCalculator } from '../src/TaxCalculator.js'
import { TransactionReader } from '../src/TransactionReader.js'

describe('TaxCalculator with real parts', () => {
  test('gain should match Skatteverket for Anela, to the whole krona', () => {
    const csv = [
      'type,asset,quantity,amount',
      'buy,Bitcoin,0.5,20000',
      'buy,Bitcoin,0.2,10000',
      'divest,Bitcoin,0.4,40000',
    ].join('\n')
    const k4 = new K4SectionD()
    const calculator = new TaxCalculator({
      reader: new TransactionReader(),
      portfolio: new Portfolio(new HoldingFactory()),
      k4,
    })

    calculator.calculate(csv)

    expect(k4.gainFor('Bitcoin')).toBeCloseTo(22857, 0)
  })
})
