



import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAPI, apiClient } from '../api/client'
import '../styles/Auth.css'

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [verifiedOtp, setVerifiedOtp] = useState("")

  // STEP 1 → SEND OTP
  const handleSendOtp = async (data) => {
    setLoading(true)
    try {
      const response = await authAPI.forgotPassword({ email: data.email })
      toast.success(response.data?.message)
      setStep(2)
      reset()
    } catch (error) {
      toast.error(error.response?.data?.error)
    } finally {
      setLoading(false)
    }
  }

  // STEP 2 → VERIFY OTP ONLY
  const handleVerifyOtp = async (data) => {
    setLoading(true)
    try {
      const response = await apiClient.post('/user/verifyOtp', {
        otp: data.otp
      })

      if (response.data?.success) {
      toast.success(response.data.message)
      setVerifiedOtp(data.otp)
      setStep(3)
      reset()
    } else {
      toast.error(response.data?.message || "Invalid OTP")
    }

      // toast.success(response.data?.message)
      // setVerifiedOtp(data.otp) // save OTP
      // setStep(3)
      // reset()
    } catch (error) {
      toast.error(error.response?.data?.message)
    } finally {
      setLoading(false)
    }
  }

  // STEP 3 → SET NEW PASSWORD
  const handleResetPassword = async (data) => {
    setLoading(true)
    try {
      const response = await apiClient.post('/user/verifyOtp', {
        otp: verifiedOtp,
        password: data.password
      })

      toast.success(response.data?.message)
      setStep(1)
      reset()
    } catch (error) {
      toast.error(error.response?.data?.error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <h1>Reset Password</h1>
            <form onSubmit={handleSubmit(handleSendOtp)} className="auth-form">
              <input
                type="email"
                placeholder="Enter Email"
                {...register('email', { required: 'Email is required' })}
              />
              <button className="auth-button" disabled={loading}>
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </form>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h1>Verify OTP</h1>
            <form onSubmit={handleSubmit(handleVerifyOtp)} className="auth-form">
              <input
                type="text"
                placeholder="Enter OTP"
                {...register('otp', { required: 'OTP is required' })}
              />
              <button className="auth-button" disabled={loading}>
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </form>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <h1>Set New Password</h1>
            <form onSubmit={handleSubmit(handleResetPassword)} className="auth-form">
              <input
                type="password"
                placeholder="New Password"
                {...register('password', { 
                  required: 'Password is required',
                  minLength: { value: 6, message: "Minimum 6 characters" }
                })}
              />
              <button className="auth-button" disabled={loading}>
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          </>
        )}

          <div className="auth-links">

        <Link className='link' to="/login">Back to Login</Link>
          </div>

      </div>
    </div>
  )
}














// import { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { Link } from 'react-router-dom'
// import { toast } from 'react-toastify'
// import { authAPI } from '../api/client'
// import '../styles/Auth.css'

// export default function ForgotPassword() {
//   const { register, handleSubmit, formState: { errors }, reset } = useForm()
//   const [loading, setLoading] = useState(false)
//   const [step, setStep] = useState(1) // 1: email, 2: OTP + password
//   const [userEmail, setUserEmail] = useState('')

//   // Step 1: Send OTP
//   const handleSendOtp = async (data) => {
//     setLoading(true)
//     try {
//       const response = await authAPI.forgotPassword({ email: data.email })
//       // directly use API response message
//       toast.success(response.data?.message || "OTP sent to your email")
//       setUserEmail(data.email)
//       setStep(2)
//       reset()
//     } catch (error) {
//       toast.error(error.response?.data?.error || "Failed to send OTP")
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Step 2: Verify OTP & Reset Password
//   const handleVerifyOtp = async (data) => {
//     setLoading(true)
//     try {
//       const payload = { otp: data.otp, password: data.password }
//       const response = await authAPI.verifyOtp(payload)
//       toast.success(response.data?.message || "Password reset successfully")
//       reset()
//       setStep(1) // reset to step 1
//     } catch (error) {
//       toast.error(error.response?.data?.error || "OTP verification failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         {step === 1 && (
//           <>
//             <h1>Reset Password</h1>
//             <p className="auth-subtitle">Enter your email address</p>
//             <form onSubmit={handleSubmit(handleSendOtp)} className="auth-form">
//               <div className="form-group">
//                 <label htmlFor="email">Email Address</label>
//                 <input
//                   id="email"
//                   type="email"
//                   placeholder="your@email.com"
//                   {...register('email', { required: 'Email is required' })}
//                   className={errors.email ? 'error' : ''}
//                 />
//                 {errors.email && <span className="error-text">{errors.email.message}</span>}
//               </div>
//               <button type="submit" className="auth-button" disabled={loading}>
//                 {loading ? 'Sending...' : 'Send OTP'}
//               </button>
//             </form>
//             <div className="auth-links">
//               <Link to="/login" className="link">Back to Login</Link>
//             </div>
//           </>
//         )}

//         {step === 2 && (
//           <>
//             <h1>Enter OTP & New Password</h1>
//             <p className="auth-subtitle">Check your email for the OTP</p>
//             <form onSubmit={handleSubmit(handleVerifyOtp)} className="auth-form">
//               <div className="form-group">
//                 <label htmlFor="otp">OTP</label>
//                 <input
//                   id="otp"
//                   type="text"
//                   placeholder="Enter OTP"
//                   {...register('otp', { required: 'OTP is required' })}
//                   className={errors.otp ? 'error' : ''}
//                 />
//                 {errors.otp && <span className="error-text">{errors.otp.message}</span>}
//               </div>

//               <div className="form-group">
//                 <label htmlFor="password">New Password</label>
//                 <input
//                   id="password"
//                   type="password"
//                   placeholder="New password"
//                   {...register('password', { required: 'Password is required', minLength: 6 })}
//                   className={errors.password ? 'error' : ''}
//                 />
//                 {errors.password && <span className="error-text">{errors.password.message}</span>}
//               </div>

//               <button type="submit" className="auth-button" disabled={loading}>
//                 {loading ? 'Verifying...' : 'Reset Password'}
//               </button>
//             </form>
//             <div className="auth-links">
//               <Link to="/login" className="link">Back to Login</Link>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   )
// }















// import { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { Link } from 'react-router-dom'
// import { toast } from 'react-toastify'
// import { authAPI } from '../api/client'
// import { getErrorMessage, getSuccessMessage } from '../utils/authUtils'
// import '../styles/Auth.css'

// export default function ForgotPassword() {
//   const { register, handleSubmit, formState: { errors }, reset } = useForm()
//   const [loading, setLoading] = useState(false)
//   const [step, setStep] = useState(1) // 1: email, 2: OTP + password
//   const [userEmail, setUserEmail] = useState('')

//   // Step 1: Send OTP
//   const handleSendOtp = async (data) => {
//     setLoading(true)
//     try {
//       const response = await authAPI.forgotPassword({ email: data.email })
//       toast.success(getSuccessMessage(response) || "OTP sent to your email")
//       setUserEmail(data.email)
//       setStep(2)
//       reset()
//     } catch (error) {
//       toast.error(getErrorMessage(error) || "Failed to send OTP")
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Step 2: Verify OTP & Reset Password
//   const handleVerifyOtp = async (data) => {
//     setLoading(true)
//     try {
//       const payload = { otp: data.otp, password: data.password }
//       const response = await authAPI.verifyOtp(payload)
//       toast.success(getSuccessMessage(response) || "Password reset successfully")
//       reset()
//       setStep(1) // reset to step 1 if needed
//     } catch (error) {
//       toast.error(getErrorMessage(error) || "OTP verification failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         {step === 1 && (
//           <>
//             <h1>Reset Password</h1>
//             <p className="auth-subtitle">Enter your email address</p>
//             <form onSubmit={handleSubmit(handleSendOtp)} className="auth-form">
//               <div className="form-group">
//                 <label htmlFor="email">Email Address</label>
//                 <input
//                   id="email"
//                   type="email"
//                   placeholder="your@email.com"
//                   {...register('email', { required: 'Email is required' })}
//                   className={errors.email ? 'error' : ''}
//                 />
//                 {errors.email && <span className="error-text">{errors.email.message}</span>}
//               </div>
//               <button type="submit" className="auth-button" disabled={loading}>
//                 {loading ? 'Sending...' : 'Send OTP'}
//               </button>
//             </form>
//             <div className="auth-links">
//               <Link to="/login" className="link">Back to Login</Link>
//             </div>
//           </>
//         )}

//         {step === 2 && (
//           <>
//             <h1>Enter OTP & New Password</h1>
//             <p className="auth-subtitle">Check your email for the OTP</p>
//             <form onSubmit={handleSubmit(handleVerifyOtp)} className="auth-form">
//               <div className="form-group">
//                 <label htmlFor="otp">OTP</label>
//                 <input
//                   id="otp"
//                   type="text"
//                   placeholder="Enter OTP"
//                   {...register('otp', { required: 'OTP is required' })}
//                   className={errors.otp ? 'error' : ''}
//                 />
//                 {errors.otp && <span className="error-text">{errors.otp.message}</span>}
//               </div>

//               <div className="form-group">
//                 <label htmlFor="password">New Password</label>
//                 <input
//                   id="password"
//                   type="password"
//                   placeholder="New password"
//                   {...register('password', { required: 'Password is required', minLength: 6 })}
//                   className={errors.password ? 'error' : ''}
//                 />
//                 {errors.password && <span className="error-text">{errors.password.message}</span>}
//               </div>

//               <button type="submit" className="auth-button" disabled={loading}>
//                 {loading ? 'Verifying...' : 'Reset Password'}
//               </button>
//             </form>
//             <div className="auth-links">
//               <Link to="/login" className="link">Back to Login</Link>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   )
// }









// import { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { Link } from 'react-router-dom'
// import { toast } from 'react-toastify'
// import { authAPI } from '../api/client'
// import { getErrorMessage, getSuccessMessage } from '../utils/authUtils'
// import '../styles/Auth.css'

// export default function ForgotPassword() {
//   const { register, handleSubmit, formState: { errors }, reset } = useForm()
//   const [loading, setLoading] = useState(false)
//   const [submitted, setSubmitted] = useState(false)

//   const onSubmit = async (data) => {
//     setLoading(true)
//     try {
//       const response = await authAPI.forgotPassword(data)
//       const successMsg = getSuccessMessage(response)
      
//       toast.success(successMsg)
//       reset()
//       setSubmitted(true)
//     } catch (error) {
//       const errorMsg = getErrorMessage(error)
//       toast.error(errorMsg)
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (submitted) {
//     return (
//       <div className="auth-container">
//         <div className="auth-card">
//           <div className="success-message">
//             <h2>Check your email</h2>
//             <p>If an account exists with that email, we've sent password reset instructions.</p>
//             <Link to="/login" className="auth-button" style={{ display: 'block', textAlign: 'center', marginTop: '20px' }}>
//               Back to Login
//             </Link>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <h1>Reset Password</h1>
//         <p className="auth-subtitle">Enter your email address</p>

//         <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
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

//           {/* Submit Button */}
//           <button
//             type="submit"
//             className="auth-button"
//             disabled={loading}
//           >
//             {loading ? 'Sending...' : 'Send Reset Link'}
//           </button>
//         </form>

//         {/* Links */}
//         <div className="auth-links">
//           <Link to="/login" className="link">Back to Login</Link>
//           <span>•</span>
//           <Link to="/signup" className="link">Create account</Link>
//         </div>
//       </div>
//     </div>
//   )
// }
