
import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToPendingVendors,
  subscribeToVendors,
  approveVendor,
  rejectVendorApplication,
  deleteVendor,
  updateVendorProfile,
} from '../services/vendors.js'
import { Loading } from '../components/Status.jsx'
import MenuManager from '../components/MenuManager.jsx'

function AdminPage() {
  const { data: pending, loading: pendingLoading } = useSubscription(
    subscribeToPendingVendors,
    [],
    []
  )

  const { data: vendors, loading: vendorsLoading } = useSubscription(
    subscribeToVendors,
    [],
    []
  )

  const [selectedVendorId, setSelectedVendorId] = useState('')
  const [message, setMessage] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [editLocation, setEditLocation] = useState('')

  async function handleApprove(vendor) {
    try {
      await approveVendor(vendor)
      setMessage(`${vendor.name} approved successfully.`)
    } catch (err) {
      setMessage(`Could not approve: ${err.message}`)
    }
  }

  async function handleReject(vendor) {
    const confirmed = window.confirm(
      `Are you sure you want to reject ${vendor.name}'s application?`
    )

    if (!confirmed) return

    try {
      await rejectVendorApplication(vendor)
      setMessage(`${vendor.name}'s application rejected.`)
    } catch (err) {
      setMessage(`Could not reject: ${err.message}`)
    }
  }

  async function handleDeleteVendor(vendor) {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${vendor.name}? All its menu items will also be deleted.`
    )

    if (!confirmed) return

    try {
      await deleteVendor(vendor)
      setMessage(`${vendor.name} deleted successfully.`)

      if (selectedVendorId === vendor.id) {
        setSelectedVendorId('')
        setIsEditing(false)
      }
    } catch (err) {
      setMessage(`Could not delete vendor: ${err.message}`)
    }
  }

  function handleStartEdit(vendor) {
    setEditName(vendor.name || '')
    setEditLocation(vendor.location || '')
    setIsEditing(true)
    setMessage('')
  }

  async function handleSaveEdit(vendor) {
    if (!editName.trim() || !editLocation.trim()) {
      setMessage('Vendor name and location are required.')
      return
    }

    try {
      await updateVendorProfile(vendor.id, {
        name: editName.trim(),
        location: editLocation.trim(),
        openHours: vendor.openHours,
      })

      setMessage('Vendor details updated successfully.')
      setIsEditing(false)
    } catch (err) {
      setMessage(`Could not update vendor: ${err.message}`)
    }
  }

  if (pendingLoading || vendorsLoading) return <Loading />

  const selectedVendor = vendors.find(
    (vendor) => vendor.id === selectedVendorId
  )

  return (
    <section>
      {message && (
        <p role="status">{message}</p>
      )}

      {/* Pending Applications */}
      <h2 className="section-title">Shop applications</h2>

      {pending.length === 0 && (
        <p className="muted">No applications waiting.</p>
      )}

      <ul className="order-list">
        {pending.map((v) => (
          <li key={v.id} className="card row">
            <p className="cart-name">
              {v.name} · {v.location}
            </p>

            <div className="row">
              <button
                className="btn btn-small"
                onClick={() => handleApprove(v)}
              >
                Approve
              </button>

              <button
                className="btn btn-small btn-danger"
                onClick={() => handleReject(v)}
              >
                Reject
              </button>

              <button
                className="btn btn-small btn-danger"
                onClick={() => handleDeleteVendor(v)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Vendor Monitoring */}
      <h2 className="section-title">
        Vendor Monitoring & Menu Management
      </h2>

      <p className="muted">
        Select a vendor to manage its details and menu items.
      </p>

      {vendors.length === 0 ? (
        <p className="muted">No approved vendors available.</p>
      ) : (
        <>
          <div className="card form">
            <label htmlFor="admin-vendor-select">
              Select a vendor
            </label>

            <select
              id="admin-vendor-select"
              value={selectedVendorId}
              onChange={(e) => {
                setSelectedVendorId(e.target.value)
                setIsEditing(false)
                setMessage('')
              }}
            >
              <option value="">-- Select vendor --</option>

              {vendors.map((vendor) => (
                <option key={vendor.id} value={vendor.id}>
                  {vendor.name}
                </option>
              ))}
            </select>
          </div>

          {selectedVendor && (
            <div>
              <h3>{selectedVendor.name}</h3>

              {isEditing ? (
                <div className="card form">
                  <h3>Edit Vendor Details</h3>

                  <label htmlFor="edit-vendor-name">
                    Vendor Name
                  </label>

                  <input
                    id="edit-vendor-name"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />

                  <label htmlFor="edit-vendor-location">
                    Vendor Location
                  </label>

                  <input
                    id="edit-vendor-location"
                    type="text"
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                  />

                  <div className="row">
                    <button
                      className="btn btn-small"
                      onClick={() => handleSaveEdit(selectedVendor)}
                    >
                      Save Changes
                    </button>

                    <button
                      className="btn btn-small"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="muted">
                    Location: {selectedVendor.location || 'Not specified'}
                  </p>

                  <p className="muted">
                    Shop status: {selectedVendor.isOpen ? 'Open' : 'Closed'}
                  </p>

                  <div
                    className="row"
                    style={{
                      justifyContent: 'flex-end',
                      gap: '10px',
                      marginTop: '12px',
                      marginBottom: '16px',
                    }}
                  >
                    <button
                      className="btn btn-small"
                      onClick={() => handleStartEdit(selectedVendor)}
                    >
                      Edit Vendor
                    </button>

                    <button
                      className="btn btn-small btn-danger"
                      onClick={() => handleDeleteVendor(selectedVendor)}
                    >
                      Delete Vendor
                    </button>
                  </div>
                </>
              )}

              <MenuManager vendorId={selectedVendor.id} />
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default AdminPage
