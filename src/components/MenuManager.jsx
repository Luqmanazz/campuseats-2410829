
import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToMenu,
  addMenuItem,
  updateMenuItem,
  setItemAvailable,
  deleteMenuItem,
} from '../services/vendors.js'

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: '',
  photoUrl: '',
}

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(
    subscribeToMenu,
    [vendorId],
    []
  )

  const [values, setValues] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  function resetForm() {
    setValues(EMPTY)
    setEditingId(null)
    setError('')
  }

  function handleEdit(item) {
    setEditingId(item.id)

    setValues({
      name: item.name ?? '',
      description: item.description ?? '',
      price: String(item.price ?? ''),
      category: item.category ?? '',
      photoUrl: item.photoUrl ?? '',
    })

    setError('')
    setMessage('')
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const price = Number(values.price)

    if (!values.name.trim() || !(price > 0)) {
      setError('Name and a price above 0 are required.')
      return
    }

    setError('')
    setMessage('')

    const itemData = {
      ...values,
      name: values.name.trim(),
      price,
      photoUrl: values.photoUrl.trim() || null,
    }

    try {
      if (editingId) {
        await updateMenuItem(vendorId, editingId, itemData)
        setMessage('Menu item updated successfully.')
      } else {
        await addMenuItem(vendorId, itemData)
        setMessage('Menu item added successfully.')
      }

      resetForm()
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(item) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${item.name}?`
    )

    if (!confirmed) return

    try {
      await deleteMenuItem(vendorId, item.id)
      setMessage(`${item.name} deleted successfully.`)

      if (editingId === item.id) {
        resetForm()
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="dash-grid">
      <div>
        <h3>Menu items</h3>

        {message && (
          <p role="status">{message}</p>
        )}

        <ul className="card cart-list">
          {menu.length === 0 && (
            <li className="muted">No menu items yet.</li>
          )}

          {menu.map((item) => (
            <li key={item.id} className="cart-line">
              <p className="cart-name">
                {item.name} · RM {Number(item.price).toFixed(2)}
              </p>

              {item.description && (
                <p className="muted">{item.description}</p>
              )}

              {item.category && (
                <p className="muted">Category: {item.category}</p>
              )}

              <label>
                <input
                  type="checkbox"
                  checked={item.available ?? true}
                  onChange={(e) =>
                    setItemAvailable(
                      vendorId,
                      item.id,
                      e.target.checked
                    )
                  }
                />
                Available
              </label>

              <div className="row">
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="link danger"
                  onClick={() => handleDelete(item)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <form className="card form" onSubmit={handleSubmit}>
        <h3>{editingId ? 'Edit menu item' : 'Add an item'}</h3>

        {['name', 'description', 'price', 'category', 'photoUrl'].map((f) => (
          <input
            key={f}
            name={f}
            placeholder={f === 'photoUrl' ? 'Photo link (optional)' : f}
            type={f === 'price' ? 'number' : 'text'}
            value={values[f]}
            onChange={handleChange}
          />
        ))}

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn">
          {editingId ? 'Save changes' : 'Add item'}
        </button>

        {editingId && (
          <button
            type="button"
            className="btn btn-small"
            onClick={resetForm}
          >
            Cancel editing
          </button>
        )}
      </form>
    </div>
  )
}

export default MenuManager
