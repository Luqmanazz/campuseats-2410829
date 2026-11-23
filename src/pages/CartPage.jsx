
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

function CartPage() {
  const {
    cart,
    total,
    changeQty,
    removeFromCart,
    clearCart,
  } = useCart()

  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handlePlaceOrder(details) {
    if (cart.length === 0 || !user) {
      return
    }

    setError('')

    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      console.error('Failed to place order:', err)
      setError('Failed to place your order. Please try again.')
    }
  }

  return (
    <section>
      <h2>Your Cart</h2>

      {error && <p role="alert">{error}</p>}

      {cart.length === 0 ? (
        <p>Your cart is empty. Add some food first!</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.item.id}
                line={line}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
              />
            ))}
          </ul>

          <h3>Total: RM {total.toFixed(2)}</h3>

          <CheckoutForm
            defaultName={user?.displayName ?? ''}
            onPlaceOrder={handlePlaceOrder}
          />
        </>
      )}
    </section>
  )
}

export default CartPage
