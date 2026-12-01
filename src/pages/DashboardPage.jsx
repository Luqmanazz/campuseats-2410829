
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToMyVendor,
  setVendorOpen,
  updateVendorProfile,
} from '../services/vendors.js'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading } from '../components/Status.jsx'

function DashboardPage() {
  const { user } = useAuth()

  const { data: vendor, loading } = useSubscription(
    subscribeToMyVendor,
    [user?.uid],
    null
  )

  const [editingProfile, setEditingProfile] = useState(false)
  const [profileValues, setProfileValues] = useState({
    name: '',
    location: '',
    openHours: '',
  })

  const [profileMessage, setProfileMessage] = useState('')
  const [profileError, setProfileError] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)

  // Load vendor details into the edit form
  useEffect(() => {
    if (!vendor) return

    setProfileValues({
      name: vendor.name ?? '',
      location: vendor.location ?? '',
      openHours: vendor.openHours ?? '',
    })
  }, [vendor])

  if (loading) return <Loading />

  if (!vendor) {
    return (
      <p className="muted">
        You do not own a shop yet.{' '}
        <Link to="/become-vendor">Apply</Link>.
      </p>
    )
  }

  const handleProfileChange = (e) => {
    setProfileValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  async function handleSaveProfile(e) {
    e.preventDefault()

    if (
      !profileValues.name.trim() ||
      !profileValues.location.trim() ||
      !profileValues.openHours.trim()
    ) {
      setProfileError('Please fill in all shop details.')
      return
    }

    setSavingProfile(true)
    setProfileError('')
    setProfileMessage('')

    try {
      await updateVendorProfile(vendor.id, {
        name: profileValues.name.trim(),
        location: profileValues.location.trim(),
        openHours: profileValues.openHours.trim(),
      })

      setProfileMessage('Shop profile updated successfully.')
      setEditingProfile(false)
    } catch (err) {
      setProfileError(err.message)
    } finally {
      setSavingProfile(false)
    }
  }

  function handleCancelProfileEdit() {
    setProfileValues({
      name: vendor.name ?? '',
      location: vendor.location ?? '',
      openHours: vendor.openHours ?? '',
    })

    setEditingProfile(false)
    setProfileError('')
    setProfileMessage('')
  }

  return (
    <section className="vendor-dashboard">
      <h2 className="section-title">
        {vendor.name} dashboard
      </h2>

      {/* SHOP PROFILE */}
      <div className="card vendor-profile-card">
        <div className="vendor-profile-heading">
          <h3>Shop Profile</h3>

          {!editingProfile && (
            <button
              type="button"
              className="btn btn-small"
              onClick={() => {
                setEditingProfile(true)
                setProfileMessage('')
                setProfileError('')
              }}
            >
              Edit Shop Details
            </button>
          )}
        </div>

        {!editingProfile ? (
          <div className="vendor-profile-details">
            <p>
              <strong>Shop name:</strong> {vendor.name}
            </p>

            <p>
              <strong>Location:</strong> {vendor.location}
            </p>

            <p>
              <strong>Working hours:</strong> {vendor.openHours}
            </p>

            {profileMessage && (
              <p role="status" className="success-message">
                {profileMessage}
              </p>
            )}
          </div>
        ) : (
          <form
            className="vendor-profile-form"
            onSubmit={handleSaveProfile}
          >
            <label htmlFor="shopName">Shop name</label>
            <input
              id="shopName"
              name="name"
              value={profileValues.name}
              onChange={handleProfileChange}
              placeholder="Enter shop name"
            />

            <label htmlFor="shopLocation">Location</label>
            <input
              id="shopLocation"
              name="location"
              value={profileValues.location}
              onChange={handleProfileChange}
              placeholder="Enter shop location"
            />

            <label htmlFor="shopHours">Working hours</label>
            <input
              id="shopHours"
              name="openHours"
              value={profileValues.openHours}
              onChange={handleProfileChange}
              placeholder="e.g. 8:00 AM - 10:00 PM"
            />

            {profileError && (
              <p className="field-error" role="alert">
                {profileError}
              </p>
            )}

            <div className="row vendor-profile-actions">
              <button
                type="submit"
                className="btn"
                disabled={savingProfile}
              >
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>

              <button
                type="button"
                className="btn btn-small"
                onClick={handleCancelProfileEdit}
                disabled={savingProfile}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* SHOP OPEN / CLOSE */}
      <label className="vendor-open-toggle">
        <input
          type="checkbox"
          checked={vendor.isOpen ?? false}
          onChange={(e) =>
            setVendorOpen(vendor.id, e.target.checked)
          }
        />
        Open now
      </label>

      {/* ORDERS */}
      <VendorOrders ownerUid={user.uid} />

      {/* MENU MANAGEMENT */}
      <MenuManager vendorId={vendor.id} />
    </section>
  )
}

export default DashboardPage
