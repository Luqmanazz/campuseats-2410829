
import { useEffect, useState } from 'react'
import {
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../firebase.js'
import { useAuth } from './useAuth.js'
import { updateRecentlyViewed } from '../features.js'

// Manage recently viewed items using Firestore.
export function useRecentlyViewed() {
  const { user } = useAuth()
  const uid = user?.uid

  const [result, setResult] = useState({
    uid: null,
    recentItems: [],
    loading: true,
  })

  // Listen to the current user's recently viewed document.
  useEffect(() => {
    if (!uid) return

    const recentRef = doc(db, 'recent', uid)

    const unsubscribe = onSnapshot(
      recentRef,
      (snapshot) => {
        setResult({
          uid,
          recentItems: snapshot.exists()
            ? snapshot.data().items || []
            : [],
          loading: false,
        })
      },
      (error) => {
        console.error('Recently viewed error:', error)
        setResult({
          uid,
          recentItems: [],
          loading: false,
        })
      }
    )

    return unsubscribe
  }, [uid])

  // Add an item and keep only the latest five unique items.
  async function addRecentlyViewed(item, vendorId, vendorName) {
    if (!uid) return

    const recentRef = doc(db, 'recent', uid)

    try {
      await runTransaction(db, async (transaction) => {
        const snapshot = await transaction.get(recentRef)

        const previousItems = snapshot.exists()
          ? snapshot.data().items || []
          : []

        const updatedItems = updateRecentlyViewed(
          previousItems,
          item,
          vendorId,
          vendorName
        )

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
    if (!uid) return

    const recentRef = doc(db, 'recent', uid)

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

  const isCurrentUser = result.uid === uid

  return {
    recentItems: isCurrentUser ? result.recentItems : [],
    loading: uid ? !isCurrentUser || result.loading : false,
    addRecentlyViewed,
    clearRecentlyViewed,
  }
}
