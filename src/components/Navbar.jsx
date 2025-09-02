import React, { useContext, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AuthContext } from '../Contexts/AuthContext'
import ConfirmDialog from './ConfirmDialog.jsx'

/**
 * Top navigation bar displaying app navigation and auth actions.
 * @returns {JSX.Element}
 */
export default function Navbar() {
  const {isLoggedIn, setIsLoggedIn} = useContext(AuthContext)
  const navigate = useNavigate()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  /**
   * Clear auth token, update auth state, and redirect to login.
   * @returns {void}
   */
  function requestLogout() {
    setConfirmOpen(true)
  }

  async function confirmLogout() {
    try{
      setLoggingOut(true)
      localStorage.removeItem('token')
      setIsLoggedIn(false)
      navigate('/login')
    } finally {
      setLoggingOut(false)
      setConfirmOpen(false)
    }
  }

  return (
    <nav className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2 font-bold text-green-700">
            <i className="fa-solid fa-note-sticky"></i>
            <span>Note App</span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          {!isLoggedIn && (
            <NavLink to="/login" className={({ isActive }) => `rounded px-3 py-1 text-sm ${isActive ? 'bg-green-100 text-green-700' : 'text-gray-700 hover:text-green-700'}`}>
              <i className="fa-solid fa-right-to-bracket mr-2"></i>
              Login
            </NavLink>
          )}
          {!isLoggedIn && (
            <NavLink to="/register" className={({ isActive }) => `rounded px-3 py-1 text-sm ${isActive ? 'bg-green-100 text-green-700' : 'text-gray-700 hover:text-green-700'}`}>
              <i className="fa-solid fa-user-plus mr-2"></i>
              Register
            </NavLink>
          )}
          {isLoggedIn && (
            <button
            onClick={requestLogout}
            className="inline-flex items-center rounded border border-green-600 px-3 py-1 text-sm text-green-700 hover:bg-green-50">
              <i className="fa-solid fa-right-from-bracket mr-2"></i>
              Logout
            </button>
          )}
        </div>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        title="Log out?"
        description="You will need to sign in again to access your notes."
        confirmText="Logout"
        cancelText="Cancel"
        loading={loggingOut}
        onConfirm={confirmLogout}
        onCancel={() => setConfirmOpen(false)}
      />
    </nav>
  )
}


