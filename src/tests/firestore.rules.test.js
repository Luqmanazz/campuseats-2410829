
import { readFileSync } from 'node:fs'
import {
  beforeAll,
  afterAll,
  beforeEach,
  describe,
  it,
} from 'vitest'

import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} from '@firebase/rules-unit-testing'

import {
  doc,
  getDoc,
  setDoc,
} from 'firebase/firestore'

let testEnv

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: 'campuseats-2410829',
    firestore: {
      rules: readFileSync('firestore.rules', 'utf8'),
    },
  })
})

afterAll(async () => {
  if (testEnv) {
    await testEnv.cleanup()
  }
})

beforeEach(async () => {
  await testEnv.clearFirestore()

  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore()

    await setDoc(doc(db, 'users', 'userA'), {
      name: 'User A',
      role: 'student',
    })

    await setDoc(doc(db, 'users', 'userB'), {
      name: 'User B',
      role: 'student',
    })
  })
})

describe('Firestore Security Rules', () => {
  it('allows a user to read their own profile', async () => {
    const db = testEnv
      .authenticatedContext('userA')
      .firestore()

    await assertSucceeds(
      getDoc(doc(db, 'users', 'userA'))
    )
  })

  it('denies a user from reading another user profile', async () => {
    const db = testEnv
      .authenticatedContext('userA')
      .firestore()

    await assertFails(
      getDoc(doc(db, 'users', 'userB'))
    )
  })
})
