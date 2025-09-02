import './App.css'
import React, { useMemo } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout/Layout.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import { AuthContextProvider } from './Contexts/AuthContext.jsx'
import ProtectedRoute from './ProtectedRouter/ProtectedRoute.jsx'
import GuestRoute from './ProtectedRouter/GuestRoute.jsx'

/**
 * Root application component: sets up router and auth provider.
 * @returns {JSX.Element}
 */
export default function App() {
  const layout = useMemo(() => (
    <Layout />
  ), [])

    return (
    <BrowserRouter>
      <AuthContextProvider>
        <Routes>
          <Route element={layout}>
            <Route
              index
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/login"
              element={
                <GuestRoute>
                  <Login />
                </GuestRoute>
              }
            />
            <Route
              path="/register"
              element={
                <GuestRoute>
                  <Register />
                </GuestRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthContextProvider>
    </BrowserRouter>
  )
}

