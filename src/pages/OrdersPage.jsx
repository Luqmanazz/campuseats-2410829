import { useMyOrders } from '../hooks/useMyOrders.js'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'

function OrdersPage() {
  const { orders, loading, error } = useMyOrders()

  if (loading) {
    return (
      <section className="orders-page">
        <h2>My Orders</h2>
        <p>Loading your orders...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="orders-page">
        <h2>My Orders</h2>
        <p role="alert">Error: {error}</p>
      </section>
    )
  }

  return (
    <section className="orders-page">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>You have not placed any orders yet.</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <article
              key={order.id}
              className="card order-card"
            >
              <h3>Order #{order.id}</h3>

              <div className="order-details">
                <p>Name: {order.studentName}</p>
                <p>Vendor: {order.vendorName}</p>
                <p>Mahallah: {order.mahallah}</p>
                <p>Pickup time: {order.pickupTime}</p>

                <p className="order-total">
                  Total: RM {Number(order.total).toFixed(2)}
                </p>
              </div>

              <div className="order-items">
                <h4>Items</h4>

                <ul>
                  {order.items.map((item) => (
                    <li key={item.itemId}>
                      {item.name} × {item.qty}
                      {' — RM '}
                      {(item.price * item.qty).toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>

              <OrderStatus status={order.status} />

              {order.status === 'Received' && (
                <OrderActions order={order} />
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default OrdersPage