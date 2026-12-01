import { describe, expect, test } from 'vitest'
import { K4SectionD } from '../src/K4SectionD.js'

describe('K4SectionD', () => {
  test('gainFor should sum the gains of an asset without offsetting its losses', () => {
    const k4 = new K4SectionD()
    k4.add('Bitcoin', { gain: 15000, loss: 0 })
    k4.add('Bitcoin', { gain: 620, loss: 0 })
    k4.add('Bitcoin', { gain: 0, loss: 5000 })

    expect(k4.gainFor('Bitcoin')).toBe(15620)
  })

  test('gainFor should keep the gains of each asset apart', () => {
    const k4 = new K4SectionD()
    k4.add('Bitcoin', { gain: 15000, loss: 0 })
    k4.add('Ethereum', { gain: 3000, loss: 0 })

    expect(k4.gainFor('Ethereum')).toBe(3000)
  })

  test('lossFor should sum the losses of one asset without offsetting its gains', () => {
    const k4 = new K4SectionD()
    k4.add('Bitcoin', { gain: 15000, loss: 0 })
    k4.add('Bitcoin', { gain: 0, loss: 5000 })
    k4.add('Ethereum', { gain: 0, loss: 2000 })
    k4.add('Bitcoin', { gain: 0, loss: 1000 })

    expect(k4.lossFor('Bitcoin')).toBe(6000)
  })

  test('rows should list each asset once, with its summed gain and loss', () => {
    const k4 = new K4SectionD()
    k4.add('Bitcoin', { gain: 15000, loss: 0 })
    k4.add('Ethereum', { gain: 0, loss: 2000 })
    k4.add('Bitcoin', { gain: 0, loss: 5000 })

    expect(k4.rows).toEqual([
      { asset: 'Bitcoin', gain: 15000, loss: 5000 },
      { asset: 'Ethereum', gain: 0, loss: 2000 },
    ])
  })
})
