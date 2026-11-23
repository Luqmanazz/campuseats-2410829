
const STATUS_STEPS = [
  'Received',
  'Preparing',
  'Ready',
  'Collected',
]

function OrderStatus({ status }) {
  const currentIndex = STATUS_STEPS.indexOf(status)

  return (
    <div className="order-status">
      <h4>Order Status</h4>

      <ol className="status-steps">
        {STATUS_STEPS.map((step, index) => (
          <li
            key={step}
            className={index <= currentIndex ? 'done' : ''}
          >
            <span className="status-step-number">
              {index + 1}
            </span>

            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default OrderStatus
