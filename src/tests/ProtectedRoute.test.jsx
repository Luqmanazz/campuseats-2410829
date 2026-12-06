
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router'

vi.mock('../hooks/useAuth.js', () => ({
  useAuth: vi.fn(),
}))

import { useAuth } from '../hooks/useAuth.js'
import ProtectedRoute from '../components/ProtectedRoute.jsx'

describe('ProtectedRoute', () => {
  it('should redirect guest users to login', () => {
    useAuth.mockReturnValue({
      user: null,
      loading: false,
    })

    render(
      <MemoryRouter initialEntries={['/orders']}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/orders" element={<h1>Orders Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Login Page')).toBeInTheDocument()
  })

  it('should allow logged-in users to access protected pages', () => {
    useAuth.mockReturnValue({
      user: { uid: 'user123' },
      loading: false,
    })

    render(
      <MemoryRouter initialEntries={['/orders']}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/orders" element={<h1>Orders Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(screen.getByText('Orders Page')).toBeInTheDocument()
  })
})
