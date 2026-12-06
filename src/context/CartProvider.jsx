
import { useCallback, useMemo } from 'react'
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
  const addToCart = useCallback((item) => {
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
  }, [setCart])

  // Change product quantity.
  const changeQty = useCallback((itemId, delta) => {
    setCart((previousCart) =>
      previousCart
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }, [setCart])

  // Remove product from cart.
  const removeFromCart = useCallback((itemId) => {
    setCart((previousCart) =>
      previousCart.filter((line) => line.item.id !== itemId)
    )
  }, [setCart])

  // Clear cart after successful order placement.
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // Calculate cart values and memoize the context object.
  const contextValue = useMemo(() => {
    const count = cart.reduce(
      (sum, line) => sum + line.qty,
      0
    )

    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0
    )

    return {
      cart: user ? cart : [],
      count: user ? count : 0,
      total: user ? total : 0,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
    }
  }, [
    user,
    cart,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
  ])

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
