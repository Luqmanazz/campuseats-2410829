
import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToPendingVendors,
  subscribeToVendors,
  approveVendor,
  rejectVendorApplication,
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
            </div>
          </li>
        ))}
      </ul>

      {/* Vendor Monitoring */}
      <h2 className="section-title">
        Vendor Monitoring & Menu Management
      </h2>

      <p className="muted">
        Monitor all approved vendors and manage their menu items.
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
              onChange={(e) => setSelectedVendorId(e.target.value)}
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

              <p className="muted">
                Location: {selectedVendor.location || 'Not specified'}
              </p>

              <p className="muted">
                Shop status:{' '}
                {selectedVendor.isOpen ? 'Open' : 'Closed'}
              </p>

              <MenuManager vendorId={selectedVendor.id} />
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default AdminPage
