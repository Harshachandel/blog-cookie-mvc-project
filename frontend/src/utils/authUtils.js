// Check if user is authenticated
// export const isAuthenticated = () => {
//   return !!localStorage.getItem('authToken')
// }

import { apiClient } from "../api/client"

export const isAuthenticated = async () => {
  try {
    const res = await apiClient.get('/user/check-auth', { withCredentials: true })
    return res.data.success
  } catch {
    return false
  }
}

// Store auth token
export const setAuthToken = (token) => {
  localStorage.setItem('authToken', token)
}

// Get auth token
export const getAuthToken = () => {
  return localStorage.getItem('authToken')
}

// Remove auth token (logout)
// export const removeAuthToken = () => {
//   localStorage.removeItem('authToken')
//   localStorage.removeItem('user')
// }


// Remove auth token & user info (logout)
export const logout = async () => {
  try {
    await apiClient.post('/user/logout', {}, { withCredentials: true })
  } catch (err) {
    console.warn('Logout failed on server:', err)
  } finally {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
  }
}



// Store user info
export const setUserInfo = (user) => {
  // Only store if user is defined and not null
  if (user && typeof user === 'object') {
    localStorage.setItem('user', JSON.stringify(user))
  }
}

// Get user info
export const getUserInfo = () => {
  try {
    const user = localStorage.getItem('user')
    // Handle null, undefined string, empty string, or invalid values
    if (!user || user === 'undefined' || user === 'null' || user === '') {
      return null
    }
    return JSON.parse(user)
  } catch (error) {
    // If parsing fails, remove the corrupted data and return null
    console.error('Error parsing user info:', error)
    localStorage.removeItem('user')
    return null
  }
}

// Get error message from API response
export const getErrorMessage = (error) => {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message
  }
  return error.message || 'An error occurred. Please try again.'
}

// Get success message from API response
export const getSuccessMessage = (response) => {
  if (response.data && response.data.message) {
    return response.data.message
  }
  return 'Success!'
}
