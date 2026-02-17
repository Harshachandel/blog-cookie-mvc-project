// src/components/PrivateRoute.jsx
import { useState, useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { toast } from 'react-toastify'
import { apiClient as Api } from '../api/client'

export default function PrivateRoute() {
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await Api.get('/user/check-auth')
        // const res = await Api.get('/user/check-auth', { withCredentials: true })
        if (res.data.success) {
          setAuthenticated(true)
        } else {
          setAuthenticated(false)
        }
      } catch (err) {
        setAuthenticated(false)
      } finally {
        setLoading(false)
      }
    }
    verifyUser()
  }, [])

  if (loading) return <div>Loading...</div>

  return authenticated ? <Outlet /> : <Navigate to="/login" replace />
}
