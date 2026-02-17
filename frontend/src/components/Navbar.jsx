import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { isAuthenticated, getUserInfo, logout } from '../utils/authUtils'
import './Navbar.css'
import { authAPI } from '../api/client'
import { toast } from 'react-toastify'

export default function Navbar() {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [authenticated,setAuthenticated] = useState(false)
  const [user,setUser] = useState(null)
  const location = useLocation() // yeh use kiya kyuki jab login hua toh location change hua toh re-render karna hai for showing logout btn

  // const user = getUserInfo()
  // useEffect(()=>{
  //   const checkAuth = async () =>{
  //     const auth = await isAuthenticated()
  //     setAuthenticated(auth)
  //     setUser(auth ? getUserInfo(): null)
  //   }
  //   checkAuth()
  // },[])

  useEffect(()=>{
  const checkAuth = async () =>{
    try {
      const res = await authAPI.checkAuth()
      // const res = await apiClient.get('/user/check-auth', { withCredentials: true })
      if(res.data.success){  // Only mark authenticated if backend confirms
        setAuthenticated(true)
        setUser(res.data.data) // backend returns payload
      } else {
        setAuthenticated(false) 
        setUser(null)
      }
    } catch(err){
      setAuthenticated(false)
      setUser(null)
    }
  }
  checkAuth()
},[location])


  const handleLogout = async() => {
    // await logout()

    
    try{
      const res = await authAPI.logout()

       if (res.data.success) {
      toast.success(res.data.message)
      setAuthenticated(false)
      setUser(null)
      setIsMenuOpen(false)
      navigate('/login')
    } else {
      toast.error(res.data.message)
    }

    }catch(err){
      toast.error(err.message)
    }

    // setAuthenticated(false)
    // setUser(null)
    // setIsMenuOpen(false)
    // navigate('/login')
  }

  // if(authenticated === null) return null

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">✍️</span> BlogHub
        </Link>

        {/* Menu Toggle for Mobile */}
        <button
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          {authenticated ? (
            <div className="nav-items authenticated">
              <span className="user-name">{user?.name || 'User'}</span>
              <Link 
                to="/create-blog" 
                className="nav-button primary"
                onClick={() => setIsMenuOpen(false)}
              >
                ✏️ Write
              </Link>
              <button 
                className="nav-button logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="nav-items">
              <Link 
                to="/login" 
                className="nav-button"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link 
                to="/signup" 
                className="nav-button primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
