import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAPI } from '../api/client'
import { getErrorMessage } from '../utils/authUtils'
import '../styles/Auth.css'

export default function Signup() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const password = watch('password')

  const onSubmit = async (data) => {
    const { confirmPassword, ...signupData } = data  // remove confirmPassword

    setLoading(true)
    try {
      const response = await authAPI.signup(signupData) // cookie will be set by backend
      const message = response.data?.message || 'Signup successful'
      toast.success(message)

      // Redirect to login after successful signup
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Create Account</h1>
        <p className="auth-subtitle">Join our community of writers</p>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="username">Full Name</label>
            <input
              id="username"
              type="text"
              placeholder="John Doe"
              {...register('username', { required: 'Name is required' })}
              className={errors.username ? 'error' : ''}
            />
            {errors.username && <span className="error-text">{errors.username.message}</span>}
          </div>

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

          {/* Mobile Field */}
          <div className="form-group">
            <label htmlFor="mobile">Mobile No.</label>
            <input
              id="mobile"
              type="tel"
              placeholder="1234567890"
              {...register('mobile', { required: 'Mobile No. is required' })}
              className={errors.mobile ? 'error' : ''}
            />
            {errors.mobile && <span className="error-text">{errors.mobile.message}</span>}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Create a password"
              {...register('password', { required: 'Password is required' })}
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </div>

          {/* Confirm Password Field */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) => value === password || 'Passwords do not match'
              })}
              className={errors.confirmPassword ? 'error' : ''}
            />
            {errors.confirmPassword && <span className="error-text">{errors.confirmPassword.message}</span>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        {/* Links */}
        <div className="auth-links">
          <span>Already have an account?</span>
          <Link to="/login" className="link">Sign in</Link>
        </div>
      </div>
    </div>
  )
}






// import { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { useNavigate, Link } from 'react-router-dom'
// import { toast } from 'react-toastify'
// import { authAPI } from '../api/client'
// import { setAuthToken, setUserInfo, getErrorMessage } from '../utils/authUtils'
// import '../styles/Auth.css'

// export default function Signup() {
//   const { register, handleSubmit, formState: { errors }, watch } = useForm()
//   const navigate = useNavigate()
//   const [loading, setLoading] = useState(false)
//   const password = watch('password')

//   const onSubmit = async (data) => {
//     // Remove confirmPassword before sending to API
//     const { confirmPassword, ...signupData } = data
    
//     setLoading(true)
//     try {
//       const response = await authAPI.signup(signupData)
      
//       // Handle different response structures
//       // Try to extract token and user from response
//     //   let token = response.data?.token
//     //   let user = response.data?.user
      
//     //   // Fallback: check if data is directly the user object
//     //   if (!token && !user) {
//     //     console.warn('Unexpected response structure:', response.data)
//     //     user = response.data
//     //   }

//     //   // Store token and user info
//     //   if (token) {
//     //     setAuthToken(token)
//     //   }
//     //   if (user) {
//     //     setUserInfo(user)
//     //   }
//     //   toast.success('Account created successfully! Redirecting...')

//     const message = response.data?.message || 'Signup successful'
//     toast.success(message)
//     // redirect to login or home after signup
//     setTimeout(() => navigate('/login'), 1500)

//       // setTimeout(() => navigate('/'), 1500)
//     } catch (error) {
//       const errorMsg = getErrorMessage(error)
//       toast.error(errorMsg)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <h1>Create Account</h1>
//         <p className="auth-subtitle">Join our community of writers</p>

//         <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
//           {/* Name Field */}
//           <div className="form-group">
//             <label htmlFor="username">Full Name</label>
//             <input
//               id="username"
//               type="text"
//               placeholder="John Doe"
//               {...register('username', { required: 'Name is required' })}
//               className={errors.username ? 'error' : ''}
//             />
//             {errors.username && <span className="error-text">{errors.username.message}</span>}
//           </div>

//           {/* Email Field */}
//           <div className="form-group">
//             <label htmlFor="email">Email Address</label>
//             <input
//               id="email"
//               type="email"
//               placeholder="your@email.com"
//               {...register('email', { required: 'Email is required' })}
//               className={errors.email ? 'error' : ''}
//             />
//             {errors.email && <span className="error-text">{errors.email.message}</span>}
//           </div>

//             <div className="form-group">
//             <label htmlFor="mobile">Mobile No .</label>
//             <input
//               id="mobile"
//               type="tel"
//               placeholder="1234567891"
//               {...register('mobile', { required: 'Mobile No. is required' })}
//               className={errors.mobile ? 'error' : ''}
//             />
//             {errors.mobile && <span className="error-text">{errors.mobile.message}</span>}
//           </div>

//           {/* Password Field */}
//           <div className="form-group">
//             <label htmlFor="password">Password</label>
//             <input
//               id="password"
//               type="password"
//               placeholder="Create a password"
//               {...register('password', { required: 'Password is required' })}
//               className={errors.password ? 'error' : ''}
//             />
//             {errors.password && <span className="error-text">{errors.password.message}</span>}
//           </div>

//           {/* Confirm Password Field */}
//           <div className="form-group">
//             <label htmlFor="confirmPassword">Confirm Password</label>
//             <input
//               id="confirmPassword"
//               type="password"
//               placeholder="Confirm your password"
//               {...register('confirmPassword', {
//                 required: 'Please confirm your password',
//                 validate: (value) => value === password || 'Passwords do not match'
//               })}
//               className={errors.confirmPassword ? 'error' : ''}
//             />
//             {errors.confirmPassword && <span className="error-text">{errors.confirmPassword.message}</span>}
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             className="auth-button"
//             disabled={loading}
//           >
//             {loading ? 'Creating account...' : 'Sign Up'}
//           </button>
//         </form>

//         {/* Links */}
//         <div className="auth-links">
//           <span>Already have an account?</span>
//           <Link to="/login" className="link">Sign in</Link>
//         </div>
//       </div>
//     </div>
//   )
// }
