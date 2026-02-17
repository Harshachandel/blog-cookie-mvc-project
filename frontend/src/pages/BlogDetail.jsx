import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { blogAPI } from '../api/client'
import { getErrorMessage, getSuccessMessage, isAuthenticated, getUserInfo } from '../utils/authUtils'
import '../styles/BlogDetail.css'

export default function BlogDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const authenticated = isAuthenticated()
  const user = getUserInfo()

  useEffect(() => {
    loadBlog()
  }, [id])

  const loadBlog = async () => {
    setLoading(true)
    try {
      const response = await blogAPI.getBlogById(id)
      setBlog(response.data.blog || response.data)
    } catch (error) {
      const errorMsg = getErrorMessage(error)
      toast.error(errorMsg)
      navigate('/blogs')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this blog?')) {
      return
    }

    setDeleting(true)
    try {
      const response = await blogAPI.deleteBlog(id)
      const successMsg = getSuccessMessage(response)
      toast.success(successMsg)
      
      setTimeout(() => {
        navigate('/blogs')
      }, 1500)
    } catch (error) {
      const errorMsg = getErrorMessage(error)
      toast.error(errorMsg)
    } finally {
      setDeleting(false)
    }
  }

  // Check if user is the blog author
  const isAuthor = authenticated && user && (blog?.author?._id === user._id || blog?.author?.id === user.id)

  if (loading) {
    return <div className="loading">Loading blog...</div>
  }

  if (!blog) {
    return (
      <div className="empty-state">
        <h2>Blog not found</h2>
        <Link to="/blogs" className="cta-button">Back to Blogs</Link>
      </div>
    )
  }

  return (
    <div className="blog-detail-container">
      <article className="blog-detail-card">
        {/* Blog Image */}
        {blog.blog_image && (
          <div className="blog-detail-image-container">
            <img 
              src={blog.blog_image} 
              alt={blog.title}
              className="blog-detail-image"
            />
          </div>
        )}

        {/* Header */}
        <header className="blog-header">
          {blog.category && (
            <span className="blog-detail-category">{blog.category}</span>
          )}
          <h1 className="blog-title">{blog.title}</h1>
          
          <div className="blog-meta-row">
            <div className="author-info">
              <span className="author-name">
                By <strong>{blog.author?.name || 'Anonymous'}</strong>
              </span>
              <span className="publish-date">
                {new Date(blog.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>

            {/* Edit & Delete Buttons */}
            {isAuthor && (
              <div className="blog-actions">
                <Link
                  to={`/edit-blog/${blog._id || blog.id}`}
                  className="action-button edit"
                >
                  ✏️ Edit
                </Link>
                <button
                  className="action-button delete"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? 'Deleting...' : '🗑️ Delete'}
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Content */}
        <div className="blog-content">
          {blog.description && (
            <p className="blog-excerpt">{blog.description}</p>
          )}
          <div className="content-body">
            {blog.content}
          </div>
        </div>

        {/* Footer */}
        <footer className="blog-footer">
          <Link to="/blogs" className="back-button">← Back to all blogs</Link>
        </footer>
      </article>
    </div>
  )
}
