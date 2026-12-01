
function MenuItemCard({
  item,
  onAdd,
  onView,
  disabled = false,
}) {
  return (
    <article className="menu-card card">
      <div>
        {/* Display menu photo if available */}
        {item.photoUrl ? (
          <img
            className="photo"
            src={item.photoUrl}
            alt={item.name}
          />
        ) : (
          <div className="menu-thumbnail">
            {item.name?.charAt(0).toUpperCase()}
          </div>
        )}

        {/* Click the product name to add to Recently Viewed */}
        <h3
          onClick={() => onView?.(item)}
          title="Click to add to Recently Viewed"
          style={{ cursor: 'pointer' }}
        >
          {item.name}
        </h3>

        {/* Display description if available */}
        {item.description && <p>{item.description}</p>}

        {/* Display category if available */}
        {item.category && (
          <p className="muted">Category: {item.category}</p>
        )}

        {/* Display Popular badge */}
        {item.popular && <span className="popular">Popular</span>}
      </div>

      {/* Price and action button */}
      <div className="menu-card-bottom">
        <strong>RM {Number(item.price).toFixed(2)}</strong>

        <button
          type="button"
          className="btn"
          disabled={disabled}
          onClick={() => onAdd(item)}
        >
          {disabled ? 'Unavailable' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}

export default MenuItemCard
