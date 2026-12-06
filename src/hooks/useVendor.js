
import { useEffect, useState } from 'react'
import {
  subscribeToVendor,
  subscribeToMenu,
} from '../services/vendors.js'

export function useVendor(vendorId) {
  const [result, setResult] = useState({
    vendorId: null,
    vendor: null,
    menu: [],
    loading: true,
    error: null,
  })

  useEffect(() => {
    if (!vendorId) return

    const stopVendor = subscribeToVendor(
      vendorId,
      (data) => {
        setResult((previous) => ({
          ...previous,
          vendorId,
          vendor: data,
          loading: false,
          error: null,
        }))
      },
      (err) => {
        setResult((previous) => ({
          ...previous,
          vendorId,
          loading: false,
          error: err.message,
        }))
      }
    )

    const stopMenu = subscribeToMenu(
      vendorId,
      (data) => {
        setResult((previous) => ({
          ...previous,
          vendorId,
          menu: data,
        }))
      },
      (err) => {
        setResult((previous) => ({
          ...previous,
          vendorId,
          loading: false,
          error: err.message,
        }))
      }
    )

    return () => {
      stopVendor()
      stopMenu()
    }
  }, [vendorId])

  // Return empty data when no vendor is selected.
  if (!vendorId) {
    return {
      vendor: null,
      menu: [],
      loading: false,
      error: null,
    }
  }

  // Prevent displaying data from a previous vendor.
  if (result.vendorId !== vendorId) {
    return {
      vendor: null,
      menu: [],
      loading: true,
      error: null,
    }
  }

  return {
    vendor: result.vendor,
    menu: result.menu,
    loading: result.loading,
    error: result.error,
  }
}
