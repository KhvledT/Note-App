import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Contexts/AuthContext.jsx'

export default function GuestRoute({ children }) {
  const { isLoggedIn } = useContext(AuthContext)
  if (isLoggedIn) {
    return <Navigate to="/" replace />
  }
  return children
}


