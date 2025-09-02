import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Contexts/AuthContext.jsx'

export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useContext(AuthContext)
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }
  return children
}


