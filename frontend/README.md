# Blog Platform Frontend

A modern React frontend for a Blog CRUD platform using Vite, built with a clean and Medium-style design.

## 🚀 Features

- **Authentication Pages**: Login, Signup, Forgot Password
- **Blog CRUD Operations**: Create, Read, Update, Delete blogs
- **Responsive Design**: Mobile-first, fully responsive layout
- **Clean UI**: Medium.com-inspired design with minimal colors
- **Form Validation**: Using react-hook-form
- **Notifications**: Toast messages with react-toastify
- **API Integration**: Axios for backend communication
- **Protected Routes**: Authentication-based access control

## 📋 Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool & dev server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **react-hook-form** - Form handling & validation
- **react-toastify** - Toast notifications
- **CSS3** - Styling (no frameworks like Tailwind)

## 📁 Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── client.js           # Axios setup & API calls
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   ├── Footer.css
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── BlogList.jsx
│   │   ├── BlogForm.jsx
│   │   └── BlogDetail.jsx
│   ├── styles/
│   │   ├── Auth.css
│   │   ├── BlogList.css
│   │   ├── BlogForm.css
│   │   └── BlogDetail.css
│   ├── utils/
│   │   └── authUtils.js        # Auth helper functions
│   ├── App.jsx                 # Main app with routing
│   ├── App.css
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies
├── .gitignore
└── README.md

```

## 🔧 Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Backend URL

Open `src/api/client.js` and update the `API_BASE_URL` if your backend is running on a different port:

```javascript
const API_BASE_URL = 'http://localhost:5000/api' // Change 5000 if needed
```

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at: `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
npm run preview
```

## 📝 Available Routes

| Route | Component | Auth Required | Description |
|-------|-----------|--------------|-------------|
| `/blogs` | BlogList | No | View all blogs |
| `/blog/:id` | BlogDetail | No | View single blog |
| `/create-blog` | BlogForm | Yes | Create new blog |
| `/edit-blog/:id` | BlogForm | Yes | Edit existing blog |
| `/login` | Login | No | Login page |
| `/signup` | Signup | No | Create account |
| `/forgot-password` | ForgotPassword | No | Reset password |

## 🔐 Authentication

- **Token Storage**: Auth token is stored in `localStorage` as `authToken`
- **User Info**: User data is stored in `localStorage` as `user`
- **Protected Routes**: Routes requiring authentication use the `ProtectedRoute` component
- **Token Expiration**: Handle in the API interceptor if needed

### Logout

- Removes token and user data from localStorage
- Redirects to login page

## 🎨 Styling

The frontend uses **plain CSS** with no framework. All styles are organized in:

- **Global**: `src/index.css` - CSS variables and base styles
- **App Layout**: `src/App.css` - Main layout
- **Components**: Each component has its own `.css` file
- **Pages**: styles in `src/styles/` folder

### CSS Variables

```css
--primary-color: #000
--secondary-color: #666
--border-color: #e5e5e5
--light-bg: #f7f7f7
--white: #ffffff
--text-color: #1a1a1a
--error-color: #d32f2f
--success-color: #388e3c
```

## 📡 API Integration

### Axios Instance Setup

The API client is configured in `src/api/client.js` with:
- Base URL configuration
- Request interceptors (adds auth token)
- Two API objects: `authAPI` and `blogAPI`

### Example API Calls

```javascript
import { authAPI, blogAPI } from '../api/client'

// Auth
await authAPI.login({ email, password })
await authAPI.signup({ name, email, password })
await authAPI.forgotPassword({ email })

// Blog
await blogAPI.getAllBlogs()
await blogAPI.getBlogById(id)
await blogAPI.createBlog(blogData)
await blogAPI.updateBlog(id, blogData)
await blogAPI.deleteBlog(id)
```

## 📚 Form Validation

Using `react-hook-form` for all forms with:
- Required field validation
- Error messages from validation
- Real-time form state
- Password confirmation on signup

Example:
```javascript
const { register, handleSubmit, formState: { errors } } = useForm()

<input {...register('email', { required: 'Email is required' })} />
{errors.email && <span>{errors.email.message}</span>}
```

## 🔔 Notifications

Using `react-toastify` for success/error messages:

```javascript
import { toast } from 'react-toastify'

toast.success('Blog created successfully!')
toast.error('Failed to create blog')
```

Configuration in `App.jsx`:
- Position: bottom-right
- Auto-close: 3 seconds
- Pausable on hover

## 🚨 Error Handling

Error messages come from the backend API response:
```javascript
const getErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  return error.message || 'An error occurred'
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (full sidebar)
- **Tablet**: 769px - 1199px (single column)
- **Mobile**: 480px - 768px (stacked layout)
- **Small Mobile**: < 480px (minimal padding)

## 💡 Key Features Explained

### Protected Routes

Routes that require authentication redirect to login if user is not authenticated:

```javascript
<Route path="/create-blog" element={
  <ProtectedRoute>
    <BlogForm />
  </ProtectedRoute>
} />
```

### Blog Author Check

Only blog author can edit/delete their blog:

```javascript
const isAuthor = authenticated && user && 
  (blog?.author?._id === user._id || blog?.author?.id === user.id)
```

### Conditional Rendering

Navbar shows different buttons based on authentication:
- Not logged in: "Login" & "Sign up" buttons
- Logged in: "Write" & "Logout" buttons with user name

## ⚙️ Configuration

### Backend URL
Change in `src/api/client.js`:
```javascript
const API_BASE_URL = 'http://your-backend-url/api'
```

### Toast Position
Change in `App.jsx` ToastContainer props

### Form Fields
Edit in respective page components (Login, Signup, BlogForm)

## 🐛 Troubleshooting

### API Connection Issues
1. Check backend URL in `src/api/client.js`
2. Ensure backend server is running
3. Check CORS configuration on backend

### Token Not Being Sent
- Verify token is stored in localStorage
- Check API interceptor is adding Authorization header
- Look at Network tab in DevTools

### Form Validation Not Working
- Ensure react-hook-form is installed
- Check field names in register()
- Verify error object is being checked

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [React Router Documentation](https://reactrouter.com)
- [react-hook-form Documentation](https://react-hook-form.com)
- [Axios Documentation](https://axios-http.com)
- [react-toastify Documentation](https://fkhadra.github.io/react-toastify)

## ✅ Checklist Before Deployment

- [ ] Update API_BASE_URL for production
- [ ] Test all auth flows
- [ ] Test CRUD operations
- [ ] Test responsive design on mobile
- [ ] Check all error messages
- [ ] Test form validations
- [ ] Verify toast notifications work
- [ ] Check accessibility
- [ ] Test logout functionality
- [ ] Build and test production build

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Coding!** 🚀
