import axios from 'axios'

/**
 * API Client Configuration
 * Backend API base URL for all requests
 */

const API_BASE_URL = 'http://localhost:8000/api'
// const API_BASE_URL = '/api'

// Create axios instance with CORS-friendly configuration
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  // headers: {
  //   'Content-Type': 'application/json',
  // },
  // Include credentials (cookies, auth headers) in all requests
  withCredentials: true
})

// Request interceptor: Add authorization token if it exists
// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('authToken')
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`
//     }
//     return config
//   },
//   (error) => {
//     return Promise.reject(error)
//   }
// )

// Response interceptor: Handle 401 errors (unauthorized)
// apiClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // If 401, clear auth token and redirect to login
//     if (error.response?.status === 401) {
//       localStorage.removeItem('authToken')
//       localStorage.removeItem('user')
//       // Optionally redirect to login: window.location.href = '/login'
//     }
//     return Promise.reject(error)
//   }
// )

// Auth API calls
export const authAPI = {
  signup: (userData) => apiClient.post('/user/signup',userData),
  login: (credentials) => apiClient.post('/user/login', credentials),
  forgotPassword: (email) => apiClient.post('/user/sendOtp', email),
  logout: ()=> apiClient.post('/user/logout',{}),
  checkAuth: () => apiClient.get('/user/check-auth')
}

// Blog API calls
export const blogAPI = {
  getAllBlogs: () => apiClient.get('/blog'),
  getBlogById: (id) => apiClient.get(`/blog/${id}`),
  createBlog: (blogData) => apiClient.post('/blog', blogData),
  updateBlog: (id, blogData) => apiClient.put(`/blog/${id}`, blogData),
  deleteBlog: (id) => apiClient.delete(`/blog/${id}`),
}