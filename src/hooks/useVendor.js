
import { useEffect, useState } from 'react'
import {
  subscribeToVendor,
  subscribeToMenu,
} from '../services/vendors.js'

export function useVendor(vendorId) {
  const [vendor, setVendor] = useState(null)
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!vendorId) {
      setLoading(false)
      setVendor(null)
      setMenu([])
      return
    }

    setLoading(true)
    setError(null)

    const stopVendor = subscribeToVendor(
      vendorId,
      (data) => {
        setVendor(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    const stopMenu = subscribeToMenu(
      vendorId,
      (data) => {
        setMenu(data)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    return () => {
      stopVendor()
      stopMenu()
    }
  }, [vendorId])

  return { vendor, menu, loading, error }
}
