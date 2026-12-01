import { describe, expect, test } from 'vitest'
import { HoldingFactory } from '../src/HoldingFactory.js'
import { K4SectionD } from '../src/K4SectionD.js'
import { Portfolio } from '../src/Portfolio.js'
import { TaxCalculator } from '../src/TaxCalculator.js'
import { TransactionReader } from '../src/TransactionReader.js'

describe('TaxCalculator with real parts', () => {
  // Oracle: the worked example by Skatteverket (the Swedish Tax Agency), "Exempel – Köp och försäljning av
  // kryptovaluta" (Example: buying and selling crypto), where Anela buys 0.5 bitcoin for 20 000 kronor and
  // 0.2 bitcoin for 10 000 kronor, then sells 0.4 bitcoin for 40 000 kronor.
  // Skatteverket reports an acquisition cost of 17 143 and a gain of 22 857 kronor on K4 section D.
  // To find it, go to "Exempel" and open the heading "Om du säljer all kryptovaluta av samma slag vid samma tillfälle"
  // (If you sell all crypto of the same kind at the same time).
  // https://www.skatteverket.se/privat/skatter/vardepapper/andratillgangar/kryptovalutor.4.15532c7b1442f256bae11b60.html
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
