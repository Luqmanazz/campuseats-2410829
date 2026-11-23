import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Create one order for each vendor in the cart.
export async function placeOrders(user, cart, details) {
  const byVendor = new Map()

  for (const line of cart) {
    const lines = byVendor.get(line.item.vendorId) ?? []
    byVendor.set(line.item.vendorId, [...lines, line])
  }

  const batch = writeBatch(db)

  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, 'orders'))

    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: lines[0].item.vendorName,
      items: lines.map(({ item, qty }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
      })),
      total: lines.reduce(
        (sum, { item, qty }) => sum + item.price * qty,
        0
      ),
      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }

  await batch.commit()
}

// Listen only to orders belonging to the current student.
export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(
    collection(db, 'orders'),
    where('studentUid', '==', uid)
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))

      // Sort newest orders first.
      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) -
          (a.createdAt?.toMillis?.() ?? 0)
      )

      onData(orders)
    },
    onError
  )
}

// Update the pickup time of an order.
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, 'orders', orderId), {
    pickupTime,
  })
}

// Delete an order from Firestore.
export function cancelOrder(orderId) {
  return deleteDoc(doc(db, 'orders', orderId))
}