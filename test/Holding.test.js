import { describe, expect, test } from 'vitest'
import { Holding } from '../src/Holding.js'

describe('Holding', () => {
  test('quantity should be 0 for a new holding', () => {
    const holding = new Holding()

    expect(holding.quantity).toBe(0)
  })
})
