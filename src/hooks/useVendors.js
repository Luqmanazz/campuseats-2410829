
import { useEffect, useState } from 'react'
import { subscribeToVendors } from '../services/vendors.js'

export function useVendors() {
  const [result, setResult] = useState({
    reloadKey: 0,
    vendors: [],
    loading: true,
    error: null,
  })

  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const stop = subscribeToVendors(
      (data) => {
        setResult({
          reloadKey,
          vendors: data,
          loading: false,
          error: null,
        })
      },
      (err) => {
        setResult({
          reloadKey,
          vendors: [],
          loading: false,
          error: err.message,
        })
      }
    )

    return () => stop()
  }, [reloadKey])

  function reload() {
    setReloadKey((current) => current + 1)
  }

  const isCurrent = result.reloadKey === reloadKey

  return {
    vendors: isCurrent ? result.vendors : [],
    loading: !isCurrent || result.loading,
    error: isCurrent ? result.error : null,
    reload,
  }
}
