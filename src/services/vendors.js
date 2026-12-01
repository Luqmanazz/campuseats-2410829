
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../firebase.js'

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))

// Listen to approved vendors only
export function subscribeToVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', true)
  )

  return onSnapshot(q, (s) => onData(list(s)), onError)
}

// Listen to one vendor
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) =>
      onData(
        snap.exists()
          ? { id: snap.id, ...snap.data() }
          : null
      ),
    onError
  )
}

// Listen to a vendor's menu
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
        }))
      ),
    onError
  )
}

// Listen to the current user's own vendor shop
export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', uid)
  )

  return onSnapshot(
    q,
    (s) => onData(list(s)[0] ?? null),
    onError
  )
}

// Listen to pending vendor applications
export function subscribeToPendingVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', false)
  )

  return onSnapshot(
    q,
    (s) => {
      const applications = list(s).filter(
        (vendor) => vendor.rejected !== true
      )
      onData(applications)
    },
    onError
  )
}

// Apply to become a vendor
export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    rejected: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

// Admin approves a vendor and changes their role
export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  batch.update(
    doc(db, 'vendors', vendor.id),
    {
      approved: true,
      rejected: false,
    }
  )

  batch.update(
    doc(db, 'users', vendor.ownerUid),
    { role: 'vendor' }
  )

  await batch.commit()
}

// Admin rejects a vendor application
export async function rejectVendorApplication(vendor) {
  await updateDoc(
    doc(db, 'vendors', vendor.id),
    {
      rejected: true,
      rejectedAt: serverTimestamp(),
    }
  )
}

// Vendor opens or closes their shop
export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(
    doc(db, 'vendors', vendorId),
    { isOpen }
  )

// Update vendor shop profile (NEW)
export function updateVendorProfile(vendorId, details) {
  return updateDoc(
    doc(db, 'vendors', vendorId),
    {
      name: details.name,
      location: details.location,
      openHours: details.openHours,
    }
  )
}

// Add a menu item
export async function addMenuItem(vendorId, item) {
  const ref = doc(
    collection(db, 'vendors', vendorId, 'menu')
  )

  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  })
}

// Update a menu item
export function updateMenuItem(vendorId, itemId, item) {
  return updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    item
  )
}

// Change menu item availability
export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    { available }
  )

// Delete menu item
export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId)
  )

// Seed demo vendors into Firestore
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {
    batch.set(
      doc(db, 'vendors', id),
      {
        ...vendor,
        approved: true,
        ownerUid: null,
      }
    )

    for (const { id: itemId, ...item } of menu) {
      batch.set(
        doc(db, 'vendors', id, 'menu', itemId),
        item
      )
    }
  }

  await batch.commit()
}
