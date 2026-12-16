
import { Link } from 'react-router'

function VendorCard({ vendor }) {
  // Padankan setiap vendor dengan logo masing-masing.
  const vendorLogos = {
    'Barakah Cafe': '/images/barakah-cafe.png',
    'Saruwar Café': '/images/saruwar-cafe.png',
    'Ayam Gepuk Amara': '/images/ayam-gepuk-amara.png',
    "Hannah's Cafe": '/images/hannahs-cafe.png',
    'ZUL.CO Signature': '/images/zulco-signature.png',
  }

  const logoUrl = vendorLogos[vendor.name]

  return (
    <Link
      to={`/vendor/${vendor.id}`}
      className="vendor-card-modern"
    >
      <div className="vendor-card-logo" aria-hidden="true">
        {logoUrl ? (
          <img
            src={logoUrl}
            alt=""
            className="vendor-logo-image"
          />
        ) : (
          <span className="vendor-logo-placeholder">▣</span>
        )}
      </div>

      <div className="vendor-card-heading">
        <h3>{vendor.name}</h3>

        <span className={`status ${vendor.isOpen ? 'open' : 'closed'}`}>
          {vendor.isOpen ? 'Open' : 'Closed'}
        </span>
      </div>

      <div className="vendor-card-details">
        <p>
          <span aria-hidden="true">⌖</span>
          {vendor.location}
        </p>

        <p>
          <span aria-hidden="true">◷</span>
          {vendor.openHours}
        </p>
      </div>
    </Link>
  )
}

export default VendorCard
