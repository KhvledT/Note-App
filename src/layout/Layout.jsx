import React, { useContext } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { AuthContext } from '../Contexts/AuthContext.jsx'

/**
 * App shell layout that renders the navbar and page outlet.
 * @returns {JSX.Element}
 */
export default function Layout() {
  const {isLoggedIn} = useContext( AuthContext)
  return (
    <div className="min-h-screen">
      <Navbar isAuthenticated={isLoggedIn} />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}


