import { describe, expect, test } from 'vitest'
import { Holding } from '../src/Holding.js'
import { HoldingFactory } from '../src/HoldingFactory.js'

describe('HoldingFactory', () => {
  test('create should return a new Holding', () => {
    const factory = new HoldingFactory()

    expect(factory.create()).toBeInstanceOf(Holding)
  })
})
