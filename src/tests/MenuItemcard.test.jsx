
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MenuItemCard from '../components/MenuItemCard.jsx'

describe('MenuItemCard', () => {
  const mockItem = {
    id: 'item-1',
    name: 'Nasi Lemak',
    description: 'Traditional Malaysian food',
    category: 'Rice',
    price: 7.5,
    popular: true,
  }

  it('should display the menu item details', () => {
    render(
      <MenuItemCard
        item={mockItem}
        onAdd={vi.fn()}
      />
    )

    expect(screen.getByText('Nasi Lemak')).toBeInTheDocument()
    expect(screen.getByText('RM 7.50')).toBeInTheDocument()
    expect(screen.getByText('Traditional Malaysian food')).toBeInTheDocument()
  })

  it('should call onAdd when Add to cart is clicked', async () => {
    const user = userEvent.setup()
    const mockOnAdd = vi.fn()

    render(
      <MenuItemCard
        item={mockItem}
        onAdd={mockOnAdd}
      />
    )

    await user.click(screen.getByRole('button', { name: /add to cart/i }))

    expect(mockOnAdd).toHaveBeenCalledWith(mockItem)
  })

  it('should disable the button when item is unavailable', () => {
    render(
      <MenuItemCard
        item={mockItem}
        onAdd={vi.fn()}
        disabled={true}
      />
    )

    expect(screen.getByRole('button', { name: /unavailable/i })).toBeDisabled()
  })
})
