import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { blogAPI } from '../api/client'
import { getErrorMessage, getSuccessMessage, isAuthenticated } from '../utils/authUtils'
import '../styles/BlogForm.css'

export default function BlogForm() {
  const { id } = useParams()
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [pageLoading, setPageLoading] = useState(!!id)

  // Redirect if not authenticated
  // useEffect(() => {
  //   if (!isAuthenticated()) {
  //     toast.error('Please login to create or edit blogs')
  //     navigate('/login')
  //   }
  // }, [navigate])

  // Load blog data if editing
  useEffect(() => {
    if (id) {
      loadBlog()
    }
  }, [id])

  const loadBlog = async () => {
    try {
      const response = await blogAPI.getBlogById(id)
      // const blog = response.data.blog || response.data

      const blog = response.data.data
reset({
  title: blog.title,
  category: blog.category,
  content: blog.content
})

      reset(blog)
    } catch (error) {
      const errorMsg = getErrorMessage(error)
      toast.error(errorMsg)
      navigate('/blogs')
    } finally {
      setPageLoading(false)
    }
  }

  // const onSubmit = async (data) => {
  //   // Handle form data - can include file or regular data
  //   setLoading(true)
  //   try {
  //     let response
  //     if (id) {
  //       // Update blog
  //       response = await blogAPI.updateBlog(id, data)
  //     } else {
  //       // Create blog
  //       response = await blogAPI.createBlog(data)
  //     }

  //     const successMsg = getSuccessMessage(response)
  //     toast.success(successMsg)
      
  //     // Redirect to blog list after 1.5 seconds
  //     setTimeout(() => {
  //       navigate('/blogs')
  //     }, 1500)
  //   } catch (error) {
  //     const errorMsg = getErrorMessage(error)
  //     toast.error(errorMsg)
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  const onSubmit = async (data) => {
  setLoading(true)

  try {
    const formData = new FormData()

    formData.append("title", data.title)
    formData.append("category", data.category)
    formData.append("content", data.content)

    // IMPORTANT: file handle properly
    if (data.blog_image && data.blog_image[0]) {
      formData.append("blog_image", data.blog_image[0])
    }

    let response

    if (id) {
      response = await blogAPI.updateBlog(id, formData)
    } else {
      response = await blogAPI.createBlog(formData)
    }

    toast.success(response.data.message)

    setTimeout(() => {
      navigate('/blogs')
    }, 1500)

  } catch (error) {
    toast.error(error.response?.data?.message || "Something went wrong")
  } finally {
    setLoading(false)
  }
}


  if (pageLoading) {
    return <div className="loading">Loading blog...</div>
  }

  return (
    <div className="blog-form-container">
      <div className="blog-form-card">
        <h1>{id ? 'Edit Blog' : 'Create New Blog'}</h1>
        <p className="form-subtitle">
          {id ? 'Update your blog post' : 'Share your thoughts with the world'}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="blog-form">
          {/* Title Field */}
          <div className="form-group">
            <label htmlFor="title">Blog Title</label>
            <input
              id="title"
              type="text"
              placeholder="Enter an engaging title"
              {...register('title', { required: 'Title is required' })}
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-text">{errors.title.message}</span>}
          </div>

          {/* Category Field */}
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              {...register('category', { required: 'Category is required' })}
              className={errors.category ? 'error' : ''}
            >
              <option value="">Select a category</option>
              <option value="Technology">Technology</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Travel">Travel</option>
              <option value="Food">Food</option>
              <option value="Health">Health</option>
              <option value="Education">Education</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Business">Business</option>
              <option value="Science">Science</option>
              <option value="Other">Other</option>
            </select>
            {errors.category && <span className="error-text">{errors.category.message}</span>}
          </div>

          {/* Blog Image Field */}
          <div className="form-group">
            <label htmlFor="blog_image">Blog Image</label>
            <input
              id="blog_image"
              type="file"
              accept="image/*"
              placeholder="Upload blog cover image"
              {...register('blog_image')}
              className={errors.blog_image ? 'error' : ''}
            />
            {errors.blog_image && <span className="error-text">{errors.blog_image.message}</span>}
          </div>

          {/* Content Field */}
          <div className="form-group">
            <label htmlFor="content">Blog Content</label>
            <textarea
              id="content"
              placeholder="Write your blog content here..."
              rows="12"
              {...register('content', { required: 'Content is required' })}
              className={errors.content ? 'error' : ''}
            ></textarea>
            {errors.content && <span className="error-text">{errors.content.message}</span>}
          </div>

          {/* Submit Buttons */}
          <div className="form-actions">
            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? 'Saving...' : id ? 'Update Blog' : 'Publish Blog'}
            </button>
            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate('/blogs')}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
