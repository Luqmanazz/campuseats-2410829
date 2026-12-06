
import { describe, it, expect } from 'vitest'
import { updateRecentlyViewed } from '../features.js'

describe('Recently Viewed Feature', () => {
  it('should place the newest item first', () => {
    const previousItems = [
      { id: '2', name: 'Chicken Rice', vendorId: 'vendor1' },
    ]

    const newItem = {
      id: '1',
      name: 'Nasi Lemak',
    }

    const result = updateRecentlyViewed(
      previousItems,
      newItem,
      'vendor1',
      'Barakah Cafe'
    )

    expect(result[0].name).toBe('Nasi Lemak')
  })

  it('should remove duplicate items', () => {
    const previousItems = [
      { id: '1', name: 'Nasi Lemak', vendorId: 'vendor1' },
      { id: '2', name: 'Chicken Rice', vendorId: 'vendor1' },
    ]

    const newItem = {
      id: '1',
      name: 'Nasi Lemak',
    }

    const result = updateRecentlyViewed(
      previousItems,
      newItem,
      'vendor1',
      'Barakah Cafe'
    )

    expect(result).toHaveLength(2)
    expect(result.filter((item) => item.id === '1')).toHaveLength(1)
    expect(result[0].id).toBe('1')
  })

  it('should keep a maximum of five items', () => {
    const previousItems = [
      { id: '2', vendorId: 'vendor1' },
      { id: '3', vendorId: 'vendor1' },
      { id: '4', vendorId: 'vendor1' },
      { id: '5', vendorId: 'vendor1' },
      { id: '6', vendorId: 'vendor1' },
    ]

    const newItem = {
      id: '1',
      name: 'Nasi Lemak',
    }

    const result = updateRecentlyViewed(
      previousItems,
      newItem,
      'vendor1',
      'Barakah Cafe'
    )

    expect(result).toHaveLength(5)
    expect(result[0].id).toBe('1')
    expect(result.some((item) => item.id === '6')).toBe(false)
  })
})
