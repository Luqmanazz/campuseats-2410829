
import { useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

export function CartProvider({ children }) {
  const { user, loading } = useAuth()

  // Each user has their own cart.
  const cartKey = user?.uid
    ? `ce-cart-${user.uid}`
    : 'ce-cart-guest'

  const [cart, setCart] = useLocalStorage(cartKey, [])

  // Add product to cart.
  function addToCart(item) {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (line) => line.item.id === item.id
      )

      if (existingItem) {
        return previousCart.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...previousCart, { item, qty: 1 }]
    })
  }

  // Change product quantity.
  function changeQty(itemId, delta) {
    setCart((previousCart) =>
      previousCart
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  // Remove product from cart.
  function removeFromCart(itemId) {
    setCart((previousCart) =>
      previousCart.filter((line) => line.item.id !== itemId)
    )
  }

  // Clear cart after successful order placement.
  function clearCart() {
    setCart([])
  }

  // Calculate total quantity.
  const count = cart.reduce(
    (sum, line) => sum + line.qty,
    0
  )

  // Calculate total price.
  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  const contextValue = useMemo(
    () => ({
      cart: user ? cart : [],
      count: user ? count : 0,
      total: user ? total : 0,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
    }),
    [user, cart, count, total]
  )

  // Wait for Firebase authentication.
  if (loading) {
    return null
  }

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  )
}
