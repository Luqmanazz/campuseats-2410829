
import { describe, it, expect } from 'vitest'
import { validateCheckout } from '../validation.js'

describe('Checkout Validation', () => {
  it('should return no errors for valid checkout details', () => {
    const values = {
      name: 'Luqman',
      mahallah: 'Ali',
      pickupTime: '12:00',
    }

    const errors = validateCheckout(values)

    expect(errors).toEqual({})
  })

  it('should return errors when required fields are empty', () => {
    const values = {
      name: '',
      mahallah: '',
      pickupTime: '',
    }

    const errors = validateCheckout(values)

    expect(errors.name).toBeDefined()
    expect(errors.mahallah).toBeDefined()
    expect(errors.pickupTime).toBeDefined()
  })

  it('should reject pickup times outside the allowed range', () => {
    const values = {
      name: 'Luqman',
      mahallah: 'Ali',
      pickupTime: '23:00',
    }

    const errors = validateCheckout(values)

    expect(errors.pickupTime).toBeDefined()
  })
})
