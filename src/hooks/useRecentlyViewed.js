import { useEffect, useState } from 'react'
import { doc, onSnapshot, runTransaction, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'
import { useAuth } from './useAuth.js'

// Manage recently viewed items using Firestore.
export function useRecentlyViewed() {
  const { user } = useAuth()

  const [recentItems, setRecentItems] = useState([])
  const [loading, setLoading] = useState(false)

  // Listen to the current user's recently viewed document.
  useEffect(() => {
    if (!user) {
      setRecentItems([])
      setLoading(false)
      return
    }

    setLoading(true)

    const recentRef = doc(db, 'recent', user.uid)

    const unsubscribe = onSnapshot(
      recentRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data()
          setRecentItems(data.items || [])
        } else {
          setRecentItems([])
        }

        setLoading(false)
      },
      (error) => {
        console.error('Recently viewed error:', error)
        setLoading(false)
      }
    )

    return unsubscribe
  }, [user])

  // Add an item and keep only the latest five unique items.
  async function addRecentlyViewed(item, vendorId, vendorName) {
    if (!user) return

    const entry = {
      ...item,
      vendorId,
      vendorName,
    }

    const recentRef = doc(db, 'recent', user.uid)

    try {
      await runTransaction(db, async (transaction) => {
        const snapshot = await transaction.get(recentRef)

        const previousItems = snapshot.exists()
          ? snapshot.data().items || []
          : []

        const updatedItems = [
          entry,
          ...previousItems.filter(
            (previousItem) =>
              previousItem.id !== item.id ||
              previousItem.vendorId !== vendorId
          ),
        ].slice(0, 5)

        transaction.set(
          recentRef,
          {
            items: updatedItems,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        )
      })
    } catch (error) {
      console.error('Failed to add recently viewed item:', error)
    }
  }

  // Clear the current user's recently viewed items.
  async function clearRecentlyViewed() {
    if (!user) return

    const recentRef = doc(db, 'recent', user.uid)

    try {
      await runTransaction(db, async (transaction) => {
        transaction.set(
          recentRef,
          {
            items: [],
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        )
      })
    } catch (error) {
      console.error('Failed to clear recently viewed items:', error)
    }
  }

  return {
    recentItems: user ? recentItems : [],
    loading,
    addRecentlyViewed,
    clearRecentlyViewed,
  }
}