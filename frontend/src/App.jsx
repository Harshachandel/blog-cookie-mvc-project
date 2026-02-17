// App.jsx (blog project)
import PrivateRoute from './components/PrivateRoute'
import BlogForm from './pages/BlogForm'
import BlogList from './pages/BlogList'
import BlogDetail from './pages/BlogDetail'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Auth routes (public) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected blog routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/create-blog" element={<BlogForm />} />
          <Route path="/edit-blog/:id" element={<BlogForm />} />
          <Route path="/blogs" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
        </Route>

        {/* Public blog routes */}
        {/* <Route path="/blogs" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogDetail />} /> */}

        {/* Redirect home */}
        <Route path="/" element={<Navigate to="/blogs" replace />} />
        <Route path="*" element={<Navigate to="/blogs" replace />} />
      </Routes>

      <Footer />
    </Router>
  )
}

export default App


// import { useEffect } from 'react'
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// import { ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// // Components
// import Navbar from './components/Navbar'
// import Footer from './components/Footer'
// import ProtectedRoute from './components/ProtectedRoute'

// // Pages - Auth
// import Login from './pages/Login'
// import Signup from './pages/Signup'
// import ForgotPassword from './pages/ForgotPassword'

// // Pages - Blog
// import BlogList from './pages/BlogList'
// import BlogForm from './pages/BlogForm'
// import BlogDetail from './pages/BlogDetail'

// // Styles
// import './App.css'

// function App() {
//   // Clean up corrupted localStorage on app startup
//   useEffect(() => {
//     try {
//       const user = localStorage.getItem('user')
//       // If user is the string "undefined" or "null" or empty, remove it
//       if (user === 'undefined' || user === 'null' || user === '') {
//         localStorage.removeItem('user')
//       } else if (user) {
//         // Try to parse to verify it's valid JSON
//         JSON.parse(user)
//       }
//     } catch (error) {
//       // If parsing fails, remove corrupted data
//       console.error('Corrupted user data found and removed')
//       localStorage.removeItem('user')
//     }
//   }, [])
//   return (
//     <Router>
//       <div className="app">
//         <Navbar />
        
//         <main className="main-content">
//           <Routes>
//             {/* Redirect home to blogs */}
//             <Route path="/" element={<Navigate to="/blogs" replace />} />

//             {/* Auth Routes */}
//             <Route path="/login" element={<Login />} />
//             <Route path="/signup" element={<Signup />} />
//             <Route path="/forgot-password" element={<ForgotPassword />} />

//             {/* Blog Routes */}
//             <Route path="/blogs" element={<BlogList />} />
//             <Route 
//               path="/create-blog" 
//               element={
//                 <ProtectedRoute>
//                   <BlogForm />
//                 </ProtectedRoute>
//               } 
//             />
//             <Route path="/blog/:id" element={<BlogDetail />} />
//             <Route 
//               path="/edit-blog/:id" 
//               element={
//                 <ProtectedRoute>
//                   <BlogForm />
//                 </ProtectedRoute>
//               } 
//             />

//             {/* Fallback for undefined routes */}
//             <Route path="*" element={<Navigate to="/blogs" replace />} />
//           </Routes>
//         </main>

//         <Footer />

//         {/* Toast Notifications */}
//         <ToastContainer
//           position="bottom-right"
//           autoClose={3000}
//           hideProgressBar={false}
//           newestOnTop={true}
//           closeOnClick
//           rtl={false}
//           pauseOnFocusLoss
//           draggable
//           pauseOnHover
//         />
//       </div>
//     </Router>
//   )
// }

// export default App
