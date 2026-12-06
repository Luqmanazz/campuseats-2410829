
import { useEffect, useState } from 'react'
import { useAuth } from './useAuth.js'
import { subscribeToMyOrders } from '../services/orders.js'

export function useMyOrders() {
  const { user } = useAuth()
  const uid = user?.uid

  const [result, setResult] = useState({
    uid: null,
    orders: [],
    loading: true,
    error: null,
  })

  useEffect(() => {
    if (!uid) return

    const stop = subscribeToMyOrders(
      uid,
      (data) => {
        setResult({
          uid,
          orders: data,
          loading: false,
          error: null,
        })
      },
      (err) => {
        setResult({
          uid,
          orders: [],
          loading: false,
          error: err.message,
        })
      }
    )

    return () => stop()
  }, [uid])

  // Avoid displaying data belonging to another user.
  if (!uid) {
    return {
      orders: [],
      loading: false,
      error: null,
    }
  }

  if (result.uid !== uid) {
    return {
      orders: [],
      loading: true,
      error: null,
    }
  }

  return {
    orders: result.orders,
    loading: result.loading,
    error: result.error,
  }
}
