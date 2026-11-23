// useState menyimpan teks carian yang ditaip pengguna.
import { useState } from 'react'

// useParams membaca ID vendor daripada URL semasa.
import { useParams } from 'react-router'

// Hook untuk memuatkan vendor dan menu daripada Firestore.
import { useVendor } from '../hooks/useVendor.js'

// Hook untuk menambah produk ke troli.
import { useCart } from '../hooks/useCart.js'

// Hook untuk merekod produk yang baru dilihat.
import { useRecentlyViewed } from '../hooks/useRecentlyViewed.js'

// Komponen yang memaparkan kad menu vendor.
import MenuList from '../components/MenuList.jsx'

// Komponen status pemuatan dan ralat.
import { Loading, ErrorMessage } from '../components/Status.jsx'

// Halaman ini menunjukkan menu vendor dan membolehkan pengguna mencari item.
function VendorPage() {
  // Ambil ID vendor daripada parameter laluan, seperti /vendor/123.
  const { id } = useParams()

  // Muatkan vendor dan status permintaannya.
  const { vendor, menu: menuItems, loading, error } = useVendor(id)

  // Dapatkan fungsi untuk menambah produk ke troli.
  const { addToCart } = useCart()

  // Dapatkan fungsi untuk merekod produk yang dilihat.
  const { addRecentlyViewed } = useRecentlyViewed()

  // Simpan teks carian semasa.
  const [searchTerm, setSearchTerm] = useState('')

  // Paparkan status sementara data vendor sedang dimuatkan.
  if (loading) {
    return <Loading />
  }

  // Paparkan mesej ralat jika permintaan gagal.
  if (error) {
    return <ErrorMessage message={error} />
  }

  // Paparkan mesej jika vendor tidak wujud.
  if (!vendor) {
    return (
      <section>
        <h2>Vendor not found</h2>
        <p>The vendor you are looking for does not exist.</p>
      </section>
    )
  }

  // Tapis item berdasarkan nama, penerangan atau kategori.
  const filteredItems = menuItems.filter((item) => {
    // Abaikan ruang di hujung dan perbezaan huruf besar atau kecil.
    const keyword = searchTerm.trim().toLowerCase()

    return (
      item.name?.toLowerCase().includes(keyword) ||
      item.description?.toLowerCase().includes(keyword) ||
      item.category?.toLowerCase().includes(keyword)
    )
  })

  // Tambah item ke cart bersama maklumat vendor.
  function handleAddToCart(item) {
    addToCart({
      ...item,
      vendorId: vendor.id,
      vendorName: vendor.name,
    })
  }

  // Rekod item apabila pengguna melihat menu ke Firestore.
  function handleViewItem(item) {
    addRecentlyViewed(item, vendor.id, vendor.name)
  }

  // Paparkan maklumat vendor, carian dan menu.
  return (
    <section>
      <h2>{vendor.name}</h2>
      <p>{vendor.location}</p>
      <p className="muted">{vendor.openHours}</p>

      {/* Menu search */}
      <div className="menu-search">
        <label htmlFor="menu-search">Find your favourite food</label>

        <input
          id="menu-search"
          type="search"
          className="search-input"
          placeholder="Search menu items..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <p className="muted search-count">
          Showing {filteredItems.length} of {menuItems.length} menu items
        </p>
      </div>

      {/* Display filtered menu items */}
      <MenuList
        items={filteredItems}
        onAdd={handleAddToCart}
        onView={handleViewItem}
      />
    </section>
  )
}

// Export supaya halaman vendor boleh digunakan dalam konfigurasi laluan.
export default VendorPage