import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAPI } from '../api/client'
import { setAuthToken, setUserInfo, getErrorMessage } from '../utils/authUtils'
import '../styles/Auth.css'

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  //  useEffect(() => {
  //   const checkAuth = async () => {
  //     try {
  //       const res = await Api.get('/user/check-auth', { withCredentials: true })
  //       if (res.data.success) navigate('/blogs') // already logged in
  //     } catch (err) {
  //       // Not logged in, do nothing
  //     }
  //   }
  //   checkAuth()
  // }, [navigate])


   useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await authAPI.checkAuth()  // make sure you have this API call
        if (res.data.success) navigate('/blogs')
      } catch (err) {
        // Not logged in, do nothing
      }
    }
    checkAuth()
  }, [navigate])



  const onSubmit = async (data) => {
    setLoading(true)
    try {
      
      // const response = await authAPI.login(data)
      // Handle different response structures
      // Try to extract token and user from response
      // let token = response.data?.token
      // let user = response.data?.user
      // // Fallback: check if data is directly the user object
      // if (!token && !user) {
      //   console.warn('Unexpected response structure:', response.data)
      //   user = response.data
      // }
      // // Store token and user info
      // if (token) {
      //   setAuthToken(token)
      // }
      // if (user) {
      //   setUserInfo(user)
      // }
      // toast.success(response.data?.message || "Login successful!")
      // setTimeout(() => navigate('/blogs'), 1500)

       const res = await authAPI.login(data)  // cookie set by backend
       
    if (res.data && res.data.success === true) {
      toast.success(res.data.message || "Login successful!")
      // navigate after login
      await authAPI.checkAuth()
      navigate('/')
      // setTimeout(() => navigate('/'), 500)
      // setTimeout(() => navigate('/create-blog'), 500)
    } else {
      toast.error(res.data.message || "Login failed")
    }

    // Navigate to the page you want after login
    // setTimeout(() => navigate('/create-blog'), 500)



    } catch (err) {
      // toast.error(err.response?.data?.message || "Login failed")
      toast.error(err.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p className="auth-subtitle">Sign in to your account</p>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="your@email.com"
              {...register('email', { required: 'Email is required' })}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Your password"
              {...register('password', { required: 'Password is required' })}
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Links */}
        <div className="auth-links">
          <Link to="/forgot-password" className="link">Forgot password?</Link>
          <span>•</span>
          <Link to="/signup" className="link">Create account</Link>
        </div>
      </div>
    </div>
  )
}
